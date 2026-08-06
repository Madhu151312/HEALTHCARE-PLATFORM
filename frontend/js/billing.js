// ======================================
// Billing Module
// ======================================
new DataTable("#patientTable");
protectPage();

let bills = [];

document.addEventListener("DOMContentLoaded", () => {
  loadBillsTable();

  document.getElementById("logoutBtn").addEventListener("click", logout);

  document.getElementById("billForm").addEventListener("submit", saveBill);
});

// ======================================
// Load Bills
// ======================================

async function loadBillsTable() {
  try {
    bills = await getBills();

    renderBills(bills);
  } catch (err) {
    console.error(err);

    showToast("Unable to load bills", "error");
  }
}

// ======================================
// Render Bills
// ======================================

function renderBills(data) {
  const table = document.getElementById("billTable");

  if (data.length === 0) {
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
    .map(
      (b) => `

<tr>

<td>${b.id}</td>

<td>${b.patient_id}</td>

<td>${b.appointment_id}</td>

<td>${currency(b.amount)}</td>

<td>

<span class="badge ${statusClass(b.payment_status)}">

${b.payment_status}

</span>

</td>

<td>${b.payment_method}</td>

<td>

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

</td>

</tr>

`,
    )
    .join("");
}

// ======================================
// Modal
// ======================================

function openModal() {
  document.getElementById("billForm").reset();

  document.getElementById("billId").value = "";

  document.getElementById("modalTitle").innerHTML = "Create Bill";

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

    loadBillsTable();
  } catch (err) {
    console.error(err);

    showToast("Operation Failed", "error");
  }
}

// ======================================
// Edit Bill
// ======================================

function editBill(id) {
  const b = bills.find((x) => x.id == id);

  if (!b) return;

  document.getElementById("billId").value = b.id;

  document.getElementById("patient_id").value = b.patient_id;

  document.getElementById("appointment_id").value = b.appointment_id;

  document.getElementById("amount").value = b.amount;

  document.getElementById("payment_status").value = b.payment_status;

  document.getElementById("payment_method").value = b.payment_method;

  document.getElementById("modalTitle").innerHTML = "Update Bill";

  document.getElementById("billModal").style.display = "flex";
}

// ======================================
// Delete Bill
// ======================================

async function removeBill(id) {
  if (!confirm("Delete Bill?")) return;

  try {
    await deleteBill(id);

    showToast("Bill Deleted");

    loadBillsTable();
  } catch (err) {
    console.error(err);

    showToast("Delete Failed", "error");
  }
}

// ======================================
// Search
// ======================================

function filterBills() {
  const search = document

    .getElementById("search")

    .value.toLowerCase();

  const filtered = bills.filter(
    (b) =>
      String(b.patient_id).includes(search) ||
      String(b.appointment_id).includes(search) ||
      String(b.payment_status)
        .toLowerCase()

        .includes(search) ||
      String(b.payment_method)
        .toLowerCase()

        .includes(search),
  );

  renderBills(filtered);
}
