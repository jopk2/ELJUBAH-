
// ======================================
// ELJUBA HEIGHTS - WEBSITE FUNCTIONALITY
// ======================================

// MOBILE NAVIGATION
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


// AUTOMATIC FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ======================================
// BUSINESS ENQUIRY FORM
// ======================================

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Collect enquiry information
        const name = document.getElementById("name").value.trim();
        const company = document.getElementById("company").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const service = document.getElementById("service").value;
        const preferredContact = document.getElementById("preferred-contact").value;
        const message = document.getElementById("message").value.trim();

        // Validate required information
        if (!name || !email || !phone || !service || !message) {
            formMessage.textContent = "Please complete all required fields.";
            return;
        }

        // Prepare enquiry
        const subject = "New Business Enquiry - Eljuba Heights Ltd";

        const body =
`ELJUBA HEIGHTS LTD - BUSINESS ENQUIRY

Full Name: ${name}
Company: ${company}
Business Email: ${email}
Phone / WhatsApp: ${phone}

Service Required: ${service}
Preferred Contact: ${preferredContact}

Enquiry Details:
${message}

--------------------------------
Submitted through Eljuba Heights Website`;

        const encodedSubject = encodeURIComponent(subject);
        const encodedBody = encodeURIComponent(body);

        // Route according to preferred contact method
        if (preferredContact === "WhatsApp") {

            const whatsappURL =
                "https://wa.me/2348032637205?text=" +
                encodeURIComponent(body);

            formMessage.textContent =
                "Opening WhatsApp with your enquiry. Please review and press Send.";

            window.open(whatsappURL, "_blank", "noopener,noreferrer");

        } else if (preferredContact === "Phone Call") {

            const phoneURL = "tel:+2348032637205";

            formMessage.textContent =
                "Your phone application will open. Please contact Eljuba Heights and refer to your enquiry.";

            window.location.href = phoneURL;

        } else {

            const emailURL =
                "mailto:info@eljubaheights.com" +
                "?subject=" + encodedSubject +
                "&body=" + encodedBody;

            formMessage.textContent =
                "Your email application should open with your enquiry. Please review and press Send.";

            window.location.href = emailURL;
        }

    });
}
