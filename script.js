/**
 * Lukas Tien — Portfolio interactions
 * Homepage: section highlighting, filters, expandable details
 * Case studies: mobile nav + header
 */

(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----- Case-study / legacy header ----- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var mobileNav = document.querySelector(".mobile-nav");

  if (header && toggle && mobileNav) {
    function setMenuOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      if (open) mobileNav.removeAttribute("hidden");
      else mobileNav.setAttribute("hidden", "");
    }

    toggle.addEventListener("click", function () {
      setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenuOpen(false);
    });
  }

  /* ----- Homepage only ----- */
  if (!document.body.classList.contains("home")) return;

  var navLinks = document.querySelectorAll(".sidebar-nav a");
  var sections = ["about", "projects", "experience"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      var active = link.getAttribute("data-nav") === id;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  function updateActiveFromScroll() {
    var marker = window.innerHeight * 0.28;
    var current = sections[0] ? sections[0].id : null;
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= marker) current = section.id;
    });
    if (current) setActive(current);
  }

  window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
  window.addEventListener("resize", updateActiveFromScroll);
  updateActiveFromScroll();

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setActive(link.getAttribute("data-nav"));
    });
  });

  /* Project filters */
  var filters = document.querySelectorAll(".filter");
  var cards = document.querySelectorAll(".project-card");
  var empty = document.querySelector(".filter-empty");

  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-filter");
      filters.forEach(function (other) {
        var on = other === button;
        other.classList.toggle("is-active", on);
        other.setAttribute("aria-pressed", String(on));
      });

      var shown = 0;
      cards.forEach(function (card) {
        var cats = (card.getAttribute("data-categories") || "").split(/\s+/);
        var match = value === "all" || cats.indexOf(value) !== -1;
        card.hidden = !match;
        if (match) shown += 1;
      });
      if (empty) empty.hidden = shown !== 0;
    });
  });

  /* Expand project details */
  document.querySelectorAll(".project-card .expand-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      var details = document.getElementById(button.getAttribute("aria-controls"));
      if (!details) return;
      var open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      button.textContent = open ? "Details" : "Hide details";
      details.hidden = open;
    });
  });

  /* Expand experience extras */
  document.querySelectorAll(".experience-item .expand-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      var extras = button.parentElement.querySelectorAll(".experience-more");
      var open = button.getAttribute("aria-expanded") === "true";
      extras.forEach(function (item) { item.hidden = open; });
      button.setAttribute("aria-expanded", String(!open));
      button.textContent = open ? "Show more" : "Show less";
    });
  });

  if (!reduceMotion) {
    document.querySelectorAll(".panel, .project-card, .experience-item").forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.animationDelay = Math.min(i * 30, 180) + "ms";
    });
  }
})();
