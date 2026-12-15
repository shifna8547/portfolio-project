
/* ===================================
   SHIFNA - PORTFOLIO JAVASCRIPT
=================================== */

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});


// CLOSE MOBILE MENU

navItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
    ".section-heading, .about-main, .info-card, " +
    ".skill-card, .project-card, .education-card, " +
    ".journey-card, .contact-card"
);

revealElements.forEach(element => {

    element.classList.add("reveal");

});


const revealObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


revealElements.forEach(element => {

    revealObserver.observe(element);

});


// ACTIVE NAVIGATION

const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const currentSection = entry.target.id;

                navItems.forEach(link => {

                    const isActive =
                        link.getAttribute("href") === "#" + currentSection;

                    link.classList.toggle("active", isActive);

                });

            }

        });

    },

    {
        rootMargin: "-30% 0px -60% 0px"
    }

);


sections.forEach(section => {

    sectionObserver.observe(section);

});


// CONSOLE MESSAGE

console.log(
    "%cWelcome to Shifna's Portfolio!",
    "color: #38bdf8; font-size: 18px; font-weight: bold;"
);
