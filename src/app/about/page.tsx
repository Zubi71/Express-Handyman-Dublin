import Image from "next/image";
import {
  SiteHeader,
  SiteFooter,
  PageHero,
  CtaBand,
} from "../../components/site-chrome";

export const metadata = {
  title: "About Us | M&A Handyman Services Dublin — Ballsbridge, Dublin 4",
  description:
    "Built on reliability, craftsmanship, and Ballsbridge trust. Our four pillars and the standards behind every repair.",
};

const PILLARS = [
  {
    n: "Pillar 01",
    title: "Punctuality & Respect",
    desc: "Your calendar matters. We notify you when our van departs, arrive inside our guaranteed arrival slot, and treat family spaces with quiet professionalism.",
    note: "Arrival time confirmed in advance",
  },
  {
    n: "Pillar 02",
    title: "Upfront Transparent Pricing",
    desc: "No hidden travel fees, no phantom hourly inflations, and no invoice surprises. All tasks receive an explicit, itemized scope before tools touch walls.",
    note: "Locked estimates prior to work",
  },
  {
    n: "Pillar 03",
    title: "True Craftsmanship",
    desc: "We never take shortcuts behind drywall or under subfloors. Mortised joints, plumb framing, tight electrical terminations, and architectural precision.",
    note: "Careful work, built to last",
  },
  {
    n: "Pillar 04",
    title: "Clean Worksite Guarantee",
    desc: "Shoe coverings, floor runners, HEPA-filtered vacuum extraction, and meticulous debris removal ensure your home stays spotless after we depart.",
    note: "\u201CCleaner than we found it\u201D rule",
  },
];

const CRAFTS = [
  {
    title: "Finish Carpentry & Millwork",
    desc: "Custom wainscoting, pocket door alignment, historical trim replication, and structural subfloor repairs throughout Ballsbridge and Dublin 4.",
    tags: ["Cabinetry", "Door Hangs", "Historic Trim"],
  },
  {
    title: "Electrical & Plumbing",
    desc: "Electrical sub-panel maintenance, whole-home circuit updates, water fixture installations, water heater diagnostics, and smart home lighting integrations.",
    tags: ["Breaker Panels", "Fixture Updates", "Leak Isolation"],
  },
  {
    title: "Drywall & Restoration",
    desc: "Seamless ceiling repairs, acoustic texture removal, flawless Level 5 drywall finishing, and accurate paint-matching across challenging interior spaces.",
    tags: ["Texture Blend", "Ceiling Patches", "Surface Prep"],
  },
];

const TESTIMONIALS = [
  {
    text: "Alex really helped with my curtain rail. Very nice man and reasonable.",
    name: "Josepha",
    area: "Ballsbridge, Dublin 4",
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Ballsbridge Master Tradesmen"
          title="Built on Reliability, Craftsmanship, and Ballsbridge Trust."
          sub="Serving homeowners across Ballsbridge, Dublin 4 and the surrounding areas who value straight talk, prompt arrivals, and work performed right the first time."
        />

        <section className="section">
          <div className="container about-split">
            <div className="about-img">
              <Image src="/images/hero-handyman.jpg" alt="Handyman at work in a Ballsbridge home" width={900} height={650} />
            </div>
            <div>
              <span className="eyebrow">Our Founding Principle</span>
              <h2>Why homeowners in Ballsbridge call M&amp;A</h2>
              <p>
                Too many homeowners have dealt with unreturned calls, vague quotes and rushed half-done jobs. Our
                standard is simple: a clear written quote before work starts, on-time arrivals, and work done right
                the first time — so hiring us takes no second guessing.
              </p>
              <p>
                When a tap leaks under your sink or a door needs re-hanging, you shouldn&apos;t have to spend your weekend
                micromanaging a crew or dreading the final bill. We treat every home with the same care we would want
                in our own.
              </p>
              <p className="quote-line">&ldquo;Never make homeowners second-guess quality.&rdquo;</p>
              <ul className="check-list">
                <li>Arrival Precision — confirmed arrival window</li>
                <li>Pricing Clarity — written upfront</li>
                <li>4.9 ★ rated on Google — 10 reviews</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">The Four Pillars</span>
              <h2>The non-negotiable standards of our crew</h2>
              <p>Every technician dispatched to your home adheres strictly to four operational doctrines.</p>
            </div>
            <div className="cards-3">
              {PILLARS.map((p) => (
                <article key={p.n} className="card">
                  <span className="card-tag">{p.n}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <p className="card-note">✓ {p.note}</p>
                </article>
              ))}
              <article className="card">
                <span className="card-tag">Our Promise</span>
                <h3>Free estimates, always</h3>
                <p>
                  We arrive on time, protect your hardwood floors with heavy canvas drops, quote an honest flat rate
                  before turning a screw, and vacuum every wood shaving before we shake your hand.
                </p>
                <p className="card-note">✓ No obligation, ever</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">The Craftsmen In Your Home</span>
              <h2>Experienced masters, never subcontracted</h2>
              <p>We do not farm your projects out to nameless third parties. Meet the dedicated career tradesmen who uphold our name.</p>
            </div>
            <div className="cards-3">
              {CRAFTS.map((c) => (
                <article key={c.title} className="card">
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                  <div className="tag-row">
                    {c.tags.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Our Regional Roots</span>
              <h2>Proudly based in Ballsbridge, Dublin 4</h2>
              <p>
                We are not a franchise or an anonymous app. We are local — based at 5 Shrewsbury Park, Ballsbridge —
                serving homes across Dublin 4 and the nearby areas.
              </p>
            </div>
            <div className="stats-grid">
              <div className="stat">
                <span className="stat-num">4.9 ★</span>
                <span className="stat-label">Google rating · 10 reviews</span>
              </div>
              <div className="stat">
                <span className="stat-num">9</span>
                <span className="stat-label">Service categories</span>
              </div>
              <div className="stat">
                <span className="stat-num">Free</span>
                <span className="stat-label">Estimates, no obligation</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">What Ballsbridge homeowners say</span>
              <h2>Trusted by our neighbors</h2>
            </div>
            <div className="testimonials-grid">
              {TESTIMONIALS.map((t) => (
                <figure key={t.name} className="testimonial-card">
                  <span className="stars">★★★★★</span>
                  <blockquote>&ldquo;{t.text}&rdquo;</blockquote>
                  <figcaption>
                    <strong>{t.name}</strong>
                    <span>{t.area}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <CtaBand
          title="Experience stress-free home repairs today"
          sub="Stop putting off home maintenance. Get a precise, zero-obligation estimate from Ballsbridge's most dependable handyman team."
        />
      </main>
      <SiteFooter />
    </>
  );
}
