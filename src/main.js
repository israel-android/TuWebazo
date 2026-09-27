document.documentElement.classList.add("js-reveal");

const menuToggle = document.querySelector(".menu-toggle");
const navBackdrop = document.querySelector(".nav-backdrop");
const auditModal = document.getElementById("audit-modal");
const contactModal = document.getElementById("contact-modal");
const contactEmail = "info@tuwebazo.com";
const yearEl = document.getElementById("year");
let lastFocusedElement = null;
let activeModal = null;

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
  const legacyAuditLink = event.target.closest('a[href="/#auditoria"]');
  if (legacyAuditLink && !auditModal) {
    event.preventDefault();
    window.location.href = "/#auditoria-modal";
    return;
  }

  const legacyContactLink = event.target.closest('a[href="/#contacto"]');
  if (legacyContactLink && !contactModal) {
    event.preventDefault();
    window.location.href = "/#contacto-modal";
    return;
  }

  const link = event.target.closest(".nav a");
  if (!link) return;
  setNavOpen(false);
});

function setModalOpen(modal, open) {
  if (!modal) return;

  if (open) {
    lastFocusedElement = document.activeElement;
    activeModal = modal;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    window.requestAnimationFrame(() => {
      modal.querySelector("input")?.focus();
    });
    return;
  }

  modal.hidden = true;
  if (activeModal === modal) activeModal = null;
  if (!activeModal) document.body.classList.remove("modal-open");
  lastFocusedElement?.focus();
  lastFocusedElement = null;
}

function setAuditModalOpen(open) {
  setModalOpen(auditModal, open);
}

function setContactModalOpen(open) {
  setModalOpen(contactModal, open);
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

document.querySelectorAll(".contact-trigger").forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    setNavOpen(false);
    setContactModalOpen(true);
  });
});

contactModal?.querySelectorAll("[data-contact-modal-close]").forEach((element) => {
  element.addEventListener("click", () => setContactModalOpen(false));
});

if (auditModal && window.location.hash === "#auditoria-modal") {
  setAuditModalOpen(true);
}

if (contactModal && window.location.hash === "#contacto-modal") {
  setContactModalOpen(true);
}

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (document.body.classList.contains("nav-open")) {
    setNavOpen(false);
  }
  if (activeModal) {
    setModalOpen(activeModal, false);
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
  const isCompact = form.dataset.compact === "true";

  if (isCompact && contacto) {
    contacto.addEventListener("input", () => {
      const digits = contacto.value.replace(/\D/g, "").slice(0, 9);
      contacto.value = digits && !/^[67]/.test(digits) ? "" : digits;
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (formStatus) formStatus.classList.add("is-visible");
    const subject = encodeURIComponent(isNewSite ? "Nueva web para TuWebazo" : "Auditoría web gratuita para TuWebazo");
    const problemLabel = isNewSite ? "Qué necesitas" : "Principal problema";
    const details = isCompact
      ? `Nombre: ${form.nombre.value}\nTeléfono: ${contacto.value}`
      : `Nombre: ${form.nombre.value}\nWeb actual: ${web?.value || "No indicada"}\nEmail o WhatsApp: ${contacto.value}\n\n${problemLabel}:\n${problema?.value || "Pendiente de concretar"}`;
    const body = encodeURIComponent(
      details
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  });
}

observeReveals();
initContactForm("audit-modal-form", "audit-modal-form-status");
initContactForm("contact-modal-form", "contact-modal-form-status");
initContactForm("hero-contact-form", "hero-contact-form-status");
