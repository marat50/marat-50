const SHEET_ID = '1gMgun4RKngWGUkVtUnphY5F_84WLrRwWEShz0kF1bP4';

function doPost(e) {
  const params = (e && e.parameter) ? e.parameter : {};
  const requestId = String(params.requestId || '');
  let success = false;

  try {
    const name = String(params.name || '').trim();
    const wish = String(params.wish || '').trim();
    const attendanceOptions = {
      yes: { label: 'Иә, келемін', guests: 1 },
      two: { label: 'Жұбайыммен келемін', guests: 2 },
      no: { label: 'Келе алмаймын', guests: 0 }
    };

    if (!/^[\w-]{10,80}$/.test(requestId)) throw new Error('Invalid request ID');
    if (!name || name.length > 100) throw new Error('Invalid guest name');
    if (wish.length > 1000) throw new Error('Wish is too long');
    if (!Object.prototype.hasOwnProperty.call(attendanceOptions, params.attendance)) {
      throw new Error('Invalid attendance choice');
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
      const sheet = spreadsheet.getSheetByName('RSVP') || spreadsheet.insertSheet('RSVP');
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(['Жіберілген уақыты', 'Аты-жөні', 'Қатысуы', 'Қонақ саны', 'ID']);
        sheet.setFrozenRows(1);
      }

      const duplicate = sheet.getRange(1, 5, Math.max(sheet.getLastRow(), 1), 1)
        .createTextFinder(requestId).matchEntireCell(true).findNext();
      if (!duplicate) {
        const safeName = /^[=+\-@]/.test(name) ? `'${name}` : name;
        const attendance = attendanceOptions[params.attendance];
        sheet.appendRow([new Date(), safeName, attendance.label, attendance.guests, requestId]);
      }
      SpreadsheetApp.flush();
      success = true;
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    console.error(error);
  }

  const safeId = /^[\w-]{10,80}$/.test(requestId) ? requestId : '';
  const response = JSON.stringify({ requestId: safeId, ok: success });
  return HtmlService.createHtmlOutput(
    `<script>window.top.postMessage(${response}, '*');</script>`
  ).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
