document.documentElement.classList.add("js-reveal");

const menuToggle = document.querySelector(".menu-toggle");
const navBackdrop = document.querySelector(".nav-backdrop");
const contactEmail = "info@tuwebazo.com";
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

function setNavOpen(open) {
  document.body.classList.toggle("nav-open", open);
  if (menuToggle) {
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  }
  if (navBackdrop) {
    navBackdrop.setAttribute("aria-hidden", open ? "false" : "true");
  }
}

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    setNavOpen(!document.body.classList.contains("nav-open"));
  });
}

if (navBackdrop) {
  navBackdrop.addEventListener("click", () => setNavOpen(false));
}

document.body.addEventListener("click", (event) => {
  const link = event.target.closest(".nav a");
  if (!link) return;
  setNavOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.body.classList.contains("nav-open")) {
    setNavOpen(false);
  }
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

function observeReveals() {
  document.querySelectorAll(".reveal:not([data-io-bound])").forEach((el) => {
    el.dataset.ioBound = "1";
    revealObserver.observe(el);
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form || form.dataset.bound === "1") return;
  form.dataset.bound = "1";

  const formStatus = document.getElementById("form-status");
  const web = form.elements.namedItem("web");
  const contacto = form.elements.namedItem("contacto");
  const problema = document.getElementById("problema");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (formStatus) formStatus.classList.add("is-visible");
    const subject = encodeURIComponent("Auditoría web gratuita para TuWebazo");
    const body = encodeURIComponent(
      `Nombre: ${form.nombre.value}\nWeb actual: ${web.value}\nEmail o WhatsApp: ${contacto.value}\n\nPrincipal problema:\n${problema.value}`
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  });
}

observeReveals();
initContactForm();
