// Get the toggle button
const darkModeBtn = document.querySelector(".dark");
const logoImg = document.getElementById("logo");

// Track dark mode state from localStorage
let isDark = localStorage.getItem("theme") === "dark";

// Function to apply theme
function applyTheme() {
    if (isDark) {
        document.body.style.background = "linear-gradient(to bottom, #1a1a1a, #333333)";
        document.body.style.color = "#ffffff";
        darkModeBtn.style.backgroundColor = "white";
        darkModeBtn.style.color = "black";
        darkModeBtn.innerHTML = "☀️ Light Mode";
        logoImg.src = "img/logol.png";
    } else {
        document.body.style.background = "linear-gradient(to bottom, #bbd4d8, #f0f8ff)";
        document.body.style.color = "#1b1b1b";
        darkModeBtn.style.backgroundColor = "black";
        darkModeBtn.style.color = "white";
        darkModeBtn.innerHTML = "🌙 Dark Mode";
        logoImg.src = "img/logo.png";
    }
}

// Initial theme setup
applyTheme();

// Toggle theme on button click
darkModeBtn.addEventListener("click", () => {
    isDark = !isDark;
    localStorage.setItem("theme", isDark ? "dark" : "light");
    applyTheme();
});
