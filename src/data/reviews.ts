// Real Google reviews for M&A Handyman Services Dublin, copied verbatim
// from the business's Google Maps page on 2026-11-29 (10 reviews, 4.9/5).
// These are the fallback shown on the site. When a Google Places API key is
// configured (GOOGLE_PLACES_API_KEY), /api/reviews fetches the live list
// from Google and any new review is merged in on top of this list.

export type GoogleReview = {
  name: string;
  stars: number;
  date: string; // relative date as shown on Google, e.g. "2 weeks ago"
  service: string;
  text: string; // empty when the reviewer left stars only
  reply?: string; // Alex's owner response on Google, when there is one
  isNew?: boolean; // set at runtime for a review that arrived live
};

export const PLACE_ID = "ChIJcVvM1vfvHqUR_AeOLYAoLqc";

export const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/M%26A+Handyman+Services+Dublin/@53.3251989,-6.2221324,17z/data=!3m1!4b1!4m6!3m5!1s0xa51eeff7d6cc5b71:0xa72e28802d8e07fc!8m2!3d53.3251989!4d-6.2195575!16s%2Fg%2F11z6701y0q?authuser=0&hl=en&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D";

export const GOOGLE_RATING = 4.9;
export const GOOGLE_REVIEW_COUNT = 10;

export const FALLBACK_REVIEWS: GoogleReview[] = [
  {
    name: "Natalia Kornilova",
    stars: 5,
    date: "2 weeks ago",
    service: "Flooring & Painting",
    text: "Alex did an excellent job in a short time as we had to move in a new apartment urgently. He changed the flooring and did painting for us. Measured everything, gave a list of what's needed and price for work was very reasonable. Would definitely recommend his services.",
  },
  {
    name: "Elizabeth Byrne",
    stars: 5,
    date: "a month ago",
    service: "Painting, Handles & Light Switch",
    text: "We had Alex do work in our house and we were really happy. He did an exceptionally great job painting . He also replaced window handles and light switch. He is so neat and clean. He is very reliable & efficient and came exactly on time every time. Such a polite guy. We would highly recommend Alex.",
    reply: "Thank you Elizabeth so much for your kind review and support!",
  },
  {
    name: "Arin",
    stars: 5,
    date: "3 months ago",
    service: "General Repairs",
    text: "Had a great experience getting some work done. He showed up right when promised, got straight to work, and did a really clean, solid job. The whole process was smooth and hassle-free. Would gladly recommend him to anyone!",
  },
  {
    name: "Noel Doyle",
    stars: 5,
    date: "4 weeks ago",
    service: "Water Tank Insulation",
    text: `Here is a customized, glowing review specifically tailored for Alex's work insulating your water tank in the loft: Review Template Rating: ⭐⭐⭐⭐⭐ (5/5 Stars) Headline: Fantastic service from Alex – professional, clean, and top-quality work! Review: "I recently had Alex come out to insulate my water tank in the roof, and I couldn't be more pleased with the experience. From start to finish, he was absolute professional—punctual, polite, and clearly very knowledgeable about what needed to be done. > Working in a loft space isn't the easiest job, but Alex got straight to work, used high-quality materials, and made sure everything was properly fitted and secured to prevent heat loss and freezing. He even left the work area a completely neat and tidy when he finished. It's hard to find tradespeople who are this reliable, thorough, and respectful of your home. I'll definitely be keeping his number handy for future home maintenance and would whole heartedly recommend Alex to anyone needing dependable work!" Noel Doyle.`,
    reply:
      "Thank you, Noel! I really appreciate your kind words and recommendation. It was a pleasure working with you!",
  },
  {
    name: "Teresa Brophy",
    stars: 4,
    date: "3 months ago",
    service: "Cabinet Cover & Garden Fence",
    text: "Very happy with service.. Alex did a very good job fitting cabinet cover over dishwasher and fixing garden fence.. no fuss and efficient, reasonable prices .. would highly recommend service",
  },
  {
    name: "Aigul Avizen",
    stars: 5,
    date: "5 months ago",
    service: "Painting",
    text: "Excellent work from start to finish!!! The walls and ceilings in my home were painted to a very high standard with great attention to detail. The work was completed on time, everything was left clean and tidy, and the final result looks fantastic. I'm very happy with the quality and would highly recommend this service. Thank you!🥳",
  },
  {
    name: "Lorna Flynn",
    stars: 5,
    date: "5 months ago",
    service: "General Repairs",
    text: "Highly recommend, Came last minute and everything done really well, Alex went the extra mile.",
  },
  {
    name: "Elena Mikhailova",
    stars: 5,
    date: "5 months ago",
    service: "Flooring",
    text: "Had all my floors done, excellent job. I recommend",
    reply:
      "Thank you for your feedback! We're glad you're happy with the floors and really appreciate your recommendation.",
  },
  {
    name: "Josepha Madigan TD (Cllr)",
    stars: 5,
    date: "2 weeks ago",
    service: "General Repairs",
    text: "Great work, reasonable & tidy",
  },
  {
    name: "朱海波",
    stars: 5,
    date: "4 months ago",
    service: "Google review",
    text: "",
  },
];

// Merge live Google reviews into the fallback list: a live review whose
// author is not in the fallback list is a NEW review — it goes on top.
// Live data refreshes the text/date of reviews we already show.
export function mergeLiveReviews(
  live: { name: string; stars: number; date: string; text: string }[],
): GoogleReview[] {
  const merged = [...FALLBACK_REVIEWS];
  for (const l of live) {
    const idx = merged.findIndex(
      (r) => r.name.trim().toLowerCase() === l.name.trim().toLowerCase(),
    );
    if (idx >= 0) {
      merged[idx] = { ...merged[idx], stars: l.stars, date: l.date, text: l.text || merged[idx].text };
    } else {
      merged.unshift({
        name: l.name,
        stars: l.stars,
        date: l.date,
        service: "Google review",
        text: l.text,
        isNew: true,
      });
    }
  }
  return merged;
}
