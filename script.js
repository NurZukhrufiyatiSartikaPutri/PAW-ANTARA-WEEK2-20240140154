// =======================================
// Sweet Haven JavaScript
// =======================================

document.addEventListener("DOMContentLoaded", function () {

    // ==============================
    // Navbar Scroll Effect
    // ==============================

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 50) {
            navbar.classList.add("active-nav");
        } else {
            navbar.classList.remove("active-nav");
        }

    });

    // ==============================
    // Smooth Scroll
    // ==============================

    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {

        link.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });

    // ==============================
    // Active Navigation
    // ==============================

    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;

            if (pageYOffset >= sectionTop) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });

    // ==============================
    // Back To Top Button
    // ==============================

    const topBtn = document.createElement("button");

    topBtn.innerHTML = "↑";

    topBtn.id = "topBtn";

    document.body.appendChild(topBtn);

    topBtn.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {

            topBtn.style.display = "flex";

        } else {

            topBtn.style.display = "none";

        }

    });

    // ==============================
    // Fade Animation
    // ==============================

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {

        threshold: 0.2

    });

    const hiddenElements = document.querySelectorAll(

        ".card, .review-card, .why-grid article, .gallery-grid figure, .about-info div"

    );

    hiddenElements.forEach(el => {

        el.classList.add("hidden");

        observer.observe(el);

    });

    // ==============================
    // Button Hover Animation
    // ==============================

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(button => {

        button.addEventListener("mouseenter", function () {

            button.style.transform = "translateY(-4px)";

        });

        button.addEventListener("mouseleave", function () {

            button.style.transform = "translateY(0)";

        });

    });

    // ==============================
    // Card Hover
    // ==============================

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.boxShadow = "0 20px 35px rgba(0,0,0,.15)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.boxShadow = "";

        });

    });

    // ==============================
    // Mobile Menu
    // ==============================

    const menuToggle = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".nav-links");

    if (menuToggle) {

        menuToggle.addEventListener("click", () => {

            menu.classList.toggle("show-menu");

        });

    }

    // Tutup menu setelah klik link (mobile)
    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            menu.classList.remove("show-menu");

        });

    });

    // ==============================
    // Hero Image Animation
    // ==============================

    const heroImage = document.querySelector(".hero-image img");

    if (heroImage) {

        heroImage.addEventListener("mouseenter", () => {

            heroImage.style.transform = "scale(1.03)";

        });

        heroImage.addEventListener("mouseleave", () => {

            heroImage.style.transform = "scale(1)";

        });

    }

});