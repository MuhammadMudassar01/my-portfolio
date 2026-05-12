document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       1. SMOOTH SCROLL NAVIGATION
    ========================= */
    const links = document.querySelectorAll("nav a");

    links.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            const targetId = this.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });


    /* =========================
       2. SCROLL ANIMATION (SHOW SECTIONS)
    ========================= */
    const hiddenElements = document.querySelectorAll(".hidden");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });
    });

    hiddenElements.forEach((el) => observer.observe(el));


    /* =========================
       3. TYPING EFFECT (HERO TEXT)
    ========================= */
    const text = "Frontend Web Developer | Software Engineering Student";
    const target = document.getElementById("typing-text");

    let i = 0;

    function typeEffect() {

        if (!target) return;

        if (i < text.length) {
            target.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeEffect, 80);
        }

    }

    typeEffect();


    /* =========================
       4. DARK / LIGHT MODE TOGGLE
    ========================= */
    const toggleBtn = document.getElementById("theme-toggle");

    if (toggleBtn) {

        toggleBtn.addEventListener("click", function () {

            document.body.classList.toggle("light-mode");

            if (document.body.classList.contains("light-mode")) {
                toggleBtn.innerText = "Dark Mode";
            } else {
                toggleBtn.innerText = "Light Mode";
            }

        });

    }


    /* =========================
       5. CONTACT FORM VALIDATION
    ========================= */
    const form = document.querySelector("form");

    if (form) {

        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("name")?.value;
            const email = document.getElementById("email")?.value;
            const message = document.getElementById("message")?.value;

            if (!name || !email || !message) {
                alert("Please fill all fields!");
            } else {
                alert("Message sent successfully 🚀");
                form.reset();
            }

        });

    }

});