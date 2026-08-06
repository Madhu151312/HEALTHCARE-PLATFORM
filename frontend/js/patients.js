document.addEventListener("DOMContentLoaded", loadPatients);

async function loadPatients() {
  const patients = await getPatients();

  const tbody = document.querySelector("#patientTable tbody");

  tbody.innerHTML = "";

  patients.forEach((p) => {
    tbody.innerHTML += `

<tr>

<td>

<strong>${p.full_name}</strong>

<br>

<small>${p.email}</small>

</td>

<td>${p.email}</td>

<td>${p.phone}</td>

<td>${p.blood_group}</td>

<td>${p.gender}</td>

<td>

<span class="badge active">

ACTIVE

</span>

</td>

<td>

<i class="fa-solid fa-pen action-btn"

onclick="editPatient(${p.id})">

</i>

<i class="fa-solid fa-trash action-btn"

onclick="deletePatientUI(${p.id})">

</i>

</td>

</tr>

`;
  });

  new DataTable("#patientTable");
}
async function deletePatientUI(id) {
  const result = await Swal.fire({
    title: "Delete Patient?",

    text: "This action cannot be undone.",

    icon: "warning",

    showCancelButton: true,

    confirmButtonColor: "#dc2626",
  });

  if (!result.isConfirmed) return;

  await deletePatient(id);

  Swal.fire({
    icon: "success",

    title: "Deleted",
  });

  loadPatients();
}
