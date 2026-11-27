const UNITS = [
 "Sound/Audio Unit",
 "Electrical and Power Unit",
 "Photography/Videography and Visual Unit",
 "Graphic Design and Publicity Unit",
 "Social Media and Live Streaming Unit",
 "ICT and Projection Unit"
];
const primary = document.getElementById("primaryUnit");
const secondary = document.getElementById("secondaryUnit");
UNITS.forEach(unit => {
  primary.add(new Option(unit, unit));
  secondary.add(new Option(unit, unit));
});
primary.addEventListener("change", () => {
  [...secondary.options].forEach(o => {
    if (o.value && o.value !== "None") o.disabled = o.value === primary.value;
  });
  if (secondary.value === primary.value) secondary.value = "";
});
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzB32MSSu04QgGiqi-0ZzPfs_QRxMSycBMIt2-U7R86BBN4p1QCRTw4nQ0WU_vq5ItLnA/exec";
const form = document.getElementById("applicationForm");
const btn = document.getElementById("submitBtn");
const status = document.getElementById("status");
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  if (SCRIPT_URL.startsWith("PASTE_")) {
    status.textContent = "Form preview is ready. Connect the Google Sheets script URL to receive applications.";
    return;
  }
  const data = Object.fromEntries(new FormData(form).entries());
  data.declaration = document.getElementById("declaration").checked ? "Agreed" : "Not agreed";
  data.submittedAt = new Date().toISOString();
  btn.disabled = true; btn.textContent = "Submitting...";
  status.textContent = "";
  try {
    await fetch(SCRIPT_URL, {method:"POST", mode:"no-cors", headers:{"Content-Type":"text/plain;charset=utf-8"}, body:JSON.stringify(data)});
    form.reset();
    status.textContent = "Thank you! Your application has been submitted.";
  } catch (err) {
    status.textContent = "Submission could not be sent. Please try again.";
  } finally {
    btn.disabled = false; btn.textContent = "Submit Application";
  }
});
