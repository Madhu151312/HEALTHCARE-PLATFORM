// ======================================
// MediCare Enterprise Configuration
// ======================================

const CONFIG = {
  APP_NAME: "MediCare Enterprise",

  VERSION: "2.0.0",

  API_BASE_URL:
    "http://healthcare-alb-490802489.ap-south-1.elb.amazonaws.com/api",

  ENDPOINTS: {
    LOGIN: "/auth/login",

    REGISTER: "/auth/register",

    PROFILE: "/auth/profile",

    PATIENTS: "/patient/patients",

    DOCTORS: "/doctor/doctors",

    APPOINTMENTS: "/appointment/appointments",

    BILLS: "/billing/bills",

    NOTIFICATIONS: "/notification/notifications",
  },

  STORAGE: {
    TOKEN: "medicare_token",

    USER: "medicare_user",

    THEME: "medicare_theme",
  },
};

// ======================================
// Helper Functions
// ======================================

function apiUrl(endpoint) {
  return CONFIG.API_BASE_URL + endpoint;
}

function getToken() {
  return localStorage.getItem(CONFIG.STORAGE.TOKEN);
}

function saveToken(token) {
  localStorage.setItem(CONFIG.STORAGE.TOKEN, token);
}

function removeToken() {
  localStorage.removeItem(CONFIG.STORAGE.TOKEN);
}

function saveUser(user) {
  localStorage.setItem(
    CONFIG.STORAGE.USER,

    JSON.stringify(user),
  );
}

function getUser() {
  return JSON.parse(localStorage.getItem(CONFIG.STORAGE.USER));
}

function logout() {
  localStorage.removeItem(CONFIG.STORAGE.TOKEN);

  localStorage.removeItem(CONFIG.STORAGE.USER);

  window.location.href = "login.html";
}

function isLoggedIn() {
  return !!getToken();
}

// ======================================
// Auto Redirect
// ======================================

function protectPage() {
  if (!isLoggedIn()) {
    window.location.href = "login.html";
  }
}

function redirectDashboard() {
  if (isLoggedIn()) {
    window.location.href = "dashboard.html";
  }
}

console.log(CONFIG.APP_NAME + " Loaded");
