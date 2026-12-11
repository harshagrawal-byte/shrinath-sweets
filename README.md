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

## Domain
Set the env var `NEXT_PUBLIC_SITE_URL=https://www.yourdomain.in` in Vercel (Settings → Environment Variables) and redeploy.
Without it, the site uses Vercel's production URL for canonicals, sitemap and structured data.
