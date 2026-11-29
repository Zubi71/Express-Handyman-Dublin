"use client";

import { useEffect, useState } from "react";
import {
  FALLBACK_REVIEWS,
  GOOGLE_MAPS_URL,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  mergeLiveReviews,
  type GoogleReview,
} from "../data/reviews";

type LivePayload = {
  source: "live" | "fallback";
  rating: number;
  count: number;
  reviews: { name: string; stars: number; date: string; text: string }[];
};

export function useGoogleReviews() {
  const [reviews, setReviews] = useState<GoogleReview[]>(FALLBACK_REVIEWS);
  const [rating, setRating] = useState(GOOGLE_RATING);
  const [count, setCount] = useState(GOOGLE_REVIEW_COUNT);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/reviews")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: LivePayload | null) => {
        if (cancelled || !data) return;
        if (data.source === "live") {
          setReviews(mergeLiveReviews(data.reviews));
          setRating(data.rating);
          setCount(data.count);
          setLive(true);
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  return { reviews, rating, count, live };
}

function stars(n: number) {
  return "★".repeat(Math.max(0, Math.min(5, n))) + "☆".repeat(Math.max(0, 5 - n));
}

function initials(name: string) {
  const first = name.trim().charAt(0);
  return first || "G";
}

export function GoogleReviewCard({
  review,
  variant,
}: {
  review: GoogleReview;
  variant: "review" | "testi";
}) {
  if (variant === "testi") {
    return (
      <article className="testi-card">
        <div className="stars">{stars(review.stars)}</div>
        {review.text ? (
          <blockquote>&ldquo;{review.text}&rdquo;</blockquote>
        ) : (
          <blockquote>Left a {review.stars}-star rating on Google.</blockquote>
        )}
        <div className="testi-who">
          <span className="testi-avatar">{initials(review.name)}</span>
          <div>
            <strong>{review.name}</strong>
            <span>
              {review.date} · Google review
              {review.isNew ? " · New" : ""}
            </span>
          </div>
        </div>
      </article>
    );
  }
  return (
    <article className="review-card">
      <div className="review-head">
        <span className="review-avatar">{initials(review.name)}</span>
        <div>
          <strong>{review.name}</strong>
          <span className="review-area">
            {review.date} · Google review
            {review.isNew ? " · New" : ""}
          </span>
        </div>
        <span className="stars">{stars(review.stars)}</span>
      </div>
      <span className="work-cat">{review.service}</span>
      {review.text ? (
        <p>&ldquo;{review.text}&rdquo;</p>
      ) : (
        <p>Left a {review.stars}-star rating on Google.</p>
      )}
      {review.reply ? (
        <div className="owner-reply">
          <strong>Response from Alex</strong>
          <p>&ldquo;{review.reply}&rdquo;</p>
        </div>
      ) : null}
    </article>
  );
}

export function GoogleReviewsSection({
  variant,
  limit,
}: {
  variant: "review" | "testi";
  limit?: number;
}) {
  const { reviews, live } = useGoogleReviews();
  return <GoogleReviewList reviews={reviews} variant={variant} limit={limit} live={live} />;
}

export function GoogleReviewList({
  reviews,
  variant,
  limit,
  live,
}: {
  reviews: GoogleReview[];
  variant: "review" | "testi";
  limit?: number;
  live: boolean;
}) {
  const shown = typeof limit === "number" ? reviews.slice(0, limit) : reviews;
  const gridClass = variant === "testi" ? "testi-grid" : "review-grid";
  return (
    <>
      <div className={gridClass}>
        {shown.map((r) => (
          <GoogleReviewCard key={r.name} review={r} variant={variant} />
        ))}
      </div>
      <p className="google-link-row">
        <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
          See all reviews on Google →
        </a>
        {live ? <span className="live-badge">Live from Google</span> : null}
      </p>
    </>
  );
}
