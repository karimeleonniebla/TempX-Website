const toggle = document.getElementById("mobileToggle");
const menu = document.getElementById("navMenu");
const servicesToggle = document.getElementById("servicesToggle");
const servicesDropdown = document.getElementById("servicesDropdown");
const year = document.getElementById("year");

if (toggle && menu) {
  toggle.addEventListener("click", () => {
    menu.classList.toggle("active");
  });
}

if (servicesToggle && servicesDropdown) {
  servicesToggle.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    servicesDropdown.classList.toggle("open");
  });

  document.addEventListener("click", (e) => {
    if (!servicesDropdown.contains(e.target)) {
      servicesDropdown.classList.remove("open");
    }
  });
}

if (year) {
  year.textContent = new Date().getFullYear();
}