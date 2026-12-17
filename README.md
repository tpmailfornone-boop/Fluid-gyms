# FLUID Gym, Lajpat Nagar — landing page concept

A working concept page for **FLUID Active Fitness (FLUID Gym)**, Lajpat Nagar II, New Delhi.
Built with Vite, React 19, TypeScript, Tailwind CSS v4 and React Bits components.

**Live:** https://fluid-gyms.vercel.app/

![Desktop preview](docs/preview-desktop.jpg)

![Mobile preview](docs/preview-mobile.jpg)

## What changed from the first sample

1. **Their real photos, not a template.** Hero image, a six-photo "Inside FLUID" gallery with a lightbox, and a reception shot in the visit section — all from the gym's public listings.
2. **Their real brand.** The logo, blue/red palette and `FLUID Active Fitness` lockup come from their own signage (rebuilt as SVG). The old lime/orange identity was invented.
3. **A lead path, not just a phone number.** A free-trial form asks for name, number, goal and preferred time, then opens WhatsApp with a filled-in message. Sticky Call / WhatsApp / Free trial buttons sit at the bottom of every phone screen.
4. **No invented prices or coach names.** Membership is "current rate on WhatsApp" until the owner supplies the chart. The coaching section uses the gym's real reviews and floor instead of fake profiles.
5. **Proof it works for the business.** `/?owner=1` opens an owner preview showing every lead captured on the device, with CSV export. On a real deployment this is one POST to a Sheet/CRM.
6. **Faster and more accessible.** One 88 KB hero image, lazy-loaded gallery, `lite` mode on phones and reduced motion, labelled form fields and visible focus states.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the build
```

## What is real vs. what the owner confirms

| Item | Source | Status |
| --- | --- | --- |
| Name, address, phone, hours, 4.6★ and review count | Google Maps listing | Real |
| Photos (floor, cardio, strength, free weights, reception) | Gym's public Magicpin/Google listing, 2018 | Real, low-resolution |
| Logo and blue/red colours | Gym signage in those photos | Rebuilt as SVG, needs vector file |
| "Since 2004" | Fluid Fitness / Fluid Active Fitness public profiles | Real for the brand |
| Membership rates | — | **On request** until the owner confirms |
| Free trial | — | **Confirm**; the CTA promises a free session |
| Trainer names and profiles | — | Not invented; coaching section only uses review themes |
| Amenities (lockers, showers, parking) | — | Not claimed; add only after confirmation |

Fastest way to make it feel 100% theirs: ask for 8–10 phone photos (floor at eye level, trainers, front desk, building exterior) and the vector logo. Drop the photos in `public/photos/` and update `PHOTOS` in `src/data/gym.ts`.

## Lead flow

- The form validates an Indian mobile number, saves a lead in `localStorage` and opens `wa.me/919971958585` with a prefilled message. The visitor still has to tap send — nothing is sent behind their back.
- Owner demo: open `http://localhost:5173/?owner=1`. The floating panel lists captured leads; **CSV** downloads them, **Clear** wipes the demo data.
- This is a browser-only demo. For production, replace `saveLead()` in `src/lib/leads.ts` with a `fetch()` to Formspree, a Google Apps Script webhook, or your CRM. Keep the WhatsApp handoff — it is the fastest reply channel for an Indian gym.

## Edit in one place

- All copy, hours, plans and photo captions: `src/data/gym.ts`
- Photos: `public/photos/` (WebP)
- Colours and type: `src/index.css`
- Sections: `src/components/sections/`

The phone/WhatsApp number, address, rating and hours are all in `GYM` — change once, everywhere updates.

## Performance notes

- Hero WebP is ~88 KB at 1600 px, preloaded with `fetchpriority="high"`.
- Everything below the hero is code-split and loaded when the page is idle.
- `useLite()` drops canvas/WebGL/pointer effects on phones, touch screens, reduced-motion users and low-end devices.
- Gallery and map are lazy; the map only loads when tapped on mobile.
- Fonts are self-hosted WOFF2 with `font-display: swap`.

## Credits / caveats

Sample concept, not an official site. Photos belong to FLUID Active Fitness and come from public listings; replace with the owner's originals before launch. The logo is a recreation of their signage, not the official vector. Set the real domain for canonical/OG tags before deploying.
