document.documentElement.classList.add("js-reveal");

const menuToggle = document.querySelector(".menu-toggle");
const navBackdrop = document.querySelector(".nav-backdrop");
const auditModal = document.getElementById("audit-modal");
const contactEmail = "info@tuwebazo.com";
const yearEl = document.getElementById("year");
let lastFocusedElement = null;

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
  const legacyAuditLink = event.target.closest('a[href="/#auditoria"], a[href="/#contacto"]');
  if (legacyAuditLink && !auditModal) {
    event.preventDefault();
    window.location.href = "/#auditoria-modal";
    return;
  }

  const link = event.target.closest(".nav a");
  if (!link) return;
  setNavOpen(false);
});

function setAuditModalOpen(open) {
  if (!auditModal) return;

  if (open) {
    lastFocusedElement = document.activeElement;
    auditModal.hidden = false;
    document.body.classList.add("modal-open");
    window.requestAnimationFrame(() => {
      auditModal.querySelector("input")?.focus();
    });
    return;
  }

  auditModal.hidden = true;
  document.body.classList.remove("modal-open");
  lastFocusedElement?.focus();
  lastFocusedElement = null;
}

document.querySelectorAll(".audit-trigger").forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    setNavOpen(false);
    setAuditModalOpen(true);
  });
});

auditModal?.querySelectorAll("[data-modal-close]").forEach((element) => {
  element.addEventListener("click", () => setAuditModalOpen(false));
});

if (auditModal && window.location.hash === "#auditoria-modal") {
  setAuditModalOpen(true);
}

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (document.body.classList.contains("nav-open")) {
    setNavOpen(false);
  }
  if (auditModal && !auditModal.hidden) {
    setAuditModalOpen(false);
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

function initContactForm(formId, statusId) {
  const form = document.getElementById(formId);
  if (!form || form.dataset.bound === "1") return;
  form.dataset.bound = "1";

  const formStatus = document.getElementById(statusId);
  const web = form.elements.namedItem("web");
  const contacto = form.elements.namedItem("contacto");
  const problema = form.elements.namedItem("problema");
  const isNewSite = form.dataset.formType === "new-site";

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (formStatus) formStatus.classList.add("is-visible");
    const subject = encodeURIComponent(isNewSite ? "Nueva web para TuWebazo" : "Auditoría web gratuita para TuWebazo");
    const body = encodeURIComponent(
      `Nombre: ${form.nombre.value}\nWeb actual: ${web.value}\nEmail o WhatsApp: ${contacto.value}\n\nPrincipal problema:\n${problema.value}`
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  });
}

observeReveals();
initContactForm("contact-form", "form-status");
initContactForm("audit-modal-form", "audit-modal-form-status");
