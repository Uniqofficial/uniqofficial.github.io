// Google Sheet mein orders save karne ke liye (optional).
// Sheet kholo > Extensions > Apps Script > ye sab paste karo > Deploy > New deployment
// > Type: Web app > Execute as: Me > Who has access: Anyone > Deploy.
// Jo "Web app URL" mile, use settings.js mein orderSheetUrl mein daalo.
function doPost(e) {
  var o = JSON.parse(e.postData.contents);
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) sh.appendRow(['Time', 'Order', 'Name', 'Phone', 'Address', 'Pincode', 'Items', 'Total', 'Payment', 'UPI ref', 'Status']);
  sh.appendRow([new Date(), o.id, o.name, "'" + o.phone, o.address, "'" + o.pincode, o.items, o.total, o.payment, o.ref, 'New']);
  return ContentService.createTextOutput('ok');
}
