
// 1. MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function() {

    navbar.classList.toggle("show");

    menuBtn.textContent =
        navbar.classList.contains("show") ? "✕" : "☰";

});


// 2. CLOSE MENU AFTER CLICK

document.querySelectorAll("#navbar a").forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("show");
        menuBtn.textContent = "☰";

    });

});


// 3. DARK AND LIGHT THEME

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeBtn.textContent = "☾";
    } else {
        themeBtn.textContent = "☀";
    }

});


// 4. TYPING ANIMATION

const typing = document.getElementById("typing");

const roles = [
    "Web Developer",
    "Frontend Developer",
    "Creative Designer"
];

let roleIndex = 0;

setInterval(function() {

    roleIndex = (roleIndex + 1) % roles.length;

    typing.textContent = roles[roleIndex];

}, 2000);


// 5. SKILLS ANIMATION

const skillSection = document.getElementById("skills");

const skillObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            document.querySelectorAll(".progress").forEach(function(bar) {

                bar.style.width = bar.dataset.width;

            });

            skillObserver.unobserve(entry.target);

        }

    });

}, { threshold: 0.2 });

skillObserver.observe(skillSection);


// 6. SCROLL REVEAL ANIMATION

const revealObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        }

    });

}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach(function(element) {

    revealObserver.observe(element);

});


// 7. CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const status = document.getElementById("formStatus");

    if (!name || !email || !message) {

        status.textContent = "Please fill all the fields.";

        return;

    }

    const subject = encodeURIComponent("Portfolio Contact Message");

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nMessage: " + message
    );

    status.textContent = "Opening your email application...";

    window.location.href =
        "mailto:yourmail@gmail.com?subject=" +
        subject + "&body=" + body;

});


// 8. AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// 9. ACTIVE NAVIGATION

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("#navbar a");

window.addEventListener("scroll", function() {

    let current = "";

    sections.forEach(function(section) {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});
