const PHONE_INTL = "919636788540";

// Footer year
const yearEl = document.getElementById("currentYear");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Service category filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const serviceCards = document.querySelectorAll(".service-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    serviceCards.forEach((card) => {
      const category = card.dataset.category;
      const shouldShow = filter === "all" || category === filter;
      card.hidden = !shouldShow;
    });
  });
});

// Pre-select service when clicking quick links or service cards
const serviceSelect = document.getElementById("serviceSelect");
const contactSection = document.getElementById("contact");
const bookingForm = document.getElementById("bookingForm");
const formSuccess = document.getElementById("formSuccess");
const formError = document.getElementById("formError");

function selectServiceAndScroll(serviceName) {
  if (serviceSelect && serviceName) {
    const matchingOption = Array.from(serviceSelect.options).find(
      (opt) => opt.value === serviceName
    );
    if (matchingOption) {
      serviceSelect.value = serviceName;
    }
  }

  if (bookingForm && formSuccess) {
    bookingForm.hidden = false;
    formSuccess.hidden = true;
  }

  if (contactSection) {
    contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const nameInput = document.getElementById("customerName");
  if (nameInput) {
    setTimeout(() => nameInput.focus(), 450);
  }
}

document.querySelectorAll("[data-service]").forEach((el) => {
  el.addEventListener("click", (e) => {
    const serviceName = el.dataset.service;
    if (el.tagName === "A") {
      e.preventDefault();
    }
    selectServiceAndScroll(serviceName);
  });
});

// FAQ accordion
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const questionBtn = item.querySelector(".faq-question");
  if (!questionBtn) return;

  questionBtn.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    faqItems.forEach((other) => {
      other.classList.remove("open");
      const otherBtn = other.querySelector(".faq-question");
      if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
    });

    if (!isOpen) {
      item.classList.add("open");
      questionBtn.setAttribute("aria-expanded", "true");
    }
  });
});

// Booking form validation & WhatsApp link builder (front-end only)
const waSendLink = document.getElementById("waSendLink");
const successText = document.getElementById("successText");
const resetFormBtn = document.getElementById("resetFormBtn");

if (bookingForm) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const rawPhone = document.getElementById("customerPhone").value.trim();
    const digitsOnly = rawPhone.replace(/\D/g, "");
    const service = serviceSelect ? serviceSelect.value : "";
    const area = document.getElementById("customerArea").value.trim();
    const details = document.getElementById("problemDetails").value.trim();

    if (!name) {
      showError("Please enter your name.");
      return;
    }

    if (digitsOnly.length < 10) {
      showError("Please enter a valid 10-digit phone number.");
      return;
    }

    if (!service) {
      showError("Please select the service you need.");
      return;
    }

    hideError();

    const lines = [
      "Hello Bharti Service, I would like to book a repair.",
      `Name: ${name}`,
      `Phone: ${rawPhone}`,
      `Service: ${service}`,
    ];

    if (area) lines.push(`Area/Address: ${area}`);
    if (details) lines.push(`Problem: ${details}`);

    const message = encodeURIComponent(lines.join("\n"));
    const waUrl = `https://wa.me/${PHONE_INTL}?text=${message}`;

    if (waSendLink) {
      waSendLink.href = waUrl;
    }

    if (successText) {
      successText.textContent = `Thanks, ${name}! Tap below to send your "${service}" request directly on WhatsApp.`;
    }

    bookingForm.hidden = true;
    if (formSuccess) {
      formSuccess.hidden = false;
    }
  });
}

if (resetFormBtn && bookingForm && formSuccess) {
  resetFormBtn.addEventListener("click", () => {
    bookingForm.reset();
    hideError();
    formSuccess.hidden = true;
    bookingForm.hidden = false;
  });
}

function showError(msg) {
  if (!formError) return;
  formError.textContent = msg;
  formError.hidden = false;
}

function hideError() {
  if (!formError) return;
  formError.textContent = "";
  formError.hidden = true;
}
