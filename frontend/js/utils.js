function showToast(message, success = true) {
  alert(message);
}

function logout() {
  localStorage.clear();
  window.location = "login.html";
}
function exportExcel(table) {
  const wb = XLSX.utils.table_to_book(document.getElementById(table));

  XLSX.writeFile(wb, "patients.xlsx");
}
function exportPDF(table) {
  const doc = new jspdf.jsPDF();

  doc.autoTable({
    html: "#" + table,
  });

  doc.save("patients.pdf");
}
function showLoader() {
  const loader = document.getElementById("loader");

  if (loader) {
    loader.style.display = "flex";
  }
}

function hideLoader() {
  const loader = document.getElementById("loader");

  if (loader) {
    loader.style.display = "none";
  }
}
function formatDate(date) {
  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
