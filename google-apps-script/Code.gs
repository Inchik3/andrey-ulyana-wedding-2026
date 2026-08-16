const SPREADSHEET_ID = "1WruMFVvj9i5_iuAU0it3ZMJB6Cn6OMQGNO4npP9djZw";
const SHEET_NAME = "Ответы";

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const payload = JSON.parse(e.postData.contents || "{}");
    const sheet = getOrCreateSheet_();
    ensureHeaders_(sheet);

    sheet.appendRow([
      new Date(),
      payload.fullName || "",
      payload.attendance || "",
      payload.attendanceValue || "",
      payload.drinksText || "",
      payload.comment || "",
      payload.submittedAt || "",
      payload.userAgent || ""
    ]);

    return json_({
      ok: true
    });
  } catch (error) {
    return json_({
      ok: false,
      error: String(error)
    });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json_({
    ok: true,
    message: "Wedding RSVP endpoint is running."
  });
}

function getOrCreateSheet_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  return spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() > 0) {
    return;
  }

  sheet.appendRow([
    "Дата получения",
    "Имя и фамилия",
    "Присутствие",
    "Код присутствия",
    "Напитки",
    "Комментарий",
    "Дата отправки с сайта",
    "Устройство"
  ]);
}

function json_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
