// CoreTech Task 6 - JS Interactivity
// Features included:
// 1) Smooth scrolling
// 2) Navbar active state (scroll spy)
// 3) Contact form validation
// 4) Modal popup
// 5) Reveal-on-scroll animations
// 6) Mobile nav toggle

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const navToggle = $("#navToggle");
const navMenu = $("#navMenu");
const navLinks = $$(".nav-link");
const modal = $("#modal");
const modalBackdrop = $("#modalBackdrop");
const openModalBtn = $("#openModalBtn");
const closeModalBtn = $("#closeModalBtn");
const modalOk = $("#modalOk");

const contactForm = $("#contactForm");
const formNote = $("#formNote");

$("#year").textContent = new Date().getFullYear();

// Mobile nav toggle
navToggle?.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile nav when link clicked + smooth scrolling
document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;

  const targetId = link.getAttribute("href");
  if (!targetId || targetId === "#") return;

  const section = document.querySelector(targetId);
  if (!section) return;

  e.preventDefault();
  section.scrollIntoView({ behavior: "smooth", block: "start" });

  // close mobile nav
  if (navMenu.classList.contains("open")) {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

// Scroll spy: active navbar link on scroll
const sections = ["#home", "#services", "#portfolio", "#contact"]
  .map((id) => document.querySelector(id))
  .filter(Boolean);

function setActiveLink() {
  const scrollPos = window.scrollY + 120;

  let currentId = "#home";
  for (const sec of sections) {
    if (sec.offsetTop <= scrollPos) currentId = `#${sec.id}`;
  }

  navLinks.forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === currentId);
  });
}
window.addEventListener("scroll", setActiveLink);
setActiveLink();

// Reveal on scroll animation
const revealEls = $$(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => revealObserver.observe(el));

// Modal controls
function openModal(title = "CoreTech Overview", text = "This is a demo modal popup feature.") {
  $("#modalTitle").textContent = title;
  $("#modalText").textContent = text;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

openModalBtn?.addEventListener("click", () => {
  openModal(
    "CoreTech Overview",
    "We build fast, responsive websites with modern UI and smooth interactions. This modal is one of the required JS features."
  );
});

closeModalBtn?.addEventListener("click", closeModal);
modalBackdrop?.addEventListener("click", closeModal);
modalOk?.addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("show")) closeModal();
});

// Portfolio buttons open modal
$$(".open-project").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.project || "Project Details";
    openModal(
      name,
      `${name} is a sample portfolio item. Replace content/images with your real projects if needed.`
    );
  });
});

// Form validation
function setError(fieldName, message) {
  const small = document.querySelector(`[data-error-for="${fieldName}"]`);
  if (small) small.textContent = message || "";
}

function isEmailValid(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  // reset
  formNote.textContent = "";
  ["name", "email", "subject", "message"].forEach((f) => setError(f, ""));

  const name = $("#name").value.trim();
  const email = $("#email").value.trim();
  const subject = $("#subject").value.trim();
  const message = $("#message").value.trim();

  let ok = true;

  if (name.length < 3) { setError("name", "Name must be at least 3 characters."); ok = false; }
  if (!isEmailValid(email)) { setError("email", "Enter a valid email address."); ok = false; }
  if (subject.length < 4) { setError("subject", "Subject must be at least 4 characters."); ok = false; }
  if (message.length < 10) { setError("message", "Message must be at least 10 characters."); ok = false; }

  if (!ok) {
    formNote.textContent = "Please fix the errors above.";
    return;
  }

  // demo success (no backend)
  contactForm.reset();
  formNote.textContent = "✅ Message sent successfully (demo). You can connect this to a backend later!";
});
