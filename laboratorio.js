/* =========================================================
   MENU HAMBÚRGUER
========================================================= */

const menuToggle = document.querySelector(".menu-toggle");
const closeMenu = document.querySelector(".close-menu");
const sidebar = document.querySelector(".sidebar");
const overlay = document.querySelector(".overlay");

function abrirMenu() {
    sidebar.classList.add("active");
    overlay.classList.add("active");
    sidebar.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
}

function fecharMenu() {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
    sidebar.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
}

if (menuToggle && sidebar && overlay) {
    menuToggle.addEventListener("click", abrirMenu);
}

if (closeMenu) {
    closeMenu.addEventListener("click", fecharMenu);
}

if (overlay) {
    overlay.addEventListener("click", fecharMenu);
}

/* Fecha o menu com a tecla Esc */
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sidebar.classList.contains("active")) {
        fecharMenu();
    }
});

/* Fecha o menu quando clicar num link */

document.querySelectorAll(".sidebar-link").forEach(link => {
    link.addEventListener("click", fecharMenu);
});