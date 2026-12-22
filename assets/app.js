(function () {
  "use strict";

  /*
   * Page content is prerendered into index.html by scripts/prerender.js
   * (source: assets/site-data.js). This file only handles interactions.
   */

  function mailto(email, subject, body) {
    var href = "mailto:" + email + "?subject=" + encodeURIComponent(subject || "Project inquiry");
    if (body) href += "&body=" + encodeURIComponent(body);
    return href;
  }

  /* ---------- Year ---------- */
  var yEl = document.getElementById("y");
  if (yEl) yEl.textContent = new Date().getFullYear();

  /* ---------- Theme ---------- */
  var root = document.documentElement;
  var KEY = "ts-theme";
  var stored = null;
  try {
    stored = localStorage.getItem(KEY);
  } catch (e) {}
  if (stored === "dark" || stored === "light") {
    root.setAttribute("data-theme", stored);
  } else {
    root.setAttribute("data-theme", "dark");
  }
  var themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem(KEY, next);
      } catch (e) {}
    });
  }

  /* ---------- Sticky header ---------- */
  var header = document.getElementById("site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 16);
  }
  /* Back-to-top button: shown once the visitor has scrolled past the hero */
  var toTop = document.getElementById("toTop");
  if (toTop) {
    var toggleTop = function () { toTop.classList.toggle("is-visible", window.scrollY > 600); };
    window.addEventListener("scroll", toggleTop, { passive: true });
    toggleTop();
    toTop.addEventListener("click", function (e) {
      e.preventDefault();
      var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
      // Move keyboard focus back to the start of the page
      var start = document.getElementById("main");
      if (start) { start.setAttribute("tabindex", "-1"); start.focus({ preventScroll: true }); }
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.getElementById("menuToggle");
  var navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Accordion ---------- */
  var accordion = document.getElementById("wpAccordion");
  var accBtn = document.getElementById("wpAccBtn");
  var accBody = document.getElementById("wpAccBody");
  if (accordion && accBtn && accBody) {
    accBody.setAttribute("hidden", "");
    accBtn.addEventListener("click", function () {
      var isOpen = accordion.classList.toggle("open");
      accBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      if (isOpen) {
        accBody.removeAttribute("hidden");
        accBody.style.maxHeight = accBody.scrollHeight + "px";
      } else {
        accBody.style.maxHeight = "0px";
        window.setTimeout(function () {
          if (!accordion.classList.contains("open")) {
            accBody.setAttribute("hidden", "");
          }
        }, 500);
      }
    });
    window.addEventListener("resize", function () {
      if (accordion.classList.contains("open")) {
        accBody.style.maxHeight = accBody.scrollHeight + "px";
      }
    });
  }

  /* ---------- Inquiry form → email via FormSubmit (static hosting has no mail server) ---------- */
  var form = document.getElementById("inquiryForm");
  var formNote = document.getElementById("inquiryNote");
  if (form) {
    var submitBtn = form.querySelector('button[type="submit"]');
    var setNote = function (text, kind, fallbackHref) {
      if (!formNote) return;
      formNote.className = "form-note form-note--" + kind;
      formNote.textContent = text;
      if (fallbackHref) {
        var a = document.createElement("a");
        a.href = fallbackHref;
        a.textContent = "send it from your email app";
        formNote.appendChild(document.createTextNode(" You can also "));
        formNote.appendChild(a);
        formNote.appendChild(document.createTextNode("."));
      }
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = function (n) { return ((form.elements.namedItem(n) || {}).value || "").trim(); };
      var name = val("name");
      var fromEmail = val("email");
      var service = val("service") || "General inquiry";
      var message = val("message");
      var to = form.getAttribute("data-email");

      if (!name || !fromEmail || !message) {
        setNote("Please fill in name, email, and a short project description.", "error");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fromEmail)) {
        setNote("Please enter a valid email address.", "error");
        return;
      }
      if (val("_honey")) return; // bot filled the hidden field

      var subject = service + " — project inquiry from " + name;
      var fallback = mailto(to, subject, "Name: " + name + "\nEmail: " + fromEmail + "\nService: " + service + "\n\n" + message);

      if (!window.fetch) {
        form.submit(); // plain POST to FormSubmit
        return;
      }

      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Sending…"; }
      setNote("Sending your inquiry…", "ok");

      fetch("https://formsubmit.co/ajax/" + to, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: name,
          email: fromEmail,
          service: service,
          message: message,
          _subject: subject,
          _replyto: fromEmail,
          _template: "table",
          _captcha: "false"
        })
      })
        .then(function (r) { return r.json().catch(function () { return {}; }); })
        .then(function (data) {
          if (data && String(data.success) === "true") {
            form.reset();
            setNote("Thanks — your inquiry has been sent. I'll reply by email.", "ok");
          } else {
            setNote("The message could not be sent right now.", "error", fallback);
          }
        })
        .catch(function () {
          setNote("The message could not be sent (network error).", "error", fallback);
        })
        .then(function () {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Send inquiry"; }
        });
    });
  }

  /* ---------- Diagrams: animate only while on screen ---------- */
  var diagrams = document.querySelectorAll(".diagram");
  if (diagrams.length && "IntersectionObserver" in window) {
    var dio = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          e.target.classList.toggle("is-live", e.isIntersecting);
        });
      },
      { threshold: 0.25 }
    );
    diagrams.forEach(function (d) {
      dio.observe(d);
    });
  }

  /* ---------- Print: expose collapsed content, then restore ---------- */
  var openedForPrint = [];
  window.addEventListener("beforeprint", function () {
    openedForPrint = [];
    document.querySelectorAll("details:not([open])").forEach(function (d) {
      d.setAttribute("open", "");
      openedForPrint.push(d);
    });
    if (accBody && accBody.hasAttribute("hidden")) {
      accBody.removeAttribute("hidden");
      openedForPrint.push(accBody);
    }
  });
  window.addEventListener("afterprint", function () {
    openedForPrint.forEach(function (el) {
      if (el === accBody) {
        if (!accordion.classList.contains("open")) el.setAttribute("hidden", "");
      } else {
        el.removeAttribute("open");
      }
    });
    openedForPrint = [];
  });

  /* ---------- Reveal on scroll ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      // threshold 0: tall sections (e.g. projects on a phone) can never be 8% visible at once
      { rootMargin: "0px 0px -8% 0px", threshold: 0 }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      io.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("visible");
    });
  }
})();
