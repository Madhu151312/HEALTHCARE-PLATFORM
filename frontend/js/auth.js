async function loginUser() {
  const email = document.getElementById("email").value;

  const password = document.getElementById("password").value;

  try {
    const result = await apiRequest("/auth/login", "POST", {
      email,
      password,
    });

    localStorage.setItem("token", result.token);

    localStorage.setItem("user", JSON.stringify(result.user));

    window.location = "dashboard.html";
  } catch (e) {
    alert(e.message);
  }
}

async function registerUser() {
  const full_name = document.getElementById("full_name").value;

  const email = document.getElementById("email").value;

  const password = document.getElementById("password").value;

  try {
    await apiRequest(
      "/auth/register",

      "POST",

      {
        full_name,
        email,
        password,
      },
    );

    alert("Registration Successful");

    window.location = "login.html";
  } catch (e) {
    alert(e.message);
  }
}
