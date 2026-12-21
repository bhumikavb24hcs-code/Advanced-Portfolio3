
// 1. Website Loading
document.addEventListener("DOMContentLoaded", function () {

    console.log("Advanced Portfolio Website Loaded Successfully!");

    // 2. Active Navigation
    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll("nav a").forEach(function (link) {
        const page = link.getAttribute("href");

        if (page === currentPage) {
            link.classList.add("active");
        }
    });

    // 3. Mobile Navigation
    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector("nav");

    if (menuButton && nav) {
        menuButton.addEventListener("click", function () {
            nav.classList.toggle("show");
        });
    }

    // 4. Contact Form
    const contactForm = document.querySelector(".contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.querySelector("#name").value.trim();
            const email = document.querySelector("#email").value.trim();
            const message = document.querySelector("#message").value.trim();

            if (name === "" || email === "" || message === "") {
                alert("Please fill all fields!");
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                alert("Please enter a valid email!");
                return;
            }

            alert("Thank you " + name + "! Your message is ready.");

            contactForm.reset();
        });
    }

    // 5. Current Year
    const year = document.querySelector("#year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // 6. Scroll Animation
    const cards = document.querySelectorAll(
        ".project-card, .skill-card, .content-card"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        });

        cards.forEach(function (card) {
            observer.observe(card);
        });
    }

});
