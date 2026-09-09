// Mobile rail toggle
const navToggle = document.getElementById("navToggle");
const rail = document.getElementById("mobileMenu");
const iconMenu = document.getElementById("iconMenu");
const iconClose = document.getElementById("iconClose");

navToggle.addEventListener("click", () => {
  const isOpen = rail.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen);
  iconMenu.style.display = isOpen ? "none" : "block";
  iconClose.style.display = isOpen ? "block" : "none";
});

rail.querySelectorAll(".rail-link").forEach(link => {
  link.addEventListener("click", () => {
    rail.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    iconMenu.style.display = "block";
    iconClose.style.display = "none";
  });
});

// Highlight the current section in the rail nav as the page scrolls
const sections = document.querySelectorAll(".panel[id]");
const railLinks = document.querySelectorAll(".rail-link");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        railLinks.forEach((link) => {
          link.classList.toggle("active", link.dataset.section === id);
        });
      }
    });
  },
  { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
);

sections.forEach((section) => observer.observe(section));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();