/**
 * 2 D.A.P.S. site sign-ups -> Google Sheet.
 * Paste into Extensions > Apps Script of the sign-up Sheet, then Deploy > New deployment > Web app
 * (Execute as: Me, Who has access: Anyone). Put the web app URL in LINKS.signups in index.html.
 * Optional: set NOTIFY to an email address to get an email for each new sign-up.
 */
const NOTIFY = '';
const HEADERS = ['Received', 'Name', 'Email', 'Phone', 'Interested in', 'Goals', 'Updates OK', 'Source', 'Status', 'Notes'];

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.company) return out({ ok: true });            // spam trap
  const email = String(p.email || '').trim().toLowerCase();
  if (!email || email.indexOf('@') < 1) return out({ ok: false, error: 'email' });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = sheet();
    const clip = v => String(v || '').trim().slice(0, 500).replace(/^[=+\-@]/, "'$&"); // no formula injection
    sh.appendRow([new Date(), clip(p.name), clip(email), clip(p.phone), clip(p.interest), clip(p.goals),
                  clip(p.updates), clip(p.source), 'New', '']);
  } finally { lock.releaseLock(); }
  if (NOTIFY) MailApp.sendEmail(NOTIFY, 'New 2 D.A.P.S. sign-up: ' + (p.name || email),
    ['Name: ' + p.name, 'Email: ' + email, 'Phone: ' + (p.phone || ''), 'Interested in: ' + (p.interest || ''),
     'Goals: ' + (p.goals || ''), 'Updates OK: ' + (p.updates || '')].join('\n'));
  return out({ ok: true });
}

function doGet() { return out({ ok: true, service: '2daps-signups' }); }

function sheet() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName('Sign-ups') || ss.insertSheet('Sign-ups');
  if (sh.getLastRow() === 0) { sh.appendRow(HEADERS); sh.setFrozenRows(1); sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold'); }
  return sh;
}

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
