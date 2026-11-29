import type { Metadata } from "next";
import "./globals.css";
import { PHONE_HREF, WHATSAPP_URL } from "../components/site-chrome";

export const metadata: Metadata = {
  title: "M&A Handyman Services Dublin | Handyman in Ballsbridge, Dublin 4",
  description:
    "M&A Handyman Services Dublin — rated 4.9 stars from 10 Google reviews. Handyman services in Ballsbridge, Dublin 4: drywall & painting, minor plumbing & electrical, carpentry, flooring, doors & windows, furniture assembly and home repairs. Call 089 480 2171 for a free quote.",
  icons: { icon: "/logo.svg" },
  openGraph: {
    title: "M&A Handyman Services Dublin | Handyman in Ballsbridge, Dublin 4",
    description:
      "Rated 4.9 stars from 10 Google reviews. Reliable handyman services in Ballsbridge, Dublin 4. Call 089 480 2171 for a free quote.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <div className="sticky-cta">
          <a className="sticky-cta-call" href={PHONE_HREF}>Contact Us</a>
          <a className="sticky-cta-wa" href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
      </body>
    </html>
  );
}
