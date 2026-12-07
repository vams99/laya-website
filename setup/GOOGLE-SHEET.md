# Bookings in a Google Sheet (free, about 10 minutes)

Bookings already appear in Laya Studio (`/admin`). This sheet is an optional extra copy: every booking from the website then also appears as a new row, with a **Status** dropdown Laya can use to track it:

New → Contacted → Confirmed → Advance paid → Done (or Not available / Cancelled)

Do this on a laptop, signed in to Laya's Google account.

1. Go to sheets.google.com and create a blank sheet. Name it **Laya – Bookings**.
2. Click **Extensions → Apps Script**. Delete what's in the editor, then paste in everything from `setup/bookings-sheet.gs`. Click the save icon.
3. In the function menu at the top, choose **setup** and click **Run**. Google asks for permission: choose Laya's account, then **Advanced → Go to project (unsafe) → Allow**. Google shows this warning for every personal script; this one only writes to this sheet.
4. Click **Deploy → New deployment**. Click the gear icon and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).
5. Open the website editor (`/admin/cms`) → **Colours, fonts & contact** → paste the URL into **Google Sheet link** → **Publish**.
6. Test it: make a booking on the live site. A new row appears in the sheet within a few seconds.

## Using it day to day

- Sort or filter by **Event date** to see what's coming up.
- Change **Status** as each enquiry moves along. The cell changes colour.
- Use the **Laya's notes** column for quotes, advance amounts and reminders.
- The Google Sheets phone app works for all of this on the go.

## If a booking doesn't appear

- Check the URL in the dashboard ends in `/exec`.
- If you changed the script, use **Deploy → Manage deployments → Edit → Version: New version → Deploy**. The URL stays the same.
- Bookings are still saved in Laya Studio and emailed, so nothing is lost.
