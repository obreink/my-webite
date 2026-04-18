const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("signinForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value;
    const confirmPass = document.getElementById("confirmPassword").value;

    if (pass !== confirmPass) {
      alert("Passwords do not match!");
      return;
    }

    localStorage.setItem("userData", JSON.stringify({ username: user, password: pass }));
    alert("User registered successfully!");
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const user = document.getElementById("loginUser").value.trim();
    const pass = document.getElementById("loginPass").value;
    const stored = JSON.parse(localStorage.getItem("userData") || "null");

    if (stored && user === stored.username && pass === stored.password) {
      alert("Welcome, " + user + "!");
      window.location.href = "index.html";
    } else {
      alert("Invalid login.");
    }
  });
}
