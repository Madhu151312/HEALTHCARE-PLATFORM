// ======================================
// Profile Module
// ======================================

protectPage();

let currentUser = null;

document.addEventListener("DOMContentLoaded", () => {
  loadProfile();

  document.getElementById("logoutBtn").addEventListener("click", logout);
});

// ======================================
// Load Profile
// ======================================

async function loadProfile() {
  currentUser = getCurrentUser();

  if (!currentUser) {
    logout();

    return;
  }

  document.getElementById("profileName").innerHTML =
    currentUser.full_name || currentUser.name;

  document.getElementById("profileRole").innerHTML = currentUser.role;

  document.getElementById("fullName").value =
    currentUser.full_name || currentUser.name;

  document.getElementById("email").value = currentUser.email;

  document.getElementById("role").value = currentUser.role;
}

// ======================================
// Save Profile
// ======================================

async function saveProfile() {
  const updated = {
    ...currentUser,

    full_name: document.getElementById("fullName").value,
  };

  try {
    localStorage.setItem(
      "user",

      JSON.stringify(updated),
    );

    showToast("Profile Updated");

    loadProfile();
  } catch (err) {
    console.error(err);

    showToast("Update Failed", "error");
  }
}

// ======================================
// Logout
// ======================================

function logout() {
  localStorage.removeItem("token");

  localStorage.removeItem("user");

  window.location = "login.html";
}
