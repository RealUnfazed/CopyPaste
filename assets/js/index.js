// --- New: Script for Create Paste Button ---
document
  .getElementById("createPasteBtn")
  .addEventListener("click", function () {
    location.href = "/create-paste";
  });

// --- Updated Theme Toggle Logic with Font Awesome ---
const themeToggleBtn = document.getElementById("themeToggleBtn");
const htmlElement = document.documentElement; // Refers to the <html> tag
const themeIcon = themeToggleBtn.querySelector("i");

// Function to set the theme and update icon
function setTheme(theme) {
  htmlElement.setAttribute("data-bs-theme", theme);
  localStorage.setItem("Unfazed_CopyPaste_Theme", theme);
  if (theme === "dark") {
    themeIcon.classList.remove("fas", "fa-sun"); // Remove sun icon if present
    themeIcon.classList.add("fas", "fa-moon"); // Add moon icon
  } else {
    themeIcon.classList.remove("fas", "fa-moon"); // Remove moon icon if present
    themeIcon.classList.add("fas", "fa-sun"); // Add sun icon
  }
}

// Initialize theme on page load
const savedTheme = localStorage.getItem("Unfazed_CopyPaste_Theme");
if (savedTheme) {
  setTheme(savedTheme);
} else {
  // Default to light mode if no preference saved
  setTheme("light");
}

// Event listener for theme toggle button
themeToggleBtn.addEventListener("click", function () {
  const currentTheme = htmlElement.getAttribute("data-bs-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  setTheme(newTheme);
});
