document.addEventListener("DOMContentLoaded", loadDoctors);

async function loadDoctors() {
  const doctors = await getDoctors();

  const tbody = document.querySelector("#doctorTable tbody");

  tbody.innerHTML = "";

  doctors.forEach((d) => {
    tbody.innerHTML += `

<tr>

<td>

<div style="display:flex;align-items:center;gap:12px;">

<img src="assets/avatar.png"

style="width:45px;height:45px;border-radius:50%;">

<div>

<strong>

Dr ${d.full_name}

</strong>

<br>

<small>

${d.email}

</small>

</div>

</div>

</td>

<td>

${d.specialization}

</td>

<td>

${d.experience} Years

</td>

<td>

<span class="badge active">

${
  d.available
    ? '<span class="badge active">Available</span>'
    : '<span class="badge danger">On Leave</span>'
}

</span>

</td>

<td>

<span class="badge active">

ACTIVE

</span>

</td>

<td>

<i class="fa-solid fa-pen action-btn"

onclick="editDoctor(${d.id})">

</i>

<i class="fa-solid fa-trash action-btn"

onclick="deleteDoctorUI(${d.id})">

</i>

</td>

</tr>

`;
  });

  new DataTable("#doctorTable");
}
async function deleteDoctorUI(id) {
  const result = await Swal.fire({
    title: "Delete Doctor?",

    text: "This cannot be undone.",

    icon: "warning",

    showCancelButton: true,
  });

  if (!result.isConfirmed) return;

  await deleteDoctor(id);

  Swal.fire({
    icon: "success",

    title: "Deleted",
  });

  loadDoctors();
}
