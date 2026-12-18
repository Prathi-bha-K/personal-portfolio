// ===== MOBILE NAVIGATION =====

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
        navbar.classList.toggle("active");

        menuToggle.textContent =
            navbar.classList.contains("active") ? "✕" : "☰";
    });
}


// ===== CLOSE MENU AFTER CLICK =====

document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


// ===== SCROLL REVEAL ANIMATION =====

const revealElements = document.querySelectorAll(
    ".section-heading, .about-card, .skill-card, .education-card, .project-card, .contact-box"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// ===== SMOOTH SCROLLING =====

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// ===== CONSOLE MESSAGE =====

console.log("Welcome to Prathibha's Portfolio!");

console.log("Portfolio JavaScript loaded successfully.");