(function () {
  "use strict";

  /* ---------- sticky header ---------- */
  var head = document.getElementById("siteHead");
  if (head) {
    var onScroll = function () {
      if (window.scrollY > 12) {
        head.classList.add("is-stuck");
      } else {
        head.classList.remove("is-stuck");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) {
      el.classList.add("is-in");
    });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------- mobile drawer ---------- */
  var burger = document.getElementById("burger");
  var drawer = document.getElementById("drawer");
  var drawerClose = document.getElementById("drawerClose");
  var lastFocus = null;

  function openDrawer() {
    if (!drawer || !burger) return;
    lastFocus = document.activeElement;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    burger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    if (drawerClose) drawerClose.focus();
  }

  function closeDrawer() {
    if (!drawer || !burger) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (burger && drawer) {
    burger.addEventListener("click", function () {
      if (drawer.classList.contains("is-open")) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);

  if (drawer) {
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer && drawer.classList.contains("is-open")) {
      closeDrawer();
    }
  });

  /* ---------- loan calculator ---------- */
  var amount = document.getElementById("amount");
  var term = document.getElementById("term");
  var amountOut = document.getElementById("amountOut");
  var termOut = document.getElementById("termOut");
  var termEcho = document.getElementById("termEcho");
  var totalOut = document.getElementById("totalOut");
  var overOut = document.getElementById("overOut");

  var RATE = 0.006;
  var nbsp = "\u00A0";

  function fmt(value) {
    return Math.round(value)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, nbsp);
  }

  function paintTrack(input) {
    var min = parseFloat(input.min);
    var max = parseFloat(input.max);
    var val = parseFloat(input.value);
    var p = ((val - min) / (max - min)) * 100;
    input.style.setProperty("--p", p.toFixed(2) + "%");
  }

  function pluralDays(n) {
    var mod10 = n % 10;
    var mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return "день";
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return "дня";
    return "дней";
  }

  function recalc() {
    if (!amount || !term) return;
    var sum = parseFloat(amount.value);
    var days = parseInt(term.value, 10);
    var over = sum * RATE * days;
    var total = sum + over;

    if (amountOut) amountOut.innerHTML = "<b>" + fmt(sum) + "</b>" + nbsp + "₽";
    if (termOut) {
      termOut.innerHTML = "<b>" + days + "</b>" + nbsp + pluralDays(days);
    }
    if (termEcho) termEcho.textContent = days + nbsp + pluralDays(days);
    if (totalOut) totalOut.textContent = fmt(total);
    if (overOut) overOut.textContent = fmt(over);

    paintTrack(amount);
    paintTrack(term);
  }

  if (amount && term) {
    amount.addEventListener("input", recalc);
    term.addEventListener("input", recalc);
    recalc();
  }

  /* ---------- single-open FAQ ---------- */
  var faqItems = document.querySelectorAll("details.faq__item");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item && other.open) other.open = false;
      });
    });
  });

  /* ---------- anchor offset for sticky header ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 92;
      window.scrollTo({ top: top, behavior: reduce ? "auto" : "smooth" });
      if (history.replaceState) history.replaceState(null, "", id);
    });
  });
  /* ---------- demo callback form ---------- */
  var form = document.querySelector(".form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.checkValidity && !form.checkValidity()) {
        form.reportValidity();
        return;
      }
      form.classList.add("is-sent");
      var ok = form.querySelector(".form__ok");
      if (ok) {
        ok.setAttribute("tabindex", "-1");
        ok.focus();
      }
    });
  }
})();
