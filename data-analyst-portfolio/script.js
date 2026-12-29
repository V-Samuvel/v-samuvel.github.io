const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

// Replace these placeholders with your real public contact/profile details.
const profile = {
  name: "Samuvel V",
  email: "vsamuvel0504@gmail.com",
  linkedin: "https://www.linkedin.com/",
  github: "https://github.com/"
};
document.querySelectorAll("[data-name]").forEach(el => el.textContent = profile.name);
document.querySelectorAll("[data-email]").forEach(el => el.textContent = profile.email);
document.querySelectorAll("[data-email-link]").forEach(el => el.href = `mailto:${profile.email}`);
document.querySelector("[data-linkedin]")?.setAttribute("href", profile.linkedin);
document.querySelector("[data-github]")?.setAttribute("href", profile.github);
