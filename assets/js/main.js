(function () {
  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".nav__toggle");
  var links = document.querySelector(".nav__links");

  document.getElementById("year").textContent = new Date().getFullYear();

  // Nav background on scroll
  function onScroll() { nav.classList.toggle("is-scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("is-open");
    nav.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      links.classList.remove("is-open");
      nav.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  if (!("IntersectionObserver" in window)) return;

  // Reveal on scroll
  var revealEls = document.querySelectorAll(".section__title, .card, .stat, .section__lead, .about > div");
  var revealObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); revealObs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(function (el) { el.classList.add("reveal"); revealObs.observe(el); });

  // Animated counters
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function render(el, v) { el.textContent = (el.dataset.prefix || "") + v + (el.dataset.suffix || ""); }
  var countObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, target = +el.dataset.target;
      countObs.unobserve(el);
      if (reduce) { render(el, target); return; }
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / 1400, 1);
        render(el, Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll(".stat__num").forEach(function (el) { countObs.observe(el); });

  // Active nav link
  var sections = document.querySelectorAll("main section[id]");
  var navObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.querySelectorAll("a").forEach(function (a) {
        a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id);
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(function (s) { navObs.observe(s); });
})();
