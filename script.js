
// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}

// Automatically update footer year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Contact form
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const company = document.getElementById("company").value;
        const email = document.getElementById("email").value;
        const service = document.getElementById("service").value;
        const message = document.getElementById("message").value;

        const subject = encodeURIComponent("Website Enquiry - Eljuba Heights");

        const body = encodeURIComponent(
            `Name: ${name}\n` +
            `Company: ${company}\n` +
            `Email: ${email}\n` +
            `Service: ${service}\n\n` +
            `Message:\n${message}`
        );

        window.location.href =
            `mailto:info@eljubaheights.com?subject=${subject}&body=${body}`;

        if (formMessage) {
            formMessage.textContent =
                "Your email application should open with your enquiry.";
        }
    });
}
