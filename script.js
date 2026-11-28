// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Fade sections in as they scroll into view
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Typing effect in the hero terminal
const out = document.querySelector(".t-out");
const text = out.dataset.type;
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce) {
  out.textContent = text;
} else {
  let i = 0;
  setTimeout(function type() {
    out.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(type, 45 + Math.random() * 50);
  }, 900);
}

// Darken the nav once the page scrolls
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
