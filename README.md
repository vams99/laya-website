# Laya — Makeup Artist website

A free, complete booking setup for a makeup business:

- **Website** with wedding looks for each ceremony, a "find your look" quiz, packages, FAQ, portfolio and a bridal countdown
- **Booking page** (`book.html`) in four short steps, plus a review screen
- **Laya Studio** at `/admin`: every booking with stats, search, status tracking, notes, quotes, WhatsApp reply templates and CSV export
- **Website editor** at `/admin/cms` where Laya edits all text, prices, photos, colours and FAQs
- **Bookings server** that stores every booking (Netlify Functions + Netlify Blobs, both free), with email and Google Sheet as optional backups
- **WhatsApp**: after booking, customers send their details to Laya on WhatsApp in one tap

Everything runs on free plans.

## What's inside

| Path | What it is |
|---|---|
| `site/index.html` | Main website |
| `site/book.html` | Booking page |
| `site/admin/` | **Laya Studio** — the bookings dashboard (`/admin`) |
| `site/admin/cms/` | The website editor (`/admin/cms`, Decap CMS) |
| `site/content/*.json` | All text, prices, photos and colours (edited through the website editor) |
| `site/images/uploads/` | Photos uploaded from the editor |
| `netlify/functions/bookings.mjs` | The bookings server (`/api/bookings`), storing bookings in Netlify Blobs |
| `setup/` | Google Sheet tracker and WhatsApp Business guides |

## How bookings flow

1. A customer books on `/book.html`.
2. The booking is saved on the bookings server and appears in **Laya Studio** (`/admin`) as **New**.
3. Netlify Forms also emails it to Laya as a backup (once form notifications are on).
4. The customer can send the same details to Laya on WhatsApp in one tap.
5. In Laya Studio, Laya replies with a WhatsApp template, updates the status, and keeps her quote and notes.

## Go live (about 15 minutes, on a laptop)

1. **GitHub:** create a free account at github.com → **New repository** (e.g. `laya-website`, branch `main`) → **uploading an existing file** → drag in everything from this folder → **Commit**.
2. **Netlify:** create a free account at netlify.com → **Add new site → Import an existing project → GitHub** → pick the repo. The build settings come from `netlify.toml` (publish folder `site`), so the defaults are fine → **Deploy**.
3. **Site name:** Site configuration → Change site name → e.g. `laya-makeup` gives `laya-makeup.netlify.app`. A custom domain can be added later.
4. **Dashboard logins:** Project configuration → **Identity → Enable Identity**. Set Registration to **Invite only**. Under Identity → Services, **Enable Git Gateway** (the website editor needs this; the bookings dashboard only needs Identity).
5. **Invite Laya:** Identity tab → **Invite users** → her email. She clicks the email link, sets a password and lands in Laya Studio.
6. **Booking emails:** **Forms** tab → enable form detection, then **Deploys → Trigger deploy** once. Under Forms → **Form notifications → Email notification**, add Laya's email for the `booking` form.
7. **Google Sheet (optional):** follow `setup/GOOGLE-SHEET.md`.
8. **WhatsApp:** follow `setup/WHATSAPP-SETUP.md` and put the real site address in the messages.

## Before launch — Laya's checklist (in the website editor, `/admin/cms`)

- **Colours, fonts & contact:** real phone, WhatsApp number (digits with country code, e.g. 919876543210), email, Instagram, location
- **Services & prices** and **Wedding packages:** her real prices
- **Portfolio photos:** upload real photos of her work
- **Home page & About:** her own words and photo; clear the "Note at top" field
- **FAQ:** check every answer matches how she works (travel, trials, advance)
- **Client reviews:** add real reviews from clients as they come in (the section stays hidden until then)

After clicking **Publish**, the live site updates in about a minute.

## Free plan limits

Netlify's free plan has monthly limits on form submissions and bandwidth that suit a small business. Check netlify.com/pricing for the current numbers. If the form limit is ever reached, bookings still go to the Google Sheet and WhatsApp.
