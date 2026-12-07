# WhatsApp Business setup (free)

The free **WhatsApp Business** app answers new customers automatically, collects their details and keeps every chat organised. Laya only has to step in to confirm whether she's available.

**How it works with the website:** after a booking, the customer taps **Send details on WhatsApp**. Their full booking (reference, date, venue, look and so on) arrives in Laya's chat already typed out.

Replace `YOUR-SITE` below with the real website address.

## 1. Install and set up the profile

1. Install **WhatsApp Business** from the Play Store or App Store and register Laya's business number. An existing WhatsApp number can be moved over; chats are kept.
2. **Settings → Business tools → Business profile**:
   - Category: **Beauty, Cosmetic & Personal Care**
   - Description: *Bridal, party and photoshoot makeup. Book online: YOUR-SITE/book.html*
   - Hours, address/area, email, website and Instagram

## 2. Greeting message (sent automatically to new customers)

**Business tools → Greeting message → On → Send to: Everyone**

> Hi! Thank you for reaching out to Laya Makeup Artist 💄
>
> To check availability, please share:
> 1. Your name
> 2. Event (wedding, reception, party…) and date
> 3. Venue or area
> 4. Number of people needing makeup
> 5. The look you'd love (photos welcome!)
>
> Or book in 2 minutes here: YOUR-SITE/book.html
>
> Laya will confirm her availability personally, usually within a few hours.

## 3. Away message (outside working hours)

**Business tools → Away message → On → Outside of business hours**

> Thanks for your message! Laya is with a client right now and will reply as soon as she can. Meanwhile, you can book or see packages here: YOUR-SITE

## 4. Quick replies

**Business tools → Quick replies → +**. Laya types `/` and the shortcut in a chat to send the full message. Adjust prices and policies to match how she works.

| Shortcut | Message |
|---|---|
| `/prices` | Here are my starting prices: Bridal from ₹15,000 · Engagement & reception from ₹8,000 · Party from ₹3,500 · Photoshoot from ₹5,000. Wedding packages: YOUR-SITE/#packages |
| `/book` | You can book in 2 minutes here: YOUR-SITE/book.html — I'll confirm availability right after. |
| `/details` | To check my availability, please share your event date, venue, number of people and the look you'd like. |
| `/available` | Good news — I'm available on that date! 🎉 To block it for you, [advance and payment details]. |
| `/notavailable` | I'm so sorry, I'm already booked on that date. If your timings are flexible, or you have other functions, I'd love to help with those. |
| `/trial` | Trials are best 3–4 weeks before the wedding. Please bring photos of your outfit and jewellery. Would you like to book one? |
| `/prep` | Before your appointment: clean, moisturised skin, no new products or facials in the last week, and drink plenty of water. |
| `/thanks` | Thank you so much for choosing me! If you loved your look, a short review would mean a lot 💛 |

## 5. Labels (to track every enquiry)

**Business tools → Labels**. Create these and long-press any chat to tag it:

New enquiry · Waiting for details · Available, quote sent · Confirmed · Advance paid · Completed

These match the **Status** column in the Google Sheet.

## 6. Catalogue (customers can browse services in WhatsApp)

**Business tools → Catalogue → Add new item**. Add one item per service and package, each with a photo, a "from" price and a short description, plus a link to `YOUR-SITE/book.html`.

## 7. Short link and QR code

**Business tools → Short link** gives a `wa.me` link and a QR code. Put the link in the Instagram bio and print the QR code on visiting cards.

---

### When it's time for a full chatbot

When enquiries become too many to handle by hand, the next step is the **WhatsApp Business Platform (API)** with a chatbot tool that asks the questions and saves answers to the same Google Sheet. It needs a separate number, a Meta business account and a paid or self-hosted chatbot service, and Meta charges for some message types. Until then, the free app above covers everything except automatic back-and-forth conversations.
