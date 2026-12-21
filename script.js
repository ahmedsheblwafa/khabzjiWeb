const loader = document.getElementById("loader");
const nav = document.getElementById("nav");
const toggle = document.getElementById("navToggle");

window.addEventListener("load", () => {
  setTimeout(() => loader?.classList.add("is-gone"), 700);
});

const onScroll = () => {
  nav?.classList.toggle("is-solid", window.scrollY > 24);
};

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

toggle?.addEventListener("click", () => {
  nav?.classList.toggle("is-open");
});

document.querySelectorAll(".nav__links a").forEach((link) => {
  link.addEventListener("click", () => nav?.classList.remove("is-open"));
});

const revealTargets = document.querySelectorAll(
  ".quote__inner, .split__copy, .craft__intro, .chapter, .loaf-band__copy, .loaves__head, .card, .order__panel, .order__side"
);

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );
  revealTargets.forEach((el) => io.observe(el));
}

const video = document.querySelector(".hero video");
const mobileQuery = window.matchMedia("(max-width: 767px)");

console.log(mobileQuery.matches);
function updateVideo() {
  const source = mobileQuery.matches
    ? "assets/Ad2.mp4"
    : "assets/hero.mp4";

  if (video.dataset.currentSource !== source) {
    video.src = source;
    video.dataset.currentSource = source;
    video.load();
    video.play().catch(() => { });
  }
}

updateVideo();
video?.play().catch(() => { });
