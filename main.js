// Smooth cursor-follow blob
const blob = document.querySelector(".cursor-blob");

let targetX = window.innerWidth / 2;
let targetY = window.innerHeight / 2;
let currentX = targetX;
let currentY = targetY;

// mouse move updates target positions
window.addEventListener("mousemove", (e) => {
  targetX = e.clientX;
  targetY = e.clientY;
});

// simple lerp for smooth movement
function animateBlob() {
  const ease = 0.12; // smaller = smoother/slower
  currentX += (targetX - currentX) * ease;
  currentY += (targetY - currentY) * ease;

  if (blob) {
    blob.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate3d(-50%, -50%, 0)`;
  }

  requestAnimationFrame(animateBlob);
}

if (blob) {
  animateBlob();
}

// Scroll reveal using IntersectionObserver
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // animate once
      }
    });
  },
  {
    threshold: 0.2,
  }
);

reveals.forEach((el) => observer.observe(el));

// Highlight active nav link based on body data-page
const body = document.body;
const page = body.getAttribute("data-page");
if (page) {
  const activeLink = document.querySelector(`.nav-links a[data-nav="${page}"]`);
  if (activeLink) {
    activeLink.classList.add("active-link");
  }
}

// Modal popup for project details (Work page)
const modal = document.getElementById("projectModal");
const modalBody = modal ? modal.querySelector(".modal-body") : null;
const modalClose = modal ? modal.querySelector(".modal-close") : null;
const modalBackdrop = modal ? modal.querySelector(".modal-backdrop") : null;

// Opens modal with content from hidden case-study article
function openProjectModal(targetId) {
  if (!modal || !modalBody) return;
  const template = document.getElementById(targetId);
  if (!template) return;

  // Clone the case-study content into modal
  modalBody.innerHTML = "";
  const clone = template.cloneNode(true);
  modalBody.appendChild(clone);

  modal.classList.add("visible");
  document.body.classList.add("modal-open");
}

function closeProjectModal() {
  if (!modal || !modalBody) return;
  modal.classList.remove("visible");
  document.body.classList.remove("modal-open");
  modalBody.innerHTML = "";
}

// Close handlers
if (modalClose) {
  modalClose.addEventListener("click", closeProjectModal);
}
if (modalBackdrop) {
  modalBackdrop.addEventListener("click", closeProjectModal);
}
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProjectModal();
  }
});

// Click on "Learn more" buttons
const caseLinks = document.querySelectorAll(".case-link");
caseLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("data-target");
    if (!targetId) return;
    e.preventDefault();
    openProjectModal(targetId);
  });
});

// Also open modal when clicking the entire project card
const projectCards = document.querySelectorAll(".project-card");
projectCards.forEach((card) => {
  card.addEventListener("click", (e) => {
    // avoid double firing when clicking the button (we handled button above)
    const isLink = e.target.closest(".case-link");
    if (isLink) return;

    const targetId = card.getAttribute("data-target");
    if (!targetId) return;
    openProjectModal(targetId);
  });
});


// Contact form - open mailto with filled body
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get("name") || "";
    const email = formData.get("email") || "";
    const message = formData.get("message") || "";

    // TODO: Replace this email with your real email
    const to = "tanzimulhasan.ux@gmail.com";


    const subject = encodeURIComponent(`New portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}
Email: ${email}

Message:
${message}`
    );

    const mailtoUrl = `mailto:${to}?subject=${subject}&body=${body}`;
    window.location.href = mailtoUrl;
  });
}

// -----------------------
// MOBILE NAV TOGGLE LOGIC
// -----------------------
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Close menu when clicking a link
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}
