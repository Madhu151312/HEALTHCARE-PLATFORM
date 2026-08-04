// const API = localStorage.getItem('medicareApi') || 'http://localhost:8080';
// const API = "";
// const API = "/";
const API = localStorage.getItem("medicareApi") || "";
const state = {
  token: localStorage.getItem("medicareToken"),
  user: JSON.parse(localStorage.getItem("medicareUser") || "null"),
  data: {},
};
const $ = (s) => document.querySelector(s);
const escape = (v = "") =>
  String(v).replace(
    /[&<>'"]/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[
        c
      ],
  );
function toast(message, error = false) {
  const box = document.createElement("div");
  box.className = `toast ${error ? "error" : ""}`;
  box.textContent = message;
  $("#toast").append(box);
  setTimeout(() => box.remove(), 3800);
}
async function api(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(state.token ? { Authorization: `Bearer ${state.token}` } : {}),
      ...options.headers,
    },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || "Request failed");
  return body;
}
function stamp(date) {
  return date
    ? new Date(date).toLocaleString([], {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "—";
}
function badge(status = "") {
  return `<span class="badge ${status.toLowerCase()}">${escape(status)}</span>`;
}

function landing() {
  $("#app").innerHTML =
    `<section class="landing"><header class="topbar"><div class="logo">Medi<span>Care</span></div><nav class="topnav"><a onclick="document.querySelector('.features').scrollIntoView({behavior:'smooth'})">Services</a><a onclick="showAuth('login')">Patient portal</a><a onclick="showAuth('login')">Doctor portal</a></nav><button class="btn" onclick="showAuth('login')">Sign in</button></header><section class="hero"><div><div class="eyebrow">Healthcare, made personal</div><h1>Care that fits <em>your life.</em></h1><p>One secure place for appointments, medical records, prescriptions, laboratory reports, and payments—built around you and your care team.</p><div class="hero-actions"><button class="btn" onclick="showAuth('register')">Create an account</button><button class="btn outline" onclick="showAuth('login')">Sign in to MediCare</button></div></div><div class="hero-art"><div class="cross">+</div><div class="floating float-one"><strong>Next appointment</strong>Dr. care team · Available online</div><div class="floating float-two"><strong>Always connected</strong>Your health, in one place</div></div></section><section class="features"><h2 class="section-title">Everything your care needs, together</h2><div class="feature-grid"><article class="feature"><div class="feature-icon">▣</div><h3>Appointments</h3><p>Find a doctor and book a visit in a few clicks.</p></article><article class="feature"><div class="feature-icon">⌁</div><h3>Health records</h3><p>Your records remain secure and accessible.</p></article><article class="feature"><div class="feature-icon">✚</div><h3>Prescriptions</h3><p>Clear medication instructions from your doctor.</p></article><article class="feature"><div class="feature-icon">◌</div><h3>Lab reports</h3><p>Review results as soon as they are ready.</p></article></div></section></section>`;
}

function showAuth(mode = "login") {
  $("#app").innerHTML =
    `<section class="auth-wrap"><div class="auth-card"><aside class="auth-panel"><div class="logo" style="color:#fff">Medi<span>Care</span></div><h2>Your care, connected.</h2><p>Access your health information, speak with your care team, and stay on top of every next step.</p></aside><section class="auth-form"><button class="btn ghost" onclick="landing()">← Back to home</button><div class="tabs"><span class="tab ${mode === "login" ? "active" : ""}" onclick="showAuth('login')">Sign in</span><span class="tab ${mode === "register" ? "active" : ""}" onclick="showAuth('register')">Create account</span></div>${mode === "login" ? loginForm() : registerForm()}</section></div></section>`;
}
function loginForm() {
  return `<h2>Welcome back</h2><p class="sub">Sign in to your MediCare account.</p><form onsubmit="login(event)"><div class="field"><label>EMAIL ADDRESS</label><input name="email" type="email" required placeholder="you@example.com"></div><div class="field"><label>PASSWORD</label><input name="password" type="password" required placeholder="Your password"></div><button class="btn">Sign in securely</button></form><p class="sub" style="margin-top:22px">New to MediCare? <span class="small-link" onclick="showAuth('register')">Create your account</span></p>`;
}
function registerForm() {
  return `<h2>Join MediCare</h2><p class="sub">Create your patient account. Doctor and administrator accounts are created securely by an administrator.</p><form onsubmit="register(event)"><div class="field"><label>FULL NAME</label><input name="name" required></div><div class="field"><label>EMAIL ADDRESS</label><input name="email" type="email" required></div><div class="field"><label>PASSWORD</label><input name="password" type="password" minlength="8" required></div><button class="btn">Create patient account</button></form><p class="sub" style="margin-top:18px">Already registered? <span class="small-link" onclick="showAuth('login')">Sign in</span></p>`;
}
async function login(e) {
  e.preventDefault();
  const f = new FormData(e.target);
  try {
    const result = await api("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(f)),
    });
    state.token = result.token;
    state.user = result.user;
    localStorage.setItem("medicareToken", state.token);
    localStorage.setItem("medicareUser", JSON.stringify(state.user));
    toast("Signed in successfully");
    dashboard();
  } catch (err) {
    toast(err.message, true);
  }
}
async function register(e) {
  e.preventDefault();
  const values = Object.fromEntries(new FormData(e.target));
  try {
    await api("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(values),
    });
    toast("Account created. Please sign in.");
    showAuth("login");
  } catch (err) {
    toast(err.message, true);
  }
}
function logout() {
  localStorage.removeItem("medicareToken");
  localStorage.removeItem("medicareUser");
  state.token = null;
  state.user = null;
  state.data = {};
  landing();
}

