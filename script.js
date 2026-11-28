const header = document.querySelector("#header");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const navLinks = document.querySelectorAll(".main-nav a");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
}, { passive: true });

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxClose = lightbox.querySelector(".lightbox-close");

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.src;
    lightboxImage.alt = item.querySelector("img").alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  });
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
});

const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fields = {
    name: contactForm.elements.name,
    phone: contactForm.elements.phone,
    message: contactForm.elements.message
  };
  let valid = true;

  Object.entries(fields).forEach(([key, field]) => {
    const row = field.closest(".form-row");
    const error = row.querySelector(".error");
    let message = "";

    if (!field.value.trim()) message = "Este campo es obligatorio.";
    if (key === "phone" && field.value.trim() && field.value.replace(/\D/g, "").length < 7) {
      message = "Ingresa un teléfono válido.";
    }

    row.classList.toggle("invalid", Boolean(message));
    error.textContent = message;
    if (message) valid = false;
  });

  if (!valid) return;

  const whatsappMessage = [
    "Hola, quiero hacer una consulta a MOTO REPUESTOS TORO.",
    `Nombre: ${fields.name.value.trim()}`,
    `Teléfono: ${fields.phone.value.trim()}`,
    `Consulta: ${fields.message.value.trim()}`
  ].join("\n");

  window.open(`https://wa.me/573159960111?text=${encodeURIComponent(whatsappMessage)}`, "_blank", "noopener,noreferrer");
});

document.querySelector("#year").textContent = new Date().getFullYear();
