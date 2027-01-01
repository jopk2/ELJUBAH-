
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

// ======================================
// BUSINESS ENQUIRY - FORMSPREE
// ======================================

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm) {

    contactForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        formMessage.textContent = "Sending your enquiry...";

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {

            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {

                formMessage.textContent =
                    "Thank you! Your enquiry has been submitted successfully. Eljuba Heights will follow up with you.";

                formMessage.style.color = "green";

                contactForm.reset();

            } else {

                const result = await response.json();

                throw new Error(
                    result.errors
                        ? result.errors.map(error => error.message).join(", ")
                        : "Unable to submit your enquiry."
                );
            }

        } catch (error) {

            formMessage.textContent =
                "Sorry, your enquiry could not be submitted. Please try again or contact us on WhatsApp.";

            formMessage.style.color = "red";

            console.error("Form submission error:", error);

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Submit Business Enquiry ↗";

        }

    });

}