const nav = {
  PATIENT: [
    ["overview", "⌂", "Overview"],
    ["appointments", "▣", "Appointments"],
    ["records", "⌁", "Medical records"],
    ["prescriptions", "✚", "Prescriptions"],
    ["labs", "◌", "Lab reports"],
    ["billing", "◈", "Billing & payments"],
    ["notifications", "◉", "Notifications"],
  ],
  DOCTOR: [
    ["overview", "⌂", "Overview"],
    ["appointments", "▣", "Appointments"],
    ["catalog", "✚", "Medicines & lab tests"],
    ["prescriptions", "▤", "Prescriptions"],
    ["records", "⌁", "Patient EMR"],
    ["labs", "◌", "Laboratory reports"],
    ["notifications", "◉", "Notifications"],
  ],
  ADMIN: [
    ["overview", "⌂", "Dashboard"],
    ["users", "♙", "User management"],
    ["catalog", "✚", "Medicines & lab tests"],
    ["billing", "◈", "Billing & payments"],
    ["audit", "▤", "Audit logs"],
    ["notifications", "◉", "Notifications"],
  ],
};
async function dashboard(view = "overview") {
  try {
    await loadData();
  } catch (err) {
    toast(err.message, true);
    if (/expired|Invalid/.test(err.message)) return logout();
  }
  const items = nav[state.user.role];
  $("#app").innerHTML =
    `<section class="dashboard"><aside class="sidebar"><div class="logo">Medi<span>Care</span></div><div>${items.map(([id, icon, label]) => `<div class="nav-item ${id === view ? "active" : ""}" onclick="dashboard('${id}')"><span>${icon}</span>${label}</div>`).join("")}</div><div class="nav-bottom"><div class="nav-item" onclick="showApiSettings()">⚙ API settings</div><div class="nav-item" onclick="logout()">↪ Sign out</div></div></aside><main class="main-content"><header class="dash-header"><div><h1>${titleFor(view)}</h1><p>${subtitleFor(view)}</p></div><div class="user-chip"><div class="avatar">${escape(state.user.full_name[0])}</div><div><strong>${escape(state.user.full_name)}</strong><br><small>${state.user.role.toLowerCase()}</small></div></div></header><div id="page">${renderView(view)}</div></main></section>`;
  if (view === "audit") {
    try {
      const logs = await api("/api/admin/audit-logs");
      const el = $("#audits");
      if (el)
        el.innerHTML = table(
          logs.map(
            (a) =>
              `<tr><td>${stamp(a.at)}</td><td>${escape(a.actorRole)}</td><td>${escape(a.action)}</td><td>${escape(a.resource)}</td></tr>`,
          ),
          ["Time", "Role", "Action", "Resource"],
        );
    } catch (err) {
      toast(err.message, true);
    }
  }
}
async function loadData() {
  const r = state.user.role;
  if (r === "DOCTOR") {
    const [doctors, appointments, bills, notifications, patients] =
      await Promise.all([
        api("/api/doctor/doctors"),
        api("/api/appointment/appointments"),
        api("/api/billing/bills"),
        api("/api/notification/notifications"),
        api("/api/patient/patients"),
      ]);

    state.data = {
      doctors,
      appointments,
      bills,
      notifications,
      patients,
    };
  } else if (r === "PATIENT") {
    const [
      doctors,
      appointments,
      prescriptions,
      labs,
      invoices,
      notifications,
      records,
      catalog,
    ] = await Promise.all([
      api("/api/doctors"),
      api("/api/appointments"),
      api("/api/prescriptions"),
      api("/api/lab-reports"),
      api("/api/invoices"),
      api("/api/notifications"),
      api(`/api/patients/${state.user.id}/records`),
      api("/api/catalog"),
    ]);
    state.data = {
      doctors,
      appointments,
      prescriptions,
      labs,
      invoices,
      notifications,
      records,
      ...catalog,
    };
  } else {
    const [admin, notifications, patients, prescriptions, catalog] =
      await Promise.all([
        api("/api/admin/dashboard"),
        api("/api/notifications"),
        api("/api/patients"),
        api("/api/prescriptions"),
        api("/api/catalog"),
      ]);
    state.data = {
      admin,
      notifications,
      patients,
      prescriptions,
      ...catalog,
      invoices: admin.invoices,
    };
  }
}
function titleFor(v) {
  return (
    {
      overview: "Good to see you",
      appointments: "Appointments",
      records: "Electronic medical records",
      prescriptions: "Prescription management",
      catalog: "Medicines & laboratory tests",
      labs: "Laboratory reports",
      billing: "Billing & payments",
      notifications: "Notifications",
      audit: "Audit logs",
      users: "User management",
    }[v] || "MediCare"
  );
}
function subtitleFor(v) {
  return v === "overview"
    ? `Welcome, ${state.user.full_name}. Here is your care summary.`
    : "Securely managed in your MediCare portal.";
}
function table(rows, heads) {
  return rows.length
    ? `<table class="table"><thead><tr>${heads.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table>`
    : '<p class="empty">Nothing to show yet.</p>';
}
function renderView(view) {
  const role = state.user.role,
    d = state.data;
  if (view === "overview") return overview(role, d);
  if (view === "appointments") return appointments(role, d);
  if (view === "catalog") return catalog(d);
  if (view === "records") return records(role, d);
  if (view === "prescriptions") return prescriptions(role, d);
  if (view === "labs") return labs(role, d);
  if (view === "billing") return billing(role, d);
  if (view === "notifications") return notifications(d);
  if (view === "users")
    return `<section class="panel"><div class="panel-head"><h2>Doctor & administrator accounts</h2><button class="btn" onclick="userModal()">Create user</button></div><p class="empty">Only administrators can create doctor and administrator accounts. Patients use public registration.</p></section>`;
  if (view === "audit")
    return `<section class="panel"><div class="panel-head"><h2>System activity</h2></div><div id="audits"><p class="empty">Loading audit logs…</p></div></section>`;
}
function overview(role, d) {
  if (role === "ADMIN") {
    const x = d.admin;
    return `<div class="cards"><div class="stat"><span class="stat-icon">♙</span><div class="stat-label">REGISTERED USERS</div><div class="stat-value">${x.users}</div></div><div class="stat"><span class="stat-icon">✚</span><div class="stat-label">ACTIVE DOCTORS</div><div class="stat-value">${x.doctors}</div></div><div class="stat"><span class="stat-icon">▣</span><div class="stat-label">APPOINTMENTS</div><div class="stat-value">${x.appointments}</div></div><div class="stat"><span class="stat-icon">▤</span><div class="stat-label">AUDIT EVENTS</div><div class="stat-value">${x.auditEvents}</div></div></div><section class="panel"><div class="panel-head"><h2>Recent invoices</h2><button class="btn" onclick="invoiceModal()">Create invoice</button></div>${invoiceTable(x.invoices)}</section>`;
  }
  if (role === "DOCTOR")
    return `<div class="cards"><div class="stat"><div class="stat-label">MY APPOINTMENTS</div><div class="stat-value">${d.appointments.length}</div></div><div class="stat"><div class="stat-label">PRESCRIPTIONS ISSUED</div><div class="stat-value">${d.prescriptions.length}</div></div><div class="stat"><div class="stat-label">MEDICINES AVAILABLE</div><div class="stat-value">${d.medicines.length}</div></div><div class="stat"><div class="stat-label">LAB TESTS AVAILABLE</div><div class="stat-value">${d.labTests.length}</div></div></div><div class="grid-2"><section class="panel"><div class="panel-head"><h2>Today’s appointments</h2><button class="btn ghost" onclick="dashboard('appointments')">View all</button></div>${appointmentTable(d.appointments)}</section><section class="panel"><div class="panel-head"><h2>Quick actions</h2></div><button class="btn" onclick="prescriptionModal()">Create prescription</button><br><button class="btn outline" style="margin-top:10px" onclick="emrModal()">Add EMR entry</button></section></div>`;
  return `<div class="cards"><div class="stat"><div class="stat-label">UPCOMING VISITS</div><div class="stat-value">${d.appointments.filter((x) => x.status !== "COMPLETED").length}</div></div><div class="stat"><div class="stat-label">ACTIVE PRESCRIPTIONS</div><div class="stat-value">${d.prescriptions.length}</div></div><div class="stat"><div class="stat-label">LAB REPORTS</div><div class="stat-value">${d.labs.length}</div></div><div class="stat"><div class="stat-label">UNPAID BILLS</div><div class="stat-value">${d.invoices.filter((x) => x.status === "UNPAID").length}</div></div></div><div class="grid-2"><section class="panel"><div class="panel-head"><h2>Upcoming appointments</h2><button class="btn ghost" onclick="dashboard('appointments')">Book visit</button></div>${appointmentTable(d.appointments)}</section><section class="panel"><div class="panel-head"><h2>Recent notifications</h2></div>${noticeRows(d.notifications.slice(0, 3))}</section></div>`;
}
function appointmentTable(items) {
  return table(
    items.map(
      (x) =>
        `<tr><td>${escape(x.reason)}</td><td>${stamp(x.scheduledAt)}</td><td>${badge(x.status)}</td>${state.user.role === "DOCTOR" ? `<td><button class="btn ghost" onclick="appointmentStatus('${x.id}')">Update</button></td>` : ""}</tr>`,
    ),
    [
      "Reason",
      "Date & time",
      "Status",
      ...(state.user.role === "DOCTOR" ? ["Action"] : []),
    ],
  );
}
function appointments(role, d) {
  return `<section class="panel"><div class="panel-head"><h2>${role === "PATIENT" ? "Your visits" : "Scheduled visits"}</h2>${role === "PATIENT" ? '<button class="btn" onclick="appointmentModal()">Book appointment</button>' : ""}</div>${appointmentTable(d.appointments)}</section>`;
}
function catalog(d) {
  const canAdd = state.user.role === "DOCTOR" || state.user.role === "ADMIN";
  return `<div class="grid-2"><section class="panel"><div class="panel-head"><h2>Medicines</h2><div><span class="badge">${d.medicines.length} available</span>${canAdd ? ' <button class="btn" onclick="medicineModal()">Add medicine</button>' : ""}</div></div><div class="catalog-grid">${d.medicines.map((m) => `<div class="catalog-item"><strong>${escape(m.name)}</strong><span>${escape(m.strength)} · ${escape(m.form)}</span></div>`).join("")}</div></section><section class="panel"><div class="panel-head"><h2>Lab test names</h2><div><span class="badge">${d.labTests.length} tests</span>${canAdd ? ' <button class="btn" onclick="labTestModal()">Add lab test</button>' : ""}</div></div>${d.labTests.map((t) => `<div class="notice"><strong>${escape(t.name)}</strong><small>Specimen: ${escape(t.specimen)}</small></div>`).join("")}</section></div>`;
}
function records(role, d) {
  if (role === "DOCTOR")
    return `<section class="panel"><div class="panel-head"><h2>Patient electronic medical records</h2><button class="btn" onclick="emrModal()">Add EMR entry</button></div><p class="empty">Select a patient when adding an entry. EMRs are access-controlled and recorded in audit logs.</p></section>`;
  return `<section class="panel"><div class="panel-head"><h2>Your electronic medical records</h2></div>${table(
    d.records.map(
      (r) =>
        `<tr><td>${stamp(r.createdAt)}</td><td>${escape(r.diagnosis)}</td><td>${escape(r.notes)}</td><td>${escape(r.allergies.join(", ") || "None")}</td></tr>`,
    ),
    ["Date", "Diagnosis", "Clinical notes", "Allergies"],
  )}</section>`;
}
function prescriptions(role, d) {
  return `<section class="panel"><div class="panel-head"><h2>${role === "DOCTOR" ? "Prescriptions issued" : role === "ADMIN" ? "All prescriptions" : "Your prescriptions"}</h2>${role === "DOCTOR" ? '<button class="btn" onclick="prescriptionModal()">New prescription</button>' : ""}</div>${table(
    d.prescriptions.map(
      (p) =>
        `<tr><td>${stamp(p.createdAt)}</td><td>${p.medicines.map((m) => escape((d.medicines || []).find((x) => x.id === m.medicineId)?.name || m.medicineId)).join(", ")}</td><td>${escape(p.instructions || p.issue || "—")}</td><td>${p.nextReview ? new Date(p.nextReview).toLocaleDateString() : "—"}</td><td>${badge(p.status)}</td><td><button class="btn ghost" onclick="showPrescription('${p.id}')">View / print</button></td></tr>`,
    ),
    ["Issued", "Medicines", "Instructions", "Next review", "Status", ""],
  )}</section>`;
}
function labs(role, d) {
  return `<section class="panel"><div class="panel-head"><h2>${role === "DOCTOR" ? "Laboratory reports" : "Your laboratory reports"}</h2>${role === "DOCTOR" ? '<button class="btn" onclick="labModal()">Add lab report</button>' : ""}</div>${table(
    d.labs.map(
      (r) =>
        `<tr><td>${escape((d.labTests || []).find((x) => x.id === r.testId)?.name || r.testId)}</td><td>${escape(r.result)}</td><td>${badge(r.status)}</td><td>${stamp(r.reportedAt)}</td></tr>`,
    ),
    ["Test", "Result", "Status", "Reported"],
  )}</section>`;
}
function invoiceTable(items) {
  return table(
    items.map(
      (i) =>
        `<tr><td>${escape(i.description)}</td><td>${escape(i.amount)}</td><td>${badge(i.status)}</td>${state.user.role === "PATIENT" && i.status === "UNPAID" ? `<td><button class="btn" onclick="pay('${i.id}')">Pay now</button></td>` : ""}</tr>`,
    ),
    [
      "Description",
      "Amount",
      "Status",
      ...(state.user.role === "PATIENT" ? ["Payment"] : []),
    ],
  );
}
function billing(role, d) {
  return `<section class="panel"><div class="panel-head"><h2>${role === "ADMIN" ? "All patient invoices" : "Your invoices"}</h2>${role === "ADMIN" ? '<button class="btn" onclick="invoiceModal()">Create invoice</button>' : ""}</div>${invoiceTable(d.invoices)}</section>`;
}
function noticeRows(items) {
  return items.length
    ? items
        .map(
          (n) =>
            `<div class="notice"><strong>${escape(n.subject)}</strong><span>${escape(n.body)}</span><small>${stamp(n.createdAt)} · ${escape(n.channel)}</small></div>`,
        )
        .join("")
    : '<p class="empty">No notifications.</p>';
}
function notifications(d) {
  return `<section class="panel"><div class="panel-head"><h2>Email notifications</h2></div>${noticeRows(d.notifications)}</section>`;
}
function modal(title, body) {
  document.body.insertAdjacentHTML(
    "beforeend",
    `<div class="modal-backdrop" onclick="if(event.target===this)this.remove()"><div class="modal"><h2>${title}</h2>${body}</div></div>`,
  );
}
function closeModal() {
  $(".modal-backdrop")?.remove();
}
function selectPatients() {
  return state.data.patients
    .map(
      (p) =>
        `<option value="${p.id}">${escape(p.name)} — ${escape(p.email)}</option>`,
    )
    .join("");
}
function appointmentModal() {
  modal(
    "Book an appointment",
    `<form onsubmit="bookAppointment(event)"><div class="field"><label>DOCTOR</label><select name="doctorId" required>${state.data.doctors.map((d) => `<option value="${d.id}">Dr. ${escape(d.name)} · ${escape(d.specialty)}</option>`).join("")}</select></div><div class="field"><label>DATE & TIME</label><input name="scheduledAt" type="datetime-local" required></div><div class="field"><label>REASON FOR VISIT</label><textarea name="reason" required></textarea></div><div class="modal-actions"><button type="button" class="btn outline" onclick="closeModal()">Cancel</button><button class="btn">Book appointment</button></div></form>`,
  );
}
async function bookAppointment(e) {
  e.preventDefault();
  try {
    await api("/api/appointments", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
    });
    closeModal();
    toast("Appointment booked. Your doctor was notified.");
    dashboard("appointments");
  } catch (err) {
    toast(err.message, true);
  }
}
function medicineRow() {
  const d = state.data;
  return `<div class="form-row medicine-row"><div class="field"><label>MEDICINE</label><select name="medicineId">${d.medicines.map((m) => `<option value="${m.id}">${escape(m.name)} — ${m.strength}</option>`).join("")}</select></div><div class="field"><label>DOSAGE / FREQUENCY</label><input name="dosage" required placeholder="1 tablet twice daily"></div></div>`;
}
function prescriptionModal() {
  const d = state.data;
  modal(
    "Create a prescription",
    `<form onsubmit="createPrescription(event)"><div class="field"><label>PATIENT</label><select name="patientId" required>${selectPatients()}</select></div><div id="medicine-rows">${medicineRow()}</div><button type="button" class="btn outline" onclick="addMedicineRow()">+ Add another medicine</button><div class="field"><label>LAB TESTS NEEDED</label><select name="labTestIds" multiple size="${Math.min(4, d.labTests.length)}">${d.labTests.map((t) => `<option value="${t.id}">${escape(t.name)}</option>`).join("")}</select><small>Select one or more with Ctrl/Cmd + click.</small></div><div class="form-row"><div class="field"><label>NEXT REVIEW</label><input name="nextReview" type="date"></div><div class="field"><label>ISSUE / COMPLAINT</label><input name="issue" placeholder="e.g. Fever and cough"></div></div><div class="field"><label>DOCTOR INSTRUCTIONS</label><textarea name="instructions"></textarea></div><div class="modal-actions"><button type="button" class="btn outline" onclick="closeModal()">Cancel</button><button class="btn">Issue prescription</button></div></form>`,
  );
}
function addMedicineRow() {
  document
    .querySelector("#medicine-rows")
    .insertAdjacentHTML("beforeend", medicineRow());
}
async function createPrescription(e) {
  e.preventDefault();
  const f = new FormData(e.target),
    v = Object.fromEntries(f);
  const medicines = [...document.querySelectorAll(".medicine-row")].map(
    (row) => ({
      medicineId: row.querySelector('[name="medicineId"]').value,
      dosage: row.querySelector('[name="dosage"]').value,
    }),
  );
  const labTestIds = [
    ...e.target.querySelector('[name="labTestIds"]').selectedOptions,
  ].map((x) => x.value);
  try {
    const result = await api("/api/prescriptions", {
      method: "POST",
      body: JSON.stringify({
        patientId: v.patientId,
        medicines,
        instructions: v.instructions,
        labTestIds,
        nextReview: v.nextReview || null,
        issue: v.issue,
      }),
    });
    state.data.prescriptions.push(result);
    closeModal();
    toast("Prescription issued and patient notified.");
    showPrescription(result.id, result);
  } catch (err) {
    toast(err.message, true);
  }
}
function showPrescription(id, supplied) {
  const p = supplied || state.data.prescriptions.find((x) => x.id === id);
  if (!p) return toast("Prescription not found", true);
  const d = state.data;
  const medicines = p.medicines.map(
    (m) =>
      `${(d.medicines || []).find((x) => x.id === m.medicineId)?.name || m.medicineId} — ${m.dosage || ""}`,
  );
  const labs = (p.labTestIds || []).map(
    (id) => (d.labTests || []).find((t) => t.id === id)?.name || id,
  );
  modal(
    "Prescription preview",
    `<div id="prescription-paper" class="prescription-paper"><div class="rx-head"><div class="logo">Medi<span>Care</span></div><strong>MEDICAL PRESCRIPTION</strong></div><div class="rx-meta"><span>Issued: ${stamp(p.createdAt)}</span><span>Prescription: ${escape(p.id)}</span></div><hr><p><strong>Issue:</strong> ${escape(p.issue || "—")}</p><h3>Rx — Medicines</h3><ol>${medicines.map((m) => `<li>${escape(m)}</li>`).join("")}</ol><p><strong>Lab tests needed:</strong> ${escape(labs.join(", ") || "None")}</p><p><strong>Instructions:</strong> ${escape(p.instructions || "—")}</p><p><strong>Next review:</strong> ${p.nextReview ? new Date(p.nextReview).toLocaleDateString() : "As advised"}</p><div class="rx-sign">Digitally issued by MediCare<br><small>This document is electronically generated.</small></div></div><div class="modal-actions"><button class="btn outline" onclick="closeModal();dashboard('prescriptions')">Close</button><button class="btn" onclick="printPrescription('${p.id}')">Print prescription</button></div>`,
  );
}
function printPrescription(id) {
  const p = state.data.prescriptions.find((x) => x.id === id);
  if (!p) return;
  const paper = document.querySelector("#prescription-paper");
  const win = window.open("", "_blank", "width=850,height=900");
  win.document.write(
    `<html><head><title>MediCare Prescription</title><style>body{font:15px Arial;color:#18303b;padding:35px}.prescription-paper{max-width:720px;margin:auto;border:1px solid #d5e4e2;padding:35px}.rx-head{display:flex;justify-content:space-between;align-items:center;color:#087e8b}.logo{font:bold 28px Georgia}.logo span{color:#e1884b}.rx-meta{display:flex;justify-content:space-between;font-size:12px;color:#60757a;margin:20px 0}.rx-sign{text-align:right;margin-top:55px;border-top:1px solid #d5e4e2;padding-top:14px}@media print{body{padding:0}.prescription-paper{border:0}}</style></head><body>${paper.outerHTML}</body></html>`,
  );
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 250);
}
function emrModal() {
  modal(
    "Add electronic medical record",
    `<form onsubmit="createEmr(event)"><div class="field"><label>PATIENT</label><select name="patientId">${selectPatients()}</select></div><div class="field"><label>DIAGNOSIS</label><input name="diagnosis" required></div><div class="field"><label>CLINICAL NOTES</label><textarea name="notes" required></textarea></div><div class="field"><label>ALLERGIES (comma separated)</label><input name="allergies"></div><div class="modal-actions"><button type="button" class="btn outline" onclick="closeModal()">Cancel</button><button class="btn">Save record</button></div></form>`,
  );
}
async function createEmr(e) {
  e.preventDefault();
  const v = Object.fromEntries(new FormData(e.target));
  try {
    await api(`/api/patients/${v.patientId}/records`, {
      method: "POST",
      body: JSON.stringify({
        ...v,
        allergies: v.allergies
          ? v.allergies.split(",").map((x) => x.trim())
          : [],
      }),
    });
    closeModal();
    toast("EMR entry saved securely.");
    dashboard("records");
  } catch (err) {
    toast(err.message, true);
  }
}
function labModal() {
  modal(
    "Add laboratory report",
    `<form onsubmit="createLab(event)"><div class="field"><label>PATIENT</label><select name="patientId">${selectPatients()}</select></div><div class="field"><label>LAB TEST</label><select name="testId">${state.data.labTests.map((t) => `<option value="${t.id}">${escape(t.name)}</option>`).join("")}</select></div><div class="field"><label>RESULT</label><textarea name="result" required placeholder="Enter clinical result"></textarea></div><div class="modal-actions"><button type="button" class="btn outline" onclick="closeModal()">Cancel</button><button class="btn">Publish report</button></div></form>`,
  );
}
async function createLab(e) {
  e.preventDefault();
  try {
    await api("/api/lab-reports", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
    });
    closeModal();
    toast("Lab report published and patient notified.");
    dashboard("labs");
  } catch (err) {
    toast(err.message, true);
  }
}
function invoiceModal() {
  modal(
    "Create invoice",
    `<form onsubmit="createInvoice(event)"><div class="field"><label>PATIENT</label><select name="patientId" required>${selectPatients()}</select></div><div class="form-row"><div class="field"><label>AMOUNT</label><input name="amount" required placeholder="e.g. INR 500"></div><div class="field"><label>DESCRIPTION</label><input name="description" required></div></div><div class="modal-actions"><button type="button" class="btn outline" onclick="closeModal()">Cancel</button><button class="btn">Create invoice</button></div></form>`,
  );
}
async function createInvoice(e) {
  e.preventDefault();
  try {
    await api("/api/invoices", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
    });
    closeModal();
    toast("Invoice created and patient notified.");
    dashboard("billing");
  } catch (err) {
    toast(err.message, true);
  }
}
function userModal() {
  modal(
    "Create doctor or administrator",
    `<form onsubmit="createUser(event)"><div class="form-row"><div class="field"><label>FULL NAME</label><input name="name" required></div><div class="field"><label>ROLE</label><select name="role" onchange="adminDoctorFields(this.value)"><option value="DOCTOR">Doctor</option><option value="ADMIN">Administrator</option></select></div></div><div class="field"><label>EMAIL ADDRESS</label><input type="email" name="email" required></div><div class="field"><label>TEMPORARY PASSWORD</label><input type="password" name="password" minlength="8" required></div><div class="form-row admin-doctor-fields"><div class="field"><label>SPECIALTY</label><input name="specialty" required></div><div class="field"><label>LICENSE NUMBER</label><input name="licenseNumber" required></div></div><div class="modal-actions"><button type="button" class="btn outline" onclick="closeModal()">Cancel</button><button class="btn">Create account</button></div></form>`,
  );
}
function adminDoctorFields(role) {
  document.querySelectorAll(".admin-doctor-fields").forEach((x) => {
    x.style.display = role === "DOCTOR" ? "grid" : "none";
    x.querySelectorAll("input").forEach(
      (i) => (i.required = role === "DOCTOR"),
    );
  });
}
function medicineModal() {
  modal(
    "Add medicine to catalog",
    `<form onsubmit="addMedicine(event)"><div class="field"><label>MEDICINE NAME</label><input name="name" required placeholder="e.g. Ibuprofen"></div><div class="form-row"><div class="field"><label>STRENGTH</label><input name="strength" required placeholder="e.g. 400 mg"></div><div class="field"><label>FORM</label><select name="form"><option>Tablet</option><option>Capsule</option><option>Syrup</option><option>Injection</option><option>Cream</option></select></div></div><div class="modal-actions"><button type="button" class="btn outline" onclick="closeModal()">Cancel</button><button class="btn">Add medicine</button></div></form>`,
  );
}
async function addMedicine(e) {
  e.preventDefault();
  try {
    await api("/api/catalog/medicines", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
    });
    closeModal();
    toast("Medicine added to the shared catalog.");
    dashboard("catalog");
  } catch (err) {
    toast(err.message, true);
  }
}
function labTestModal() {
  modal(
    "Add laboratory test",
    `<form onsubmit="addLabTest(event)"><div class="field"><label>TEST NAME</label><input name="name" required placeholder="e.g. Thyroid Profile"></div><div class="field"><label>SPECIMEN</label><select name="specimen"><option>Blood</option><option>Urine</option><option>Stool</option><option>Swab</option><option>Imaging</option></select></div><div class="modal-actions"><button type="button" class="btn outline" onclick="closeModal()">Cancel</button><button class="btn">Add lab test</button></div></form>`,
  );
}
async function addLabTest(e) {
  e.preventDefault();
  try {
    await api("/api/catalog/lab-tests", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
    });
    closeModal();
    toast("Lab test added to the shared catalog.");
    dashboard("catalog");
  } catch (err) {
    toast(err.message, true);
  }
}
async function createUser(e) {
  e.preventDefault();
  const v = Object.fromEntries(new FormData(e.target));
  try {
    const created = await api("/api/admin/users", {
      method: "POST",
      body: JSON.stringify(v),
    });
    closeModal();
    modal(
      "Account created",
      `<p class="sub">Share these credentials with the new ${created.role.toLowerCase()} through a secure channel.</p><div class="panel" style="background:#f6fbfa"><strong>Email</strong><br>${escape(created.email)}<br><br><strong>Temporary password</strong><br>${escape(v.password)}</div><div class="modal-actions"><button class="btn" onclick="closeModal();dashboard('users')">Done</button></div>`,
    );
    toast(`${created.role} account created.`);
  } catch (err) {
    toast(err.message, true);
  }
}
async function pay(id) {
  try {
    await api(`/api/invoices/${id}/pay`, { method: "POST" });
    toast("Payment recorded successfully.");
    dashboard("billing");
  } catch (err) {
    toast(err.message, true);
  }
}
function appointmentStatus(id) {
  const status = prompt(
    "Enter status: BOOKED, CONFIRMED, COMPLETED, or CANCELLED",
  );
  if (status)
    api(`/api/appointments/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status: status.toUpperCase() }),
    })
      .then(() => dashboard("appointments"))
      .catch((e) => toast(e.message, true));
}
async function showApiSettings() {
  const value = prompt("MediCare API URL", API);
  if (value) {
    localStorage.setItem("medicareApi", value.replace(/\/$/, ""));
    toast("API address saved. Sign in again if needed.");
  }
}
function prescriptionImage(p, d) {
  const lines = [
    `MediCare | MEDICAL PRESCRIPTION`,
    `Prescription: ${p.id}`,
    `Issue: ${p.issue || "Not specified"}`,
    `Medicines:`,
    ...p.medicines.map(
      (m, i) =>
        `${i + 1}. ${(d.medicines || []).find((x) => x.id === m.medicineId)?.name || m.medicineId} - ${m.dosage || ""}`,
    ),
    `Lab tests: ${(p.labTestIds || []).map((id) => (d.labTests || []).find((t) => t.id === id)?.name || id).join(", ") || "None"}`,
    `Instructions: ${p.instructions || "None"}`,
    `Next review: ${p.nextReview || "As advised"}`,
  ];
  const text = lines
    .map(
      (line, i) =>
        `<text x="52" y="${72 + i * 38}" font-family="Arial" font-size="${i === 0 ? 24 : 16}" font-weight="${i === 0 ? "bold" : "normal"}" fill="#18303b">${escape(line)}</text>`,
    )
    .join("");
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="760" height="${Math.max(390, 110 + lines.length * 38)}"><rect width="100%" height="100%" fill="#fffdf8"/><rect x="20" y="20" width="720" height="${Math.max(350, 70 + lines.length * 38)}" rx="12" fill="none" stroke="#087e8b" stroke-width="3"/>${text}</svg>`)}`;
}
const _showPrescription = showPrescription;
showPrescription = function (id, supplied) {
  const p = supplied || state.data.prescriptions.find((x) => x.id === id);
  _showPrescription(id, supplied);
  if (p) {
    document
      .querySelector(".modal")
      ?.insertAdjacentHTML(
        "afterbegin",
        `<img class="prescription-image" style="display:block;width:100%;height:auto;border:1px solid #e3e9e8;border-radius:10px;margin-bottom:18px" src="${prescriptionImage(p, state.data)}" alt="Generated prescription image">`,
      );
  }
};
nav.ADMIN.splice(2, 0, ["prescriptions", "Rx", "Prescriptions"]);
state.token && state.user ? dashboard() : landing();
