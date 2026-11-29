"use client";

import { useState } from "react";
import Image from "next/image";
import {
  SiteHeader,
  SiteFooter,
  PageHero,
  CtaBand,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_URL,
} from "../../components/site-chrome";

const REVIEWS = [
  {
    name: "Josepha",
    area: "Ballsbridge, Dublin 4",
    date: "Nov 12, 2026",
    service: "Curtain Rail Fitting",
    text: "Alex really helped with my curtain rail. Very nice man and reasonable.",
  },
];

const BACKED = [
  { img: "/images/rev-bookshelves.jpg", title: "Custom White Oak Built-In Library", area: "Ballsbridge, Dublin 4" },
  { img: "/images/portfolio-drywall.jpg", title: "Seamless Ceiling Restoration & Texture Blend", area: "Donnybrook, Dublin 4" },
  { img: "/images/portfolio-deck.jpg", title: "Structural Cedar Staircase Rebuild", area: "Sandymount, Dublin 4" },
];

export default function ReviewsPage() {
  const [sent, setSent] = useState(false);
  const [rating, setRating] = useState(5);
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Ballsbridge Community Trust Report"
          title="Trusted by Ballsbridge & Dublin 4 Homeowners"
          sub="Real experiences, authentic craftsmanship, and verified 4.9-star ratings from Ballsbridge, Dublin 4 and nearby areas."
        />

        <section className="stats-band">
          <div className="container stats-grid">
            <div className="stat">
              <span className="stat-num">4.9 / 5.0</span>
              <span className="stat-label">Google rating · 10 reviews</span>
            </div>
            <div className="stat">
              <span className="stat-num">★ ★ ★ ★ ★</span>
              <span className="stat-label">4.9-star track record in Dublin 4</span>
            </div>
            <div className="stat">
              <span className="stat-num">Google Verified</span>
              <span className="stat-label">4.9-star local handyman</span>
            </div>
            <div className="stat">
              <span className="stat-num">Ballsbridge, Dublin 4</span>
              <span className="stat-label">Based in Ballsbridge · serving Dublin 4</span>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">What Ballsbridge homeowners say</span>
              <h2>Verified client reviews</h2>
              <p>Sorted by most recent date.</p>
            </div>
            <div className="review-grid">
              {REVIEWS.map((r) => (
                <article key={r.name} className="review-card">
                  <div className="review-head">
                    <span className="review-avatar">{r.name.charAt(0)}</span>
                    <div>
                      <strong>{r.name}</strong>
                      <span className="review-area">{r.area} · {r.date}</span>
                    </div>
                    <span className="stars">★★★★★</span>
                  </div>
                  <span className="work-cat">{r.service}</span>
                  <p>&ldquo;{r.text}&rdquo;</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Before &amp; After Authenticity</span>
              <h2>Recent work backed by reviews</h2>
            </div>
            <div className="portfolio-grid">
              {BACKED.map((b) => (
                <article key={b.img} className="work-card">
                  <Image src={b.img} alt={b.title} width={800} height={500} />
                  <div className="work-body">
                    <span className="work-cat">{b.area}</span>
                    <h3>{b.title}</h3>
                    <p>Verified project</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Past homeowner experience</span>
              <h2>Had work done recently? Share your experience.</h2>
              <p>We rely on word of mouth from Ballsbridge neighbours. Your review is read directly by our team.</p>
            </div>
            <div className="form-wrap narrow">
              {sent ? (
                <div className="form-success">
                  <strong>✓ Thank you!</strong>
                  <p>Thank you! WhatsApp should have opened with your review ready to send.</p>
                </div>
              ) : (
                <form
                  className="quote-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const data = new FormData(e.currentTarget);
                    const body = encodeURIComponent(
                      `Hi Alex, here's my review of M&A Handyman Services Dublin.\n\nName: ${data.get("name")}\nNeighborhood: ${data.get("area")}\nProject: ${data.get("project")}\nRating: ${rating} / 5\n\n${data.get("feedback")}`
                    );
                    window.open(`${WHATSAPP_URL}?text=${body}`, "_blank");
                    setSent(true);
                  }}
                >
                  <label>
                    Your Full Name
                    <input name="name" required placeholder="Your name" />
                  </label>
                  <label>
                    Neighborhood / Town
                    <input name="area" required placeholder="e.g. Ballsbridge" />
                  </label>
                  <label>
                    Project Category
                    <select name="project">
                      <option>Architectural Trim &amp; Carpentry</option>
                      <option>Drywall &amp; Interior Painting</option>
                      <option>Plumbing &amp; Leak Repair</option>
                      <option>Exterior Doors &amp; Decking</option>
                      <option>General Handyman Tasks</option>
                    </select>
                  </label>
                  <label>
                    Overall Rating
                    <span className="star-picker">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button type="button" key={n} className={rating >= n ? "star on" : "star"} onClick={() => setRating(n)} aria-label={`${n} stars`}>
                          ★
                        </button>
                      ))}
                      <span>{rating}.0 Star Experience</span>
                    </span>
                  </label>
                  <label>
                    Project Feedback &amp; Scope Summary
                    <textarea name="feedback" rows={4} required placeholder="Tell us how the work went…" />
                  </label>
                  <button className="btn btn-amber" type="submit">
                    Submit Client Review →
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        <CtaBand
          title="Ready to experience 4.9-star handyman service?"
          sub="Put Ballsbridge's top-rated handyman to work. Send us your project list or emergency repair request today for a prompt, flat-rate quote."
        />
      </main>
      <SiteFooter />
    </>
  );
}
