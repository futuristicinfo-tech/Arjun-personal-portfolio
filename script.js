
// ===== MOBILE NAVIGATION =====
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");

menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("active");

  const isOpen = navbar.classList.contains("active");
  menuBtn.setAttribute("aria-expanded", isOpen);
  menuBtn.textContent = isOpen ? "✕" : "☰";
});

// Close menu after clicking a link
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "☰";
  });
});

// ===== ACTIVE NAVIGATION ON SCROLL =====
const sections = document.querySelectorAll("main section");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + entry.target.id) {
          link.classList.add("active");
        }
      });
    }
  });
}, {
  threshold: 0.35
});

sections.forEach(section => observer.observe(section));

// ===== SCROLL REVEAL ANIMATION =====
const revealElements = document.querySelectorAll(
  ".hero-content, .hero-image, .about-content, .about-photo, .project-card, .contact-content, .contact-form"
);

revealElements.forEach(element => {
  element.style.opacity = "0";
  element.style.transform = "translateY(25px)";
  element.style.transition = "opacity 0.8s ease, transform 0.8s ease";
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1
});

revealElements.forEach(element => revealObserver.observe(element));

// ===== CONTACT FORM =====
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  const name = contactForm.elements["name"].value.trim();
  const email = contactForm.elements["email"].value.trim();
  const subject = contactForm.elements["subject"].value.trim();
  const message = contactForm.elements["message"].value.trim();

  if (!name || !email || !message) {
    formMessage.textContent = "Please complete all required fields.";
    return;
  }

  const recipient = "arjun@example.com";

  const mailSubject = encodeURIComponent(
    subject || "Portfolio Website Enquiry"
  );

  const mailBody = encodeURIComponent(
    "Name: " + name +
    "\nEmail: " + email +
    "\n\nMessage:\n" + message
  );

  formMessage.textContent = "Opening your email application...";

  window.location.href =
    `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`;
});

// ===== CURRENT YEAR =====
const footerYear = document.querySelector(".footer p");
if (footerYear) {
  footerYear.textContent =
    "© " + new Date().getFullYear() +
    " Arjun Kumar. All Rights Reserved.";
}