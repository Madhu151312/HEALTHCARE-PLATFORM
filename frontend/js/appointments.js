// ======================================
// Appointments Module
// ======================================
let appointmentDataTable = null;
protectPage();

let appointments = [];

document.addEventListener("DOMContentLoaded", async () => {
  await loadPatientsDropdown();

  await loadDoctorsDropdown();

  await loadAppointmentsTable();

  document
    .getElementById("appointmentForm")
    .addEventListener("submit", saveAppointment);
});

// ======================================
// Load
// ======================================

async function loadAppointmentsTable() {
  showLoader();
  try {
    appointments = await getAppointments();

    renderAppointments(appointments);
    initializeAppointmentsTable();
    updateAppointmentCards();
    hideLoader();
  } catch (err) {
    console.error("Appointment API error:", err);

    showToast(err?.message || "Unable to load appointments", "error");
    hideLoader();
  }
}

function initializeAppointmentsTable() {
  const table = document.querySelector("#appointmentTableData");

  if (!table) {
    console.error("Appointment table not found");
    return;
  }

  if (typeof DataTable === "undefined") {
    console.error("DataTables library is not loaded");
    return;
  }

  new DataTable(table);
}

// ======================================
// Render
// ======================================

function renderAppointments(data) {
  const table = document.getElementById("appointmentTable");

  if (data.length === 0) {
    table.innerHTML = `

        <tr>

            <td colspan="6">

                No Appointments Found

            </td>

        </tr>

        `;

    return;
  }

  table.innerHTML = data
    .map(
      (a) => `

<tr>

<td>${a.id}</td>

<td>

<div class="user">

<b>${a.patient_name}</b>

</div>

</td>

<td>

<div>

<b>${a.doctor_name}</b>

<br>

<small>

${a.specialization}

</small>

</div>

</td>

<td>${formatDate(a.appointment_date)}</td>

<td>

<span class="badge ${statusClass(a.status)}">

${a.status}

</span>

</td>

<td>

<button

class="btn-primary"

onclick="editAppointment(${a.id})">

<i class="fa-solid fa-pen"></i>

</button>

<button

class="btn-danger"

onclick="removeAppointment(${a.id})">

<i class="fa-solid fa-trash"></i>

</button>

</td>

</tr>

`,
    )
    .join("");
  if (appointmentDataTable) {
    appointmentDataTable.destroy();
  }

  appointmentDataTable = new DataTable("#appointmentTableData");
}

// ======================================
// Modal
// ======================================

async function openModal() {
  document.getElementById("appointmentForm").reset();

  document.getElementById("appointmentId").value = "";
  document.getElementById("modalTitle").innerHTML = "Book Appointment";

  await loadPatientsDropdown();

  await loadDoctorsDropdown();

  document.getElementById("appointmentModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("appointmentModal").style.display = "none";
}

// ======================================
// Save
// ======================================

async function saveAppointment(e) {
  e.preventDefault();

  const id = document.getElementById("appointmentId").value;

  const user = getUser();
  const role = String(user?.role || "").toUpperCase();

  const appointment = {
    patient_id: Number(document.getElementById("patient_id").value),
    doctor_id: Number(document.getElementById("doctor_id").value),
    appointment_date: document.getElementById("appointment_date").value,
    status: document.getElementById("status").value,
    remarks: document.getElementById("remarks").value,
  };

  if (role === "PATIENT") {
    appointment.patient_id = user.id;
  }

  try {
    if (id) {
      await updateAppointment(id, appointment);
      showToast("Appointment Updated");
    } else {
      await createAppointment(appointment);
      showToast("Appointment Booked");
    }

    closeModal();
    loadAppointmentsTable();
  } catch (err) {
    console.error("Appointment operation failed:", err);

    showToast(err?.message || "Operation Failed", "error");
  }
}

// ======================================
// Edit
// ======================================

function editAppointment(id) {
  const a = appointments.find((x) => x.id == id);

  if (!a) return;

  document.getElementById("appointmentId").value = a.id;

  document.getElementById("patient_id").value = a.patient_id;

  document.getElementById("doctor_id").value = a.doctor_id;

  document.getElementById("appointment_date").value =
    a.appointment_date.substring(0, 16);

  document.getElementById("status").value = a.status;

  document.getElementById("remarks").value = a.remarks || "";

  document.getElementById("modalTitle").innerHTML = "Update Appointment";

  document.getElementById("appointmentModal").style.display = "flex";
}

// ======================================
// Delete
// ======================================

async function removeAppointment(id) {
  const result = await Swal.fire({
    title: "Delete Appointment?",

    text: "This action cannot be undone.",

    icon: "warning",

    showCancelButton: true,

    confirmButtonColor: "#dc2626",
  });

  if (!result.isConfirmed) {
    return;
  }

  try {
    await deleteAppointment(id);

    showToast("Appointment Deleted");

    loadAppointmentsTable();
  } catch (err) {
    console.error(err);

    showToast("Delete Failed", "error");
  }
}

// ======================================
// Search
// ======================================

function filterAppointments() {
  const search = document.getElementById("search").value.toLowerCase();

  const filtered = appointments.filter(
    (a) =>
      a.patient_name.toLowerCase().includes(search) ||
      a.doctor_name.toLowerCase().includes(search) ||
      a.specialization.toLowerCase().includes(search) ||
      a.status.toLowerCase().includes(search),
  );

  renderAppointments(filtered);
}

async function loadPatientsDropdown() {
  try {
    const patients = await getPatients();

    const select = document.getElementById("patient_id");

    select.innerHTML = '<option value="">Select Patient</option>';

    patients.forEach((p) => {
      select.innerHTML += `
                <option value="${p.id}">
                    ${p.full_name} (${p.phone})
                </option>
            `;
    });
  } catch (err) {
    console.error(err);
    showToast("Unable to load patients", "error");
  }
}

function statusClass(status) {
  switch (status) {
    case "BOOKED":
      return "primary";

    case "COMPLETED":
      return "success";

    case "CANCELLED":
      return "danger";

    default:
      return "secondary";
  }
}
function updateAppointmentCards() {
  document.getElementById("totalAppointments").innerHTML = appointments.length;

  document.getElementById("todayAppointments").innerHTML = appointments.filter(
    (a) => {
      return formatDate(a.appointment_date) == formatDate(new Date());
    },
  ).length;

  document.getElementById("completedAppointments").innerHTML =
    appointments.filter((a) => a.status === "COMPLETED").length;

  document.getElementById("cancelledAppointments").innerHTML =
    appointments.filter((a) => a.status === "CANCELLED").length;
}
async function loadPatientsDropdown() {
  const patients = await getPatients();

  const select = document.getElementById("patient_id");

  select.innerHTML = '<option value="">Select Patient</option>';

  patients.forEach((p) => {
    select.innerHTML += `

            <option value="${p.id}">

                ${p.full_name}

            </option>

        `;
  });
}
async function loadDoctorsDropdown() {
  try {
    const doctors = await getDoctors();

    const select = document.getElementById("doctor_id");

    select.innerHTML = '<option value="">Select Doctor</option>';

    doctors.forEach((d) => {
      select.innerHTML += `
                <option value="${d.id}">
                    Dr. ${d.full_name} - ${d.specialization}
                </option>
            `;
    });
  } catch (err) {
    console.error(err);
    showToast("Unable to load doctors", "error");
  }
}
