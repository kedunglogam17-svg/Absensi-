function doGet(e) {
  const action = e.parameter.action;
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (action === 'getAll') {
    return jsonResponse({
      pekerja: sheetToJson(ss.getSheetByName('Pekerja')),
      absensi: sheetToJson(ss.getSheetByName('Absensi')),
      borongan: sheetToJson(ss.getSheetByName('Borongan')),
      kasbon: sheetToJson(ss.getSheetByName('Kasbon'))
    });
  }
  return jsonResponse({ error: 'Action tidak valid' });
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(data.sheet);
    if (!sheet) return jsonResponse({ error: 'Sheet tidak ditemukan' });

    if (data.action === 'syncAll') {
      const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
      if (sheet.getLastRow() > 1) {
        sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).clearContent();
      }
      if (data.rows && data.rows.length > 0) {
        sheet.getRange(2, 1, data.rows.length, headers.length).setValues(data.rows);
      }
      return jsonResponse({ status: 'ok', message: 'Berhasil disinkronkan' });
    }
    if (data.action === 'append') {
      sheet.appendRow(data.row);
      return jsonResponse({ status: 'ok', message: 'Data ditambahkan' });
    }
    return jsonResponse({ error: 'Action POST tidak valid' });
  } catch (err) {
    return jsonResponse({ error: err.toString() });
  }
}

function sheetToJson(sheet) {
  if (!sheet || sheet.getLastRow() <= 1) return [];
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  return data.slice(1).map(row => {
    let obj = {};
    headers.forEach((h, i) => obj[h] = row[i]);
    return obj;
  });
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
