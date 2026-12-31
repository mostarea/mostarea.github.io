/**
 * Portfolio contact form → Google Sheet + email to you.
 *
 * Setup (5 minutes):
 *  1. Create a new Google Sheet, e.g. "Portfolio · Demandes", and put its ID in SHEET_ID below.
 *  2. Go to script.google.com > New project. Delete the sample code and paste this whole file.
 *  3. Click Deploy > New deployment > type "Web app".
 *       Execute as: Me
 *       Who has access: Anyone
 *     Click Deploy, allow the permissions (it asks to send email as you and edit this sheet).
 *  4. Copy the Web app URL (ends with /exec) into src/config.ts → quoteEndpoint.
 *
 * After editing this script later: Deploy > Manage deployments > edit (pencil) > Version: New version > Deploy.
 * The URL stays the same.
 */

/** Where new requests are emailed. */
const NOTIFY_EMAIL = 'ma.asmamostare@gmail.com';

/** The Google Sheet that stores requests (the long ID in its URL). Leave empty if the script was created from the sheet itself. */
const SHEET_ID = '1hS3m0NSkAxlyDdlbyfx_UlriITV-gE_FbfbKT02ODd0';

function getSpreadsheet() {
  return SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
}

const HEADERS = ['Date', 'Objet', 'Nom', 'Email', 'WhatsApp / Tél.', 'Type de projet', 'Budget', 'Délai', 'Message', 'Langue', 'Statut'];

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);

    // Honeypot: bots fill the hidden "website" field, humans don't.
    if (d.website) return json({ ok: true });

    const v = {
      reason: clean(d.reason, 40),
      name: clean(d.name, 100),
      email: clean(d.email, 200),
      phone: clean(d.phone, 40),
      type: clean(d.type, 80),
      budget: clean(d.budget, 80),
      timeline: clean(d.timeline, 80),
      message: clean(d.message, 3000),
      lang: clean(d.lang, 5),
    };
    if (!v.name || !v.message || (!v.email && !v.phone)) return json({ ok: false, error: 'missing fields' });

    // Simple flood guard: at most 20 messages per hour.
    const cache = CacheService.getScriptCache();
    const count = Number(cache.get('count') || 0);
    if (count >= 20) return json({ ok: false, error: 'rate limited' });
    cache.put('count', String(count + 1), 3600);

    const sheet = getSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#FFDDE5');
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([new Date(), v.reason, v.name, v.email, v.phone, v.type, v.budget, v.timeline, v.message, v.lang, 'Nouveau'].map(safeCell));

    const rows = [
      ['Objet', v.reason], ['Nom', v.name], ['Email', v.email], ['WhatsApp / Tél.', v.phone],
      ['Type de projet', v.type], ['Budget', v.budget], ['Délai', v.timeline], ['Langue', v.lang],
    ].filter(r => r[1]);
    const html =
      '<div style="font-family:Arial,sans-serif;color:#3b3552">' +
      '<h2 style="color:#b173b6">🦝 Nouveau message depuis ton portfolio</h2>' +
      '<table cellpadding="6" style="border-collapse:collapse">' +
      rows.map(r => '<tr><td style="color:#625d7a"><b>' + r[0] + '</b></td><td>' + esc(r[1]) + '</td></tr>').join('') +
      '</table>' +
      '<p style="white-space:pre-wrap;background:#EEEDF8;padding:14px;border-radius:12px">' + esc(v.message) + '</p>' +
      '<p style="color:#625d7a;font-size:12px">Toutes les demandes sont dans ta Google Sheet : ' + getSpreadsheet().getUrl() + '</p>' +
      '</div>';

    const mail = {
      to: NOTIFY_EMAIL,
      subject: '🦝 Portfolio · ' + (v.reason || 'Message') + ' · ' + v.name + (v.type ? ' · ' + v.type : ''),
      htmlBody: html,
      name: 'Portfolio Asma',
    };
    if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)) mail.replyTo = v.email;
    MailApp.sendEmail(mail);

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

/** Lets you open the /exec URL in a browser to check the deployment works. */
function doGet() {
  return json({ ok: true, message: 'Portfolio form endpoint is running.' });
}

function clean(value, max) {
  return String(value == null ? '' : value).trim().slice(0, max);
}

/** Stops text like "=IMPORTXML(...)" from being run as a formula in the sheet. */
function safeCell(value) {
  return typeof value === 'string' && /^[=+\-@]/.test(value) ? "'" + value : value;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
