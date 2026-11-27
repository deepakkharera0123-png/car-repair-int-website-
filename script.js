// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});

// Close the mobile menu after a navigation link is selected.
document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  });
});

// Handle the workshop quote form.
const quoteForm = document.querySelector("#quoteForm");
const formStatus = document.querySelector("#formStatus");

quoteForm.addEventListener("submit", (event) => {
  // Keep the browser from submitting the form to a non-existent endpoint.
  event.preventDefault();

  // Check required fields and browser-native input validity.
  if (!quoteForm.reportValidity()) {
    return;
  }

  // Read the submitted form values.
  const formData = new FormData(quoteForm);

  const name = formData.get("name") || "";
  const email = formData.get("email") || "";
  const phone = formData.get("phone") || "";
  const make = formData.get("make") || "";
  const model = formData.get("model") || "";
  const registration = formData.get("registration") || "";
  const service = formData.get("service") || "";
  const message = formData.get("message") || "";

  // Build the email subject and body.
  const subject = encodeURIComponent(`Workshop enquiry — ${name}`);

  const emailBody = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Vehicle: ${[make, model].filter(Boolean).join(" ")}`,
    `Registration: ${registration}`,
    `Service: ${service}`,
    "",
    `Details: ${message}`
  ].join("\n");

  const body = encodeURIComponent(emailBody);

  // Replace this placeholder with the real workshop email before launch.
  const workshopEmail = "hello@example.com";

  // Give the visitor clear feedback before opening their email application.
  formStatus.textContent =
    "Your email application should open with your enquiry details. Send the email to complete your request.";

  // Open the visitor's default email application with the enquiry prepared.
  window.location.href =
    `mailto:${workshopEmail}?subject=${subject}&body=${body}`;
});
