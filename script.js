document.addEventListener("DOMContentLoaded", function () {
    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section[id]");

    menuToggle.addEventListener("click", function () {
        const isOpen = navMenu.classList.toggle("active");
        menuToggle.classList.toggle("open", isOpen);
    });

    navLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetSelector = this.getAttribute("href");
            if (!targetSelector || !targetSelector.startsWith("#")) return;

            const targetSection = document.querySelector(targetSelector);
            if (!targetSection) return;

            event.preventDefault();

            const headerHeight = header.offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });

            navMenu.classList.remove("active");
            menuToggle.classList.remove("open");
        });
    });

    function handleHeaderOnScroll() {
        const scrollPosition = window.scrollY;
        header.classList.toggle("scrolled", scrollPosition > 40);

        const currentPos = scrollPosition + header.offsetHeight + 80;

        sections.forEach(function (section) {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute("id");

            if (currentPos >= top && currentPos < top + height) {
                navLinks.forEach(function (link) {
                    const isMatch = link.getAttribute("href") === `#${id}`;
                    link.classList.toggle("active", isMatch);
                });
            }
        });
    }

    window.addEventListener("scroll", handleHeaderOnScroll, { passive: true });
    handleHeaderOnScroll();
});