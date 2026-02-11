// Helpers
const $ = (sel) => document.querySelector(sel);

// Année auto dans le footer
$("#year").textContent = new Date().getFullYear();

// Menu mobile (toggle)
const menuBtn = $(".menu-btn");
const nav = $(".nav");

menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

// Fermer le menu quand on clique un lien (mobile)
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// Fake submit contact (démo)
const form = $("#contactForm");
const hint = $("#formHint");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = Object.fromEntries(new FormData(form).entries());

  // Ici tu connectes un backend (email / API / CRM).
  console.log("Contact form data:", data);

  hint.textContent = "Message envoyé (démo).";
  form.reset();

  // Efface le message après 3s
  window.setTimeout(() => {
    hint.textContent = "";
  }, 3000);
});
