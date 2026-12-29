// Portfolio interactions: typing effect, footer year and scroll-reveal animations.

(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // --- Typing effect -------------------------------------------------------
  var roles = [
    "data dashboards 📊",
    "ETL pipelines 🔧",
    "semantic matching tools 🤖",
    "BI reports 📈"
  ];
  var typingEl = document.getElementById("typing");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (typingEl && reduceMotion) {
    typingEl.textContent = roles[0];
  } else if (typingEl) {
    var roleIndex = 0;
    var charIndex = 0;
    var deleting = false;

    var tick = function () {
      var current = roles[roleIndex];
      charIndex += deleting ? -1 : 1;
      typingEl.textContent = current.slice(0, charIndex);

      var delay = deleting ? 42 : 82;
      if (!deleting && charIndex === current.length) {
        delay = 1700;
        deleting = true;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 380;
      }
      window.setTimeout(tick, delay);
    };

    tick();
  }

  // --- Scroll-reveal -------------------------------------------------------
  var revealEls = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealEls.forEach(function (el) {
      el.classList.add("visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach(function (el) {
    observer.observe(el);
  });
})();
