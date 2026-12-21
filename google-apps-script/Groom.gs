const GROOM_SPREADSHEET_ID = '1gVEeNlDlu2KJvrlCGS9k2x2DqUHy1HZZiAKJvjdj3sQ';
const GROOM_SHEET_NAME = 'RSVP_GROOM';

function doPost(event) {
  try {
    if (!event || !event.postData || typeof event.postData.contents !== 'string') {
      throw new Error('Missing postData: gọi doPost qua Web App bằng POST, không chạy thủ công trong editor');
    }
    const data = JSON.parse(event.postData.contents);
    const name = typeof data.name === 'string' ? data.name.trim() : '';
    const attendance = data.attendance;
    const guests = data.guests;
    if (!name || name.length > 100 || !['yes', 'no'].includes(attendance) ||
        !Number.isInteger(guests) || (attendance === 'yes' && (guests < 1 || guests > 10)) ||
        (attendance === 'no' && guests !== 0)) {
      throw new Error('Invalid RSVP');
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const spreadsheet = SpreadsheetApp.openById(GROOM_SPREADSHEET_ID);
      const sheet = spreadsheet.getSheetByName(GROOM_SHEET_NAME) || spreadsheet.insertSheet(GROOM_SHEET_NAME);
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(['Thời gian gửi', 'Họ và tên', 'Tham dự', 'Số lượng']);
        sheet.setFrozenRows(1);
      }
      sheet.getRange('D:D').setNumberFormat('0');
      const safeName = /^[=+\-@]/.test(name) ? "'" + name : name;
      sheet.appendRow([new Date(), safeName, attendance === 'yes' ? 'Có' : 'Không', guests]);
    } finally {
      lock.releaseLock();
    }
    console.log(JSON.stringify({ sheet: GROOM_SHEET_NAME, name: name, attendance: attendance, guests: guests }));
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    console.error('RSVP_GROOM_ERROR', error && error.stack ? error.stack : String(error));
    return ContentService.createTextOutput(JSON.stringify({ ok: false })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({
    ok: true,
    sheet: GROOM_SHEET_NAME,
    spreadsheetId: GROOM_SPREADSHEET_ID
  })).setMimeType(ContentService.MimeType.JSON);
}