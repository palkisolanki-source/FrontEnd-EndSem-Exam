
const themeBtn = document.getElementById("themeBtn");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "Light mode";
}

// Button click event
themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light mode";
        localStorage.setItem("theme", "dark");
    } else {
        themeBtn.textContent = "Dark mode";
        localStorage.setItem("theme", "light");
    }

});