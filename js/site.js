/* Apparition des sections au defilement : elles glissent depuis le bord gauche de l'ecran. */
document.addEventListener("DOMContentLoaded", function () {
  var els = document.querySelectorAll(".section");
  if (!("IntersectionObserver" in window)) {
    els.forEach(function (el) { el.classList.add("visible"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  els.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
});
