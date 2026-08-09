// ======================================
// Billing Module
// ======================================

protectPage();

let bills = [];

const currentUser = getUser();
const currentRole = String(currentUser?.role || "").toUpperCase();

const canManageBills = currentRole === "ADMIN" || currentRole === "DOCTOR";

// ======================================
// Init
// ======================================

document.addEventListener("DOMContentLoaded", () => {
  loadBillsTable();

  document.getElementById("logoutBtn")?.addEventListener("click", logout);

  const billForm = document.getElementById("billForm");

  if (canManageBills && billForm) {
    billForm.addEventListener("submit", saveBill);
  }

  // Hide Create Bill button for PATIENT
  const createBillBtn = document.getElementById("createBillBtn");

  if (createBillBtn && !canManageBills) {
    createBillBtn.style.display = "none";
  }
});

// ======================================
// Load Bills
// ======================================

async function loadBillsTable() {
  try {
    bills = await getBills();

    renderBills(bills);
  } catch (err) {
    console.error("Unable to load bills:", err);

    showToast(err?.message || "Unable to load bills", "error");
  }
}

// ======================================
// Render Bills
// ======================================

function renderBills(data) {
  const table = document.getElementById("billTable");

  if (!table) {
    console.error("billTable not found");

    return;
  }

  if (!data || data.length === 0) {
    table.innerHTML = `
      <tr>
        <td colspan="7">
          No Bills Found
        </td>
      </tr>
    `;

    return;
  }

  table.innerHTML = data
    .map((b) => {
      const actions = canManageBills
        ? `
        <button
          class="btn-primary"
          onclick="editBill(${b.id})">
          <i class="fa-solid fa-pen"></i>
        </button>

        <button
          class="btn-danger"
          onclick="removeBill(${b.id})">
          <i class="fa-solid fa-trash"></i>
        </button>
      `
        : `
        <span>View Only</span>
      `;

      return `
      <tr>

        <td>${b.id}</td>

        <td>${b.patient_id}</td>

        <td>${b.appointment_id}</td>

        <td>${currency(b.amount)}</td>

        <td>
          <span
            class="badge ${statusClass(b.payment_status)}">
            ${b.payment_status}
          </span>
        </td>

        <td>
          ${b.payment_method || "-"}
        </td>

        <td>
          ${actions}
        </td>

      </tr>
    `;
    })
    .join("");
}

// ======================================
// Modal
// ======================================

function openModal() {
  if (!canManageBills) {
    showToast("Only Admin or Doctor can create bills", "error");

    return;
  }

  const form = document.getElementById("billForm");

  if (form) {
    form.reset();
  }

  document.getElementById("billId").value = "";

  document.getElementById("modalTitle").innerText = "Create Bill";

  document.getElementById("billModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("billModal").style.display = "none";
}

// ======================================
// Save Bill
// ======================================

async function saveBill(e) {
  e.preventDefault();

  if (!canManageBills) {
    showToast("Only Admin or Doctor can manage bills", "error");

    return;
  }

  const id = document.getElementById("billId").value;

  const bill = {
    patient_id: Number(document.getElementById("patient_id").value),

    appointment_id: Number(document.getElementById("appointment_id").value),

    amount: Number(document.getElementById("amount").value),

    payment_status: document.getElementById("payment_status").value,

    payment_method: document.getElementById("payment_method").value,
  };

  try {
    if (id) {
      await updateBill(id, bill);

      showToast("Bill Updated");
    } else {
      await createBill(bill);

      showToast("Bill Created");
    }

    closeModal();

    await loadBillsTable();
  } catch (err) {
    console.error("Bill operation failed:", err);

    showToast(err?.message || "Operation Failed", "error");
  }
}

// ======================================
// Edit Bill
// ======================================

function editBill(id) {
  if (!canManageBills) {
    showToast("Only Admin or Doctor can edit bills", "error");

    return;
  }

  const bill = bills.find((x) => x.id == id);

  if (!bill) {
    showToast("Bill not found", "error");

    return;
  }

  document.getElementById("billId").value = bill.id;

  document.getElementById("patient_id").value = bill.patient_id;

  document.getElementById("appointment_id").value = bill.appointment_id;

  document.getElementById("amount").value = bill.amount;

  document.getElementById("payment_status").value = bill.payment_status;

  document.getElementById("payment_method").value = bill.payment_method;

  document.getElementById("modalTitle").innerText = "Update Bill";

  document.getElementById("billModal").style.display = "flex";
}

// ======================================
// Delete Bill
// ======================================

async function removeBill(id) {
  if (!canManageBills) {
    showToast("Only Admin or Doctor can delete bills", "error");

    return;
  }

  if (!confirm("Delete Bill?")) {
    return;
  }

  try {
    await deleteBill(id);

    showToast("Bill Deleted");

    await loadBillsTable();
  } catch (err) {
    console.error("Delete failed:", err);

    showToast(err?.message || "Delete Failed", "error");
  }
}

// ======================================
// Search
// ======================================

function filterBills() {
  const search = document.getElementById("search").value.toLowerCase();

  const filtered = bills.filter(
    (b) =>
      String(b.patient_id).includes(search) ||
      String(b.appointment_id).includes(search) ||
      String(b.payment_status).toLowerCase().includes(search) ||
      String(b.payment_method).toLowerCase().includes(search),
  );

  renderBills(filtered);
}
