const nav = document.querySelector(".nav-bar");
const hero = document.querySelector(".hero-section");

const observer = new IntersectionObserver(
  ([entry]) => nav.classList.toggle("nav-alt", entry.isIntersecting),
  { rootMargin: "0px 0px -90% 0px" }
);

observer.observe(hero);