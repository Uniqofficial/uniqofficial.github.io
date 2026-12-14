// UNIQ ORDERS: website ke orders is Google Sheet mein aate hain, aur customer isi se track karta hai.
// Setup: Sheet kholo > Extensions > Apps Script > ye sab paste karo > Save >
// Deploy > New deployment > Type: Web app > Execute as: Me > Who has access: Anyone > Deploy.
// Jo "Web app URL" mile, wo website ki settings.js mein orderSheetUrl mein daalo.
//
// Roz ka kaam: "Status" column mein New / Confirmed / Packed / Shipped / Delivered / Cancelled chuno.
// "Note for customer" mein courier ka naam ya tracking link likh do. Customer ko website pe dikhega.

var HEAD = ['Time', 'Order', 'Name', 'Phone', 'Address', 'Pincode', 'Items', 'Total', 'Payment', 'UPI ref', 'Status', 'Note for customer'];

function sheet_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEAD);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEAD.length).setFontWeight('bold');
    var rule = SpreadsheetApp.newDataValidation()
      .requireValueInList(['New', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'], true).build();
    sh.getRange(2, 11, 2000, 1).setDataValidation(rule);
  }
  return sh;
}

function clean_(v, n) { return String(v == null ? '' : v).replace(/^[=+\-@]/, "'").slice(0, n || 300); }

function doPost(e) {
  var o = JSON.parse(e.postData.contents);
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = sheet_();
    sh.appendRow([new Date(), clean_(o.id, 20), clean_(o.name, 80), "'" + clean_(o.phone, 20), clean_(o.address),
      "'" + clean_(o.pincode, 10), clean_(o.items, 1000), Number(o.total) || 0, clean_(o.payment, 10), clean_(o.ref, 40), 'New', '']);
  } finally { lock.releaseLock(); }
  try {
    MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Uniq: naya order ' + o.id + ' (Rs ' + o.total + ', ' + o.payment + ')',
      'Order: ' + o.id + '\nItems: ' + o.items + '\nTotal: Rs ' + o.total + '\nPayment: ' + o.payment + (o.ref ? ' (ref ' + o.ref + ')' : '') +
      '\n\n' + o.name + '\n' + o.phone + '\n' + o.address + ' - ' + o.pincode);
  } catch (err) {}
  return ContentService.createTextOutput('ok');
}

function doGet(e) {
  var id = String(e.parameter.id || '').trim().toUpperCase();
  var ph = String(e.parameter.phone || '').replace(/\D/g, '').slice(-10);
  var out = { ok: false };
  if (id && ph.length === 10) {
    var rows = sheet_().getDataRange().getValues();
    for (var i = rows.length - 1; i >= 1; i--) {
      if (String(rows[i][1]).toUpperCase() === id && String(rows[i][3]).replace(/\D/g, '').slice(-10) === ph) {
        out = { ok: true, status: rows[i][10] || 'New', note: rows[i][11] || '', items: rows[i][6], total: rows[i][7], payment: rows[i][8] };
        break;
      }
    }
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
