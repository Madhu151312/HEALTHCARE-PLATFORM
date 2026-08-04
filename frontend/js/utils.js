function showToast(message, success = true) {
  alert(message);
}

function logout() {
  localStorage.clear();
  window.location = "login.html";
}
