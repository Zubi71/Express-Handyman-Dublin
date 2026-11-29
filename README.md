# M&A Handyman Services Dublin — Website

6-page Next.js (App Router) website for M&A Handyman Services Dublin,
a handyman business based in Ballsbridge, Dublin 4, Ireland.

- Phone: 089 480 2171
- Address: 5 Shrewsbury Park, Ballsbridge, Dublin, D04 P205
- Google rating: 4.9 stars, 10 reviews
- Contact: call or WhatsApp (no email on file)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm run build
npm run start
```

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project → Import** the repo.
3. Framework preset: **Next.js** (auto-detected). No environment variables needed.
4. Deploy.

## Notes

- 6 pages: Home, About, Services, Gallery, Reviews, Contact (`src/app/`).
- Navy `#00162e` + amber `#fea619` scheme; shared `.container` class
  (`max-width: 1400px`, centered); sticky mobile bar with Contact Us (call)
  and WhatsApp buttons.
- The quote / estimate / review forms have no backend — submitting opens
  WhatsApp with a pre-filled message to 089 480 2171.
- Only verified facts are shown: real phone, address and Google rating
  (4.9 stars, 10 reviews) and the 10 real Google Maps reviews (copied
  verbatim on 2026-11-29, in `src/data/reviews.ts`). The site also has a
  live-review route (`src/app/api/reviews/route.ts`): with a Google Places
  API key in `GOOGLE_PLACES_API_KEY` it fetches the live list once a day
  and merges any new review in automatically (the Places API returns at
  most 5 reviews per call). Without the key it shows the saved list.
  Service photos are stock images; the services listed are generic
  handyman services until the owner's real list is confirmed.
