// ================================
// Nex Gym — script.js
// Handles theme toggle, parallax, scroll reveal, mobile menu, and small interactions
// ================================

// Cache selectors safely
const themeToggle = document.getElementById("theme-toggle");
const mobileToggle = document.querySelector(".mobile-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const body = document.body; // ✅ you missed this definition originally

// -------------------------------
// Theme initialization
// -------------------------------
const savedTheme = localStorage.getItem("nex-theme");
if (savedTheme) {
  body.setAttribute("data-theme", savedTheme);
} else {
  body.setAttribute("data-theme", "dark");
}

// Refresh toggle icon
function refreshToggle() {
  if (!themeToggle) return;
  const current = body.getAttribute("data-theme");
  themeToggle.textContent = current === "light" ? "☀️" : "🌙";
}
refreshToggle();

// Toggle theme on click
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = body.getAttribute("data-theme") === "light" ? "dark" : "light";
    body.setAttribute("data-theme", next);
    localStorage.setItem("nex-theme", next);
    refreshToggle();
  });
}

// -------------------------------
// Mobile menu toggle
// -------------------------------
if (mobileToggle && mobileMenu) {
  mobileToggle.addEventListener("click", () => {
    const isHidden = mobileMenu.hasAttribute("hidden");
    if (isHidden) {
      mobileMenu.removeAttribute("hidden");
    } else {
      mobileMenu.setAttribute("hidden", "");
    }
  });

  // Close menu when clicking any link
  document
    .querySelectorAll("#mobile-menu a")
    .forEach((link) =>
      link.addEventListener("click", () =>
        mobileMenu.setAttribute("hidden", "")
      )
    );
}

// -------------------------------
// Parallax effect for hero section
// -------------------------------
const parallaxEl = document.querySelector("[data-parallax]");
if (parallaxEl) {
  window.addEventListener("scroll", () => {
    const scrolled = window.scrollY;
    parallaxEl.style.transform = `translateY(${scrolled * 0.18}px) scale(${
      1 + scrolled * 0.00005
    })`;
  });
}

// -------------------------------
// Scroll reveal animation
// -------------------------------
const observer = new IntersectionObserver(
  (entries, io) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

// Observe all elements that need to animate in
document
  .querySelectorAll(
    ".fadeUp, .card, .trainer-card, .masonry img, .plan-card, .quote-card"
  )
  .forEach((el) => observer.observe(el));

// -------------------------------
// Interactive images (hover zoom)
// -------------------------------
document.querySelectorAll(".masonry img").forEach((img) => {
  img.style.transition = "transform 0.6s cubic-bezier(.2,.9,.25,1)";
  img.addEventListener(
    "mouseenter",
    () => (img.style.transform = "scale(1.04)")
  );
  img.addEventListener("mouseleave", () => (img.style.transform = "scale(1)"));
});

// -------------------------------
// Contact form submission (demo)
// -------------------------------
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thanks! We'll contact you shortly.");
    contactForm.reset();
  });
}
