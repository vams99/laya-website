/**
 * Laya's bookings tracker — Google Apps Script (free).
 * Every booking from the website's booking page is added as a new row.
 *
 * Setup (once): see setup/GOOGLE-SHEET.md
 *   1. Paste this whole file into Extensions → Apps Script of a new Google Sheet.
 *   2. Run "setup" once and allow access.
 *   3. Deploy → New deployment → Web app → Execute as: Me, Access: Anyone → Deploy.
 *   4. Copy the Web app URL into the website dashboard: Colours, fonts & contact → Google Sheet link.
 */

const SHEET_NAME = 'Bookings';
const HEADERS = ['Received', 'Status', 'Reference', 'Name', 'WhatsApp', 'Email', 'Booking', 'Functions',
  'Event date', 'Time', 'Venue', 'People', 'Vibe', 'Trial', 'Notes', 'Inspiration', 'Heard from', 'Laya\'s notes'];
const STATUSES = ['New', 'Contacted', 'Confirmed', 'Advance paid', 'Done', 'Not available', 'Cancelled'];

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
    .setFontWeight('bold').setBackground('#f3e9ec').setFontColor('#7a4a5b');
  sh.setFrozenRows(1);
  sh.setColumnWidths(1, HEADERS.length, 140);
  sh.setColumnWidth(15, 260);
  sh.setColumnWidth(18, 260);

  // Status dropdown with colours
  const status = sh.getRange('B2:B1000');
  status.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
  const rule = (text, bg) => SpreadsheetApp.newConditionalFormatRule()
    .whenTextEqualTo(text).setBackground(bg).setRanges([status]).build();
  sh.setConditionalFormatRules([
    rule('New', '#fde8c8'), rule('Contacted', '#e3ecf7'), rule('Confirmed', '#dcebdc'),
    rule('Advance paid', '#c9e3c9'), rule('Done', '#eeeeee'), rule('Not available', '#f6dcdc'), rule('Cancelled', '#f6dcdc')
  ]);
}

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p['bot-field']) return ContentService.createTextOutput('ignored');   // spam trap
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || (setup(), ss.getSheetByName(SHEET_NAME));
    const clean = v => String(v || '').replace(/^[=+\-@]/, "'$&").slice(0, 2000);   // stops formula injection
    sh.appendRow([new Date(), 'New', clean(p.ref), clean(p.name), clean(p.phone), clean(p.email), clean(p.service),
      clean(p.events), clean(p.date), clean(p.time), clean(p.venue), clean(p.people), clean(p.vibe), clean(p.trial),
      clean(p.notes), clean(p.inspiration), clean(p.heard), '']);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}
