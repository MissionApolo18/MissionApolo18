// =========================================
// MOBILE NAVIGATION
// =========================================

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");

function closeMenu() {
    navMenu.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
}

menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    navMenu.classList.toggle("is-open", !isOpen);

    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Abrir menú" : "Cerrar menú"
    );
});

// Cerrar menú al seleccionar una sección
navLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
});

// Cerrar menú al presionar Escape
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
        menuToggle.focus();
    }
});

// Cerrar menú al regresar a escritorio
window.addEventListener("resize", () => {
    if (window.innerWidth > 700) {
        closeMenu();
    }
});


// =========================================
// AUTOMATIC FOOTER YEAR
// =========================================

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}