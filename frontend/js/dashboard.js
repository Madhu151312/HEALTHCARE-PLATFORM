// =======================================
// MediCare Dashboard
// =======================================

protectPage();

document.addEventListener("DOMContentLoaded", () => {
  loadUser();

  loadDashboard();

  document.getElementById("logoutBtn").addEventListener("click", logout);
});

// =======================================
// Logged In User
// =======================================

function loadUser() {
  const user = getUser();

  if (!user) return;

  document.getElementById("username").innerText = user.full_name || user.email;

  document.getElementById("role").innerText = user.role;
}

// =======================================
// Dashboard
// =======================================

async function loadDashboard() {
  console.log("loadDashboard started");

  showLoader();

  try {
    console.log("Loading patients...");
    await loadPatients();

    console.log("Loading doctors...");
    await loadDoctors();

    console.log("Loading appointments...");
    await loadAppointments();

    console.log("Loading bills...");
    await loadBills();

    console.log("Loading notifications...");
    await loadNotifications();

    console.log("Dashboard loaded");
  } catch (e) {
    console.error("Dashboard Error:", e);
  }

  hideLoader();
}

// =======================================
// Patients
// =======================================

async function loadPatients() {
  console.log("Calling patient API");

  const data = await getPatients();

  console.log(data);

  document.getElementById("patientCount").innerText = data.length;
}

// =======================================
// Doctors
// =======================================

async function loadDoctors() {
  const data = await getDoctors();

  document.getElementById("doctorCount").innerText = data.length;
}

// =======================================
// Appointments
// =======================================

async function loadAppointments() {
  const data = await getAppointments();

  document.getElementById("appointmentCount").innerText = data.length;

  let html = "";

  data.slice(0, 5).forEach((item) => {
    html += `

        <tr>

            <td>${item.id}</td>

            <td>${item.doctor_id}</td>

            <td>

                <span class="badge ${statusClass(item.status)}">

                    ${item.status}

                </span>

            </td>

        </tr>

        `;
  });

  if (data.length === 0) {
    html = "<tr><td colspan='3'>No appointments found</td></tr>";
  }

  document.getElementById("appointmentTable").innerHTML = html;
}

// =======================================
// Bills
// =======================================

async function loadBills() {
  const data = await getBills();

  document.getElementById("billCount").innerText = data.length;
}

// =======================================
// Notifications
// =======================================

async function loadNotifications() {
  const data = await getNotifications();

  let html = "";

  data.slice(0, 5).forEach((n) => {
    html += `

        <div class="notification">

            <h4>${n.title}</h4>

            <p>${n.message}</p>

            <small>

                ${n.created_at}

            </small>

        </div>

        `;
  });

  if (data.length === 0) {
    html = "<p>No notifications available</p>";
  }

  document.getElementById("notificationList").innerHTML = html;
}

// =======================================
// Badge Color
// =======================================

function statusClass(status) {
  switch (status) {
    case "BOOKED":
      return "primary";

    case "COMPLETED":
      return "success";

    case "CANCELLED":
      return "danger";

    case "PENDING":
      return "warning";

    case "PAID":
      return "success";

    default:
      return "secondary";
  }
}
