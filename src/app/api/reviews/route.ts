import { connection, NextResponse } from "next/server";
import {
  FALLBACK_REVIEWS,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  PLACE_ID,
} from "../../../data/reviews";

// Serves the Google reviews for the site. Without a Places API key it
// returns the saved (fallback) list. With GOOGLE_PLACES_API_KEY set in the
// environment (Vercel → Settings → Environment Variables), it fetches the
// live list from the Google Places API (New) once a day — a new review that
// Google ranks in its top 5 then appears on the site automatically.
// Note: the Places API returns at most 5 reviews per call, so the live list
// is merged into the saved list on the client instead of replacing it.
// (No route segment config here: this Next.js build has Cache Components on,
// which rejects `revalidate`/`dynamic` exports. The Places fetch below uses
// `next: { revalidate: 86400 }` for its own 1-day cache instead.)

type LiveReview = { name: string; stars: number; date: string; text: string };

function fallbackPayload() {
  return {
    source: "fallback",
    rating: GOOGLE_RATING,
    count: GOOGLE_REVIEW_COUNT,
    reviews: FALLBACK_REVIEWS.map((r) => ({
      name: r.name,
      stars: r.stars,
      date: r.date,
      text: r.text,
    })),
  };
}

export async function GET() {
  // Render at request time (not prerendered): the Places fetch below is
  // cached 1 day, so a new review shows within a day of Google ranking it
  // in the top 5, without needing a redeploy.
  await connection();
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return NextResponse.json(fallbackPayload());

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "reviews,rating,userRatingCount",
      },
      next: { revalidate: 86400 },
    });
    if (!res.ok) return NextResponse.json(fallbackPayload());
    const data = await res.json();
    const reviews: LiveReview[] = Array.isArray(data.reviews)
      ? data.reviews.map((r: Record<string, unknown>) => {
          const attribution = (r.authorAttribution ?? {}) as Record<string, unknown>;
          const text = (r.text ?? {}) as Record<string, unknown>;
          return {
            name: String(attribution.displayName ?? "Google reviewer"),
            stars: Number(r.rating ?? 5),
            date: String(r.relativePublishTimeDescription ?? ""),
            text: String(text.text ?? ""),
          };
        })
      : [];
    return NextResponse.json({
      source: "live",
      rating: typeof data.rating === "number" ? data.rating : GOOGLE_RATING,
      count:
        typeof data.userRatingCount === "number"
          ? data.userRatingCount
          : GOOGLE_REVIEW_COUNT,
      reviews,
    });
  } catch {
    return NextResponse.json(fallbackPayload());
  }
}
