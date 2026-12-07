# Laya — Makeup Artist website

A free, complete booking setup for a makeup business:

- **Website** with wedding looks for each ceremony, a "find your look" quiz, packages, FAQ, portfolio and a bridal countdown
- **Booking page** (`book.html`) in four short steps, plus a review screen
- **Dashboard** at `/admin` where Laya edits all text, prices, photos, colours and FAQs
- **Bookings** arrive by email, in the Netlify Forms tab and (optionally) in a Google Sheet tracker
- **WhatsApp**: after booking, customers send their details to Laya on WhatsApp in one tap

Everything runs on free plans.

## What's inside

| Path | What it is |
|---|---|
| `index.html` | Main website |
| `book.html` | Booking page |
| `content/*.json` | All text, prices, photos and colours (edited through the dashboard) |
| `admin/` | The dashboard (Decap CMS) |
| `images/uploads/` | Photos uploaded from the dashboard |
| `setup/GOOGLE-SHEET.md` + `bookings-sheet.gs` | Bookings tracker in Google Sheets |
| `setup/WHATSAPP-SETUP.md` | WhatsApp Business app setup with ready-to-paste messages |

## Go live (about 15 minutes, on a laptop)

1. **GitHub:** create a free account at github.com → **New repository** (e.g. `laya-website`, branch `main`) → **uploading an existing file** → drag in everything from this folder → **Commit**.
2. **Netlify:** create a free account at netlify.com → **Add new site → Import an existing project → GitHub** → pick the repo. Leave the build command empty and the publish directory as `.` → **Deploy**.
3. **Site name:** Site configuration → Change site name → e.g. `laya-makeup` gives `laya-makeup.netlify.app`. A custom domain can be added later.
4. **Dashboard logins:** Project configuration → **Identity → Enable Identity**. Set Registration to **Invite only**. Under Identity → Services, **Enable Git Gateway**.
5. **Invite Laya:** Identity tab → **Invite users** → her email. She clicks the email link, sets a password and lands in the dashboard.
6. **Booking emails:** **Forms** tab → enable form detection, then **Deploys → Trigger deploy** once. Under Forms → **Form notifications → Email notification**, add Laya's email for the `booking` form.
7. **Google Sheet (optional):** follow `setup/GOOGLE-SHEET.md`.
8. **WhatsApp:** follow `setup/WHATSAPP-SETUP.md` and put the real site address in the messages.

## Before launch — Laya's checklist (in the dashboard)

- **Colours, fonts & contact:** real phone, WhatsApp number (digits with country code, e.g. 919876543210), email, Instagram, location
- **Services & prices** and **Wedding packages:** her real prices
- **Portfolio photos:** upload real photos of her work
- **Home page & About:** her own words and photo; clear the "Note at top" field
- **FAQ:** check every answer matches how she works (travel, trials, advance)
- **Client reviews:** add real reviews from clients as they come in (the section stays hidden until then)

After clicking **Publish**, the live site updates in about a minute.

## Free plan limits

Netlify's free plan has monthly limits on form submissions and bandwidth that suit a small business. Check netlify.com/pricing for the current numbers. If the form limit is ever reached, bookings still go to the Google Sheet and WhatsApp.
