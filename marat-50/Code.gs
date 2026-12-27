const SHEET_ID = 'PASTE_SPREADSHEET_ID_HERE';
function doPost(e) {
  const p = e.parameter || {};
  const id = String(p.requestId || '');
  let ok = false;
  try {
    const name = String(p.name || '').trim();
    const wish = String(p.wish || '').trim();
    const choices = {yes:['Иә',1],two:['Жұбайыммен',2],no:['Жоқ',0]};
    if (!/^[a-f0-9-]{36}$/.test(id) || !name || name.length > 100 || wish.length > 1000 || !Object.prototype.hasOwnProperty.call(choices,p.attendance)) throw Error('Invalid input');
    const lock = LockService.getScriptLock(); lock.waitLock(10000);
    try {
      const book = SpreadsheetApp.openById(SHEET_ID);
      const sheet = book.getSheetByName('RSVP') || book.insertSheet('RSVP');
      if (!sheet.getLastRow()) sheet.appendRow(['Дата','Имя','Ответ','Гостей','Пожелание','ID']);
      const safe = s => /^[=+\-@]/.test(s) ? "'"+s : s;
      if (!sheet.getRange('F:F').createTextFinder(id).matchEntireCell(true).findNext()) sheet.appendRow([new Date(),safe(name),choices[p.attendance][0],choices[p.attendance][1],safe(wish),id]);
      SpreadsheetApp.flush(); ok=true;
    } finally {lock.releaseLock();}
  } catch(err) {console.error(err);}
  const message=JSON.stringify({requestId:/^[a-f0-9-]{36}$/.test(id)?id:'',ok:ok});
  return HtmlService.createHtmlOutput('<script>window.top.postMessage('+message+',"*");</script>').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
