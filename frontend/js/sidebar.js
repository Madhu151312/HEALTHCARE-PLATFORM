document.addEventListener("DOMContentLoaded", initSidebar);

function initSidebar() {
  const user = getUser();

  if (!user) {
    return;
  }

  const role = String(user.role || "").toUpperCase();

  document.querySelectorAll("[data-role]").forEach((element) => {
    const allowedRoles = element.dataset.role
      .split(",")
      .map((r) => r.trim().toUpperCase());

    if (!allowedRoles.includes(role)) {
      element.style.display = "none";
    }
  });
}
