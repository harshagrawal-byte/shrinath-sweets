# Shrinath Sweets & Farsan — website

Next.js (App Router) + TypeScript. Every page is static. Deploys on Vercel with no settings.

```powershell
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Where to change things
- **Phone, address, hours, WhatsApp, map pin, domain** → `data/business.ts` (one place, used everywhere incl. JSON-LD)
- **Menu items / prices** → `data/menu.ts` (add `price: "₹… / kg"` only once confirmed)
- **Festival specials** → `app/page.tsx` (`festivals`)
- **Catering FAQ answers** → `app/catering/page.tsx` (`faqs`)
- **Colours / fonts** → `app/globals.css`, `app/layout.tsx`

Search the code for `⚠️ TO CONFIRM` to find every placeholder that still needs the owner's input.

## Live site
https://shrinathfarsan.vercel.app (Vercel project `shrinath-website`).

The main address is set in `data/business.ts` (`PRODUCTION_URL`) and is used for canonicals, the sitemap and structured data.
If the site moves to a custom domain, change it there and redeploy.

## Logos
Owner's logos: originals in `app/Assets`, web copies in `public/images/logo-shrinath-*.jpg`.
They are also used for the WhatsApp/social share image (`app/opengraph-image.tsx`) and the phone home-screen icon (`app/apple-icon.tsx`).
