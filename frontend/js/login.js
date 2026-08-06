document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    await login(
      document.getElementById("email").value,
      document.getElementById("password").value,
    );

    const user = getUser();

    if (user.role === "ADMIN") {
      window.location = "admin-dashboard.html";
    } else {
      window.location = "dashboard.html";
    }
  } catch (err) {
    showToast(err.message || "Login Failed", "error");
  }
});
