
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

// MOBILE MENU
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");

    menuBtn.textContent = nav.classList.contains("active")
      ? "✕"
      : "☰";
  });

  document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      menuBtn.textContent = "☰";
    });
  });
}

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(event) {
    const href = this.getAttribute("href");

    if (!href || href === "#") return;

    const target = document.querySelector(href);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

// WHATSAPP CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const status = document.getElementById("formStatus");

    if (!name || !email || !message) {
      status.textContent = "Please complete all fields.";
      return;
    }

    const phone = "37367672007";

    const whatsappMessage =
      `Hello NOVA Digital!

Name: ${name}
Email: ${email}

Project details:
${message}

I would like to discuss a collaboration.`;

    const whatsappURL =
      "https://wa.me/" + phone +
      "?text=" + encodeURIComponent(whatsappMessage);

    status.textContent = "Opening WhatsApp...";

    window.open(whatsappURL, "_blank");

  });
}

console.log("NOVA Digital loaded successfully!");
