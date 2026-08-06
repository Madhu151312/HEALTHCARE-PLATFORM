// ======================================
// MediCare Authentication Module
// ======================================

const API = CONFIG.API_BASE_URL;

// ======================================
// Login
// ======================================

async function login(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;

  const password = document.getElementById("password").value;

  try {
    const response = await fetch(
      `${API}/auth/login`,

      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          email,

          password,
        }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      showToast(
        data.message || "Login Failed",

        "error",
      );

      return;
    }

    localStorage.setItem(
      "token",

      data.token,
    );

    localStorage.setItem(
      "user",

      JSON.stringify(data.user),
    );

    showToast("Login Successful");

    redirectByRole(data.user.role);
  } catch (err) {
    console.error(err);

    showToast(
      "Server Error",

      "error",
    );
  }
}

// ======================================
// Register
// ======================================

async function register(event) {
  event.preventDefault();

  const body = {
    full_name: document.getElementById("full_name").value,

    email: document.getElementById("email").value,

    password: document.getElementById("password").value,
  };

  try {
    const response = await fetch(
      `${API}/auth/register`,

      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(body),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      showToast(
        data.message || "Registration Failed",

        "error",
      );

      return;
    }

    showToast("Registration Successful");

    setTimeout(() => {
      window.location = "login.html";
    }, 1000);
  } catch (err) {
    console.error(err);

    showToast(
      "Server Error",

      "error",
    );
  }
}

// ======================================
// Current User
// ======================================

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("user"));
}

// ======================================
// Token
// ======================================

function getToken() {
  return localStorage.getItem("token");
}

// ======================================
// Logout
// ======================================

function logout() {
  localStorage.removeItem("token");

  localStorage.removeItem("user");

  window.location = "login.html";
}

// ======================================
// Session Check
// ======================================

function protectPage() {
  if (!getToken()) {
    window.location = "login.html";
  }
}

// ======================================
// Redirect By Role
// ======================================

function redirectByRole(role) {
  switch (role) {
    case "ADMIN":
      window.location = "admin-dashboard.html";

      break;
    default:
      window.location = "dashboard.html";
  }
}
