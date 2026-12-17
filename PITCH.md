# One-page pitch — why this version gets a yes

## The problem with the first sample

It looked premium, but it was still a template:

- invented lime/orange branding,
- no photos of the actual gym,
- no way to capture a lead,
- fake prices and fake coach names.

An owner can smell that in five seconds. The fix is not more animation. It is **their photos, their brand, and a lead path that lands in their WhatsApp.**

## What is different now

| Their objection | What the page does |
| --- | --- |
| "This could be any gym." | Six real photos of the Lajpat Nagar floor, plus the hero and reception shot. Captions name the cardio zone, strength zone and free weights. |
| "That's not our logo/colour." | The mark, the blue/red palette and the ACTIVE FITNESS bar are rebuilt from their own signage. |
| "Will it get me customers?" | A free-trial form captures name, number, goal and preferred time, then opens WhatsApp with the message written. Sticky Call / WhatsApp / Free trial on every phone screen. |
| "I don't want fake prices." | No prices are invented. The page says the current rate comes on WhatsApp, and the owner can add a fixed chart in `src/data/gym.ts` whenever they want. |
| "Where are the trainers?" | No fake coach profiles. The coaching section uses what reviewers already say and routes personal-training enquiries to WhatsApp. |
| "Is it fast on a phone?" | One 88 KB hero image, lazy gallery, no canvas effects on mobile, 17-hour open badge computed in IST. |

## The 60-second demo

1. Open the page on your phone. Let them hold it. The hero photo is their floor.
2. Tap **Book a free trial**, fill a name and number, send it on WhatsApp. Show that the message arrives already written.
3. Open `/?owner=1`. Show the lead sitting in the owner preview (same-device demo), and tap **CSV**. In production the same enquiry is a WhatsApp message plus a row in a Sheet/CRM.
4. Scroll to **Inside FLUID**. Stop on the reception photo with their logo. This is the moment it stops being a template.

## What to ask the owner for (10 minutes)

1. **8–10 phone photos** — floor at eye level, trainers, front desk, building exterior. Vertical is fine.
2. **Logo file** (PNG/SVG) or a clear photo of the signage.
3. **Current membership chart** — monthly, quarterly, annual, plus any offer. One line each.
4. **Trainer names** and one line each (certification, specialty).
5. **Amenities** they want mentioned — lockers, showers, parking, steam, etc.
6. **Confirm the free-trial offer** (or swap it for a paid day pass) — the form and hero both promise a free session.
7. **A domain** they want (or use a free subdomain for the pitch).

Everything else is already wired. The photos go in `public/photos/`, the rest goes in `src/data/gym.ts`.

## Send-ready message

> Sir, I rebuilt the FLUID Lajpat Nagar page using your actual gym — your photos, your logo and colours, your Google rating and hours. It also has a free-trial form that sends the lead straight to your WhatsApp, and a small owner view so you can see every enquiry. Open it on your phone: https://fluid-gyms.vercel.app/ — if you like the direction, I need 10 minutes of your time for the real photos and membership rates.

## What not to oversell

- Do not promise "more customers" without traffic. Promise a **clearer path from visitor to WhatsApp enquiry**.
- Do not publish the 2018 photos as final. Say plainly: "these are from your public listing; we will swap in fresh ones."
- Do not publish invented prices or trainer names. The page is designed to look complete without them.
- Do not call it an official site until the owner approves the copy and logo.
- Be straight that the owner inbox is a browser demo; real leads arrive as WhatsApp messages. Wiring it to a Sheet is a small, separate job.

## Files worth showing

- `docs/preview-desktop.jpg` — desktop hero.
- `docs/preview-mobile.jpg` — phone hero with sticky actions.
- `/?owner=1` — lead inbox demo.
- `src/data/gym.ts` — the only file the owner's details live in.
