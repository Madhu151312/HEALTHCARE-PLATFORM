document.addEventListener("DOMContentLoaded", loadDashboard);

async function loadDashboard() {
  try {
    const patients = await getPatients();

    const doctors = await getDoctors();

    const appointments = await getAppointments();

    const bills = await getBills();

    const notifications = await getNotifications();

    document.getElementById("patientCount").innerHTML = patients.length;

    document.getElementById("doctorCount").innerHTML = doctors.length;

    document.getElementById("appointmentCount").innerHTML = appointments.length;

    let revenue = 0;

    bills.forEach((b) => {
      revenue += Number(b.amount);
    });

    document.getElementById("revenueCount").innerHTML = "₹" + revenue;

    drawAppointmentChart(appointments);

    drawRevenueChart(bills);
  } catch (err) {
    console.error(err);
  }
}
function drawAppointmentChart(data) {
  const booked = data.filter((a) => a.status === "BOOKED").length;

  const completed = data.filter((a) => a.status === "COMPLETED").length;

  const cancelled = data.filter((a) => a.status === "CANCELLED").length;

  new Chart(
    document.getElementById("appointmentChart"),

    {
      type: "doughnut",

      data: {
        labels: ["Booked", "Completed", "Cancelled"],

        datasets: [
          {
            data: [booked, completed, cancelled],
          },
        ],
      },
    },
  );
}

function drawRevenueChart(bills) {
  new Chart(
    document.getElementById("revenueChart"),

    {
      type: "bar",

      data: {
        labels: bills.map((_, i) => "Bill " + (i + 1)),

        datasets: [
          {
            label: "Revenue",

            data: bills.map((b) => b.amount),
          },
        ],
      },
    },
  );
}
const activity = document.getElementById("activityTable");

activity.innerHTML = "";

appointments.slice(0, 5).forEach((a) => {
  activity.innerHTML += `

<tr>

<td>${new Date(a.created_at).toLocaleDateString()}</td>

<td>

Appointment ${a.status}

</td>

</tr>

`;
});
