/* =========================
   NAVBAR SCROLL EFFECT
========================= */

const header = document.querySelector("header");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});


/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const revealElements = document.querySelectorAll(
    ".about-section, .project-card, .quote-section, .collaborate-card, .contact-section"
);

const revealObserver = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.15
    }

);


revealElements.forEach(function (element) {

    element.classList.add("hidden");

    revealObserver.observe(element);

});


/* =========================
   PROJECT CARD TILT EFFECT
========================= */

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(function (card) {

    card.addEventListener("mousemove", function (event) {

        const rectangle = card.getBoundingClientRect();

        const x = event.clientX - rectangle.left;
        const y = event.clientY - rectangle.top;

        const centerX = rectangle.width / 2;
        const centerY = rectangle.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;

    });


    card.addEventListener("mouseleave", function () {

        card.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";

    });

});


/* =========================
   PAUSE SKILLS MARQUEE
========================= */

const skillsTrack = document.querySelector(".skills-track");

if (skillsTrack) {

    skillsTrack.addEventListener("mouseenter", function () {

        skillsTrack.style.animationPlayState = "paused";

    });


    skillsTrack.addEventListener("mouseleave", function () {

        skillsTrack.style.animationPlayState = "running";

    });

}


/* =========================
   SMOOTH NAVIGATION
========================= */

const navLinks = document.querySelectorAll("a[href^='#']");

navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


/* =========================
   CURSOR GLOW
========================= */

const cursorGlow = document.createElement("div");

cursorGlow.classList.add("cursor-glow");

document.body.appendChild(cursorGlow);


document.addEventListener("mousemove", function (event) {

    cursorGlow.style.left = event.clientX + "px";

    cursorGlow.style.top = event.clientY + "px";

});


/* =========================
   WELCOME MESSAGE
========================= */

console.log("Welcome to Ishika's portfolio ✦");