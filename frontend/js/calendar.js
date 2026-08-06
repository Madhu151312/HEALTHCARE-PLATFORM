// ======================================
// MediCare Appointment Calendar
// ======================================

protectPage();

let calendar;

// ======================================
// Init
// ======================================

document.addEventListener("DOMContentLoaded", async () => {
  document.querySelector("#logoutBtn")?.addEventListener("click", logout);

  await loadCalendar();
});

// ======================================
// Load Calendar
// ======================================

async function loadCalendar() {
  try {
    const appointments = await getAppointments();

    const events = appointments.map((a) => ({
      id: a.id,

      title: `Patient ${a.patient_id}`,

      start: a.appointment_date,

      color: statusColor(a.status),

      extendedProps: {
        doctor: a.doctor_id,

        patient: a.patient_id,

        status: a.status,

        remarks: a.remarks,
      },
    }));

    calendar = new FullCalendar.Calendar(
      document.getElementById("calendar"),

      {
        initialView: "dayGridMonth",

        height: "85vh",

        selectable: true,

        editable: true,

        nowIndicator: true,

        headerToolbar: {
          left: "prev,next today",

          center: "title",

          right: "dayGridMonth,timeGridWeek,timeGridDay",
        },

        events,

        // =====================
        // Create
        // =====================

        dateClick(info) {
          createAppointmentFromCalendar(info.dateStr);
        },

        // =====================
        // Update Date
        // =====================

        async eventDrop(info) {
          try {
            await updateAppointment(
              info.event.id,

              {
                appointment_date: info.event.start.toISOString(),
              },
            );

            showToast("Appointment Updated");
          } catch {
            info.revert();

            showToast(
              "Update Failed",

              "error",
            );
          }
        },

        // =====================
        // View Details
        // =====================

        eventClick(info) {
          const e = info.event;

          alert(
            `Appointment ID : ${e.id}

Patient : ${e.extendedProps.patient}

Doctor : ${e.extendedProps.doctor}

Status : ${e.extendedProps.status}

Remarks : ${e.extendedProps.remarks || "-"}`,
          );
        },
      },
    );

    calendar.render();
  } catch (err) {
    console.error(err);

    showToast(
      "Calendar Load Failed",

      "error",
    );
  }
}

// ======================================
// Status Color
// ======================================

function statusColor(status) {
  switch (status) {
    case "BOOKED":
      return "#2563eb";

    case "COMPLETED":
      return "#16a34a";

    case "CANCELLED":
      return "#dc2626";

    default:
      return "#64748b";
  }
}

// ======================================
// Quick Create
// ======================================

// =========================
// Open Modal
// =========================

async function createAppointmentFromCalendar(date) {
  document.getElementById("appointmentModal").style.display = "flex";

  document.getElementById("appointmentDate").value = date + "T09:00";

  await loadPatientsDropdown();

  await loadDoctorsDropdown();
}

// =========================
// Close
// =========================

function closeAppointmentModal() {
  document.getElementById("appointmentModal").style.display = "none";
}

// =========================
// Load Patients
// =========================

async function loadPatientsDropdown() {
  const patients = await getPatients();

  const select = document.getElementById("patientSelect");

  select.innerHTML = "<option>Select Patient</option>";

  patients.forEach((p) => {
    select.innerHTML += `

<option value="${p.id}">

Patient #${p.id}

</option>

`;
  });
}

// =========================
// Load Doctors
// =========================

async function loadDoctorsDropdown() {
  const doctors = await getDoctors();

  const select = document.getElementById("doctorSelect");

  select.innerHTML = "<option>Select Doctor</option>";

  doctors.forEach((d) => {
    select.innerHTML += `

<option value="${d.id}">

Dr ${d.specialization}

</option>

`;
  });
}
document
  .getElementById("calendarAppointmentForm")
  .addEventListener("submit", saveCalendarAppointment);

async function saveCalendarAppointment(e) {
  e.preventDefault();

  await createAppointment({
    patient_id: Number(patientSelect.value),

    doctor_id: Number(doctorSelect.value),

    appointment_date: appointmentDate.value,

    status: appointmentStatus.value,

    remarks: appointmentRemarks.value,
  });

  closeAppointmentModal();

  calendar.destroy();

  loadCalendar();

  showToast("Appointment Booked");
}
