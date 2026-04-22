/* Toggle Light and Dark Mode */
function toggleTheme() {
  document.body.classList.toggle("dark-mode");
  updateThemeIcons();
}

function updateThemeIcons() {
  const isDark = document.body.classList.contains("dark-mode");
  const toggleBtn = document.getElementById("themeToggle");
  const statusIcon = document.getElementById("themeStatus");

  if (isDark) {
    toggleBtn.textContent = "🌙";
  } else {
    toggleBtn.textContent = "☀️";
  }
}
/* Log in and Out Functions */
function setLoggedIn() {
  localStorage.setItem("loggedIn", "true");
}

function setLoggedOut() {
  localStorage.setItem("loggedOut", "false");
}function renderProfileMenu() {
  const menu = document.getElementById("profileMenu");
  const loggedIn = localStorage.getItem("loggedIn") === "true";

  if (loggedIn) {
    menu.innerHTML = `
      <a href="#">Profile</a>
      <a href="#">Settings</a>
      <a href="#" id="logoutBtn">Logout</a>
    `;
  } else {
    menu.innerHTML = `
      <a href="Login.html">Login</a>
      <a href="Register.html">Register</a>
    `;
  }
  const logoutBtn = document.getElementById("logoutBtn");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", function(e) {
      e.preventDefault();  

      localStorage.setItem("loggedIn", "false");
      renderProfileMenu(); // update UI
    });
  }
}
function handleLogin(e) {
  e.preventDefault();

  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  // TEMP (frontend only)
  if (user && pass) {
    localStorage.setItem("loggedIn", "true");

    // go back to homepage
    window.location.href = "index.html";
  }
}