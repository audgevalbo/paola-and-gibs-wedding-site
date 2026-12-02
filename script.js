const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");

function setMenu(open) {
  links.classList.toggle("open", open);
  toggle.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
}

toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.addEventListener("click", () => setMenu(false));

document
  .querySelectorAll(".detalles-subheading, .footer-section")
  .forEach((block) => {
    block.addEventListener("click", () => {
  block.classList.add("tilted");
  setTimeout(() => block.classList.remove("tilted"), 900);
});
  });