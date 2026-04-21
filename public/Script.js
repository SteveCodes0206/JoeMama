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