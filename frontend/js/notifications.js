// ======================================
// Notifications Module
// ======================================
new DataTable("#patientTable");
protectPage();

let notifications = [];

document.addEventListener("DOMContentLoaded", () => {
  loadNotificationsTable();

  document.getElementById("logoutBtn").addEventListener("click", logout);

  document
    .getElementById("notificationForm")
    .addEventListener("submit", saveNotification);
});

// ======================================
// Load Notifications
// ======================================

async function loadNotificationsTable() {
  try {
    notifications = await getNotifications();

    renderNotifications(notifications);
  } catch (err) {
    console.error(err);

    showToast("Unable to load notifications", "error");
  }
}

// ======================================
// Render
// ======================================

function renderNotifications(data) {
  const table = document.getElementById("notificationTable");

  if (data.length === 0) {
    table.innerHTML = `

        <tr>

            <td colspan="6">

                No Notifications Found

            </td>

        </tr>

        `;

    return;
  }

  table.innerHTML = data
    .map(
      (n) => `

<tr>

<td>${n.id}</td>

<td>${n.user_id}</td>

<td>${n.title}</td>

<td>${n.notification_type}</td>

<td>

<span class="badge ${n.is_read ? "success" : "warning"}">

${n.is_read ? "READ" : "UNREAD"}

</span>

</td>

<td>

<button

class="btn-primary"

onclick="editNotification(${n.id})">

<i class="fa-solid fa-pen"></i>

</button>

<button

class="btn-danger"

onclick="removeNotification(${n.id})">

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
  document.getElementById("notificationForm").reset();

  document.getElementById("notificationId").value = "";

  document.getElementById("modalTitle").innerHTML = "Create Notification";

  document.getElementById("notificationModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("notificationModal").style.display = "none";
}

// ======================================
// Save Notification
// ======================================

async function saveNotification(e) {
  e.preventDefault();

  const id = document.getElementById("notificationId").value;

  const notification = {
    user_id: Number(document.getElementById("user_id").value),

    title: document.getElementById("title").value,

    message: document.getElementById("message").value,

    notification_type: document.getElementById("notification_type").value,

    is_read: document.getElementById("is_read").value === "true",
  };

  try {
    if (id) {
      await updateNotification(id, notification);

      showToast("Notification Updated");
    } else {
      await createNotification(notification);

      showToast("Notification Created");
    }

    closeModal();

    loadNotificationsTable();
  } catch (err) {
    console.error(err);

    showToast("Operation Failed", "error");
  }
}

// ======================================
// Edit
// ======================================

function editNotification(id) {
  const n = notifications.find((x) => x.id == id);

  if (!n) return;

  document.getElementById("notificationId").value = n.id;

  document.getElementById("user_id").value = n.user_id;

  document.getElementById("title").value = n.title;

  document.getElementById("message").value = n.message;

  document.getElementById("notification_type").value = n.notification_type;

  document.getElementById("is_read").value = String(n.is_read);

  document.getElementById("modalTitle").innerHTML = "Update Notification";

  document.getElementById("notificationModal").style.display = "flex";
}

// ======================================
// Delete
// ======================================

async function removeNotification(id) {
  if (!confirm("Delete Notification?")) return;

  try {
    await deleteNotification(id);

    showToast("Notification Deleted");

    loadNotificationsTable();
  } catch (err) {
    console.error(err);

    showToast("Delete Failed", "error");
  }
}

// ======================================
// Search
// ======================================

function filterNotifications() {
  const search = document

    .getElementById("search")

    .value.toLowerCase();

  const filtered = notifications.filter(
    (n) =>
      String(n.title)
        .toLowerCase()

        .includes(search) ||
      String(n.message)
        .toLowerCase()

        .includes(search) ||
      String(n.notification_type)
        .toLowerCase()

        .includes(search),
  );

  renderNotifications(filtered);
}
