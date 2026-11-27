const SHEET_NAME = "Applications";

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

  const headers = [
    "Timestamp", "Full Name", "Matric Number", "Department", "Level",
    "Phone", "Email", "Primary Unit", "Secondary Unit",
    "Previous Experience", "Skill Level", "Equipment / Tools",
    "Motivation", "Contribution", "Availability", "Declaration"
  ];

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
  }

  sheet.appendRow([
    new Date(),
    data.fullName || "",
    data.matric || "",
    data.department || "",
    data.level || "",
    data.phone || "",
    data.email || "",
    data.primaryUnit || "",
    data.secondaryUnit || "",
    data.experience || "",
    data.skillLevel || "",
    data.tools || "",
    data.motivation || "",
    data.contribution || "",
    data.availability || "",
    data.declaration || ""
  ]);

  return ContentService.createTextOutput(JSON.stringify({success:true}))
    .setMimeType(ContentService.MimeType.JSON);
}
