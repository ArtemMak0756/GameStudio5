document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll(".faq-item");

    items.forEach(item => {
        const head = item.querySelector(".faq-item__head");
        const body = item.querySelector(".faq-item__body");

        head.addEventListener("click", () => {
            const isOpen = item.classList.contains("active");

            items.forEach(i => {
                i.classList.remove("active");
                i.querySelector(".faq-item__body").style.maxHeight = null;
            });

            if (!isOpen) {
                item.classList.add("active");
                body.style.maxHeight = body.scrollHeight + "px";
            }
        });
    });
});

// ---------------------------
document.addEventListener("DOMContentLoaded", () => {
    const banner = document.getElementById("cookieBanner");
    if (!banner) return;

    const acceptBtn = banner.querySelector("[data-cookie-accept]");
    const declineBtn = banner.querySelector("[data-cookie-decline]");

    const COOKIE_KEY = "cookieConsent";

    const consent = localStorage.getItem(COOKIE_KEY);

    if (consent) {
        banner.classList.add("hidden");
        return;
    }

    banner.classList.remove("hidden");

    acceptBtn.addEventListener("click", () => {
        localStorage.setItem(COOKIE_KEY, "accepted");
        banner.classList.add("hidden");

    });

    declineBtn.addEventListener("click", () => {
        localStorage.setItem(COOKIE_KEY, "declined");
        banner.classList.add("hidden");

    });
});

// ----------------------------
const burger = document.querySelector('.burger');
const mobileMenu = document.querySelector('.mobile-menu');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.classList.toggle('menu-open');
});

// ---------------------------------
document.addEventListener("DOMContentLoaded", () => {

    const railItems = document.querySelectorAll(".showcase__rail-item");
    const panels = document.querySelectorAll(".showcase__panel");

    railItems.forEach(button => {
        button.addEventListener("click", () => {
            const target = button.dataset.target;

            railItems.forEach(item => item.classList.remove("is-active"));
            panels.forEach(panel => panel.classList.remove("is-active"));

            button.classList.add("is-active");

            const activePanel = document.querySelector(
                `.showcase__panel[data-panel="${target}"]`
            );

            if (activePanel) {
                activePanel.classList.add("is-active");
            }
        });
    });

});