(function () {
  "use strict";

  /* ---------- sticky header ---------- */
  var head = document.getElementById("siteHead");
  if (head) {
    var onScroll = function () {
      var y = window.scrollY;
      if (y > 56) {
        head.classList.add("is-stuck");
      } else if (y < 16) {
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
  var tariff = document.getElementById("tariff");
  var rateOut = document.getElementById("rateOut");
  var amountOut = document.getElementById("amountOut");
  var termOut = document.getElementById("termOut");
  var termEcho = document.getElementById("termEcho");
  var totalOut = document.getElementById("totalOut");
  var overOut = document.getElementById("overOut");

  var DEFAULT_RATE = 0.8;
  var nbsp = "\u00A0";

  function currentRate() {
    var value = tariff ? parseFloat(tariff.value) : NaN;
    return isNaN(value) ? DEFAULT_RATE : value;
  }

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
    var rate = currentRate() / 100;
    var paidDays = Math.max(0, days - 1);
    var over = sum * rate * paidDays;
    var total = sum + over;

    if (rateOut) {
      rateOut.textContent =
        currentRate().toString().replace(".", ",") + nbsp + "% в день";
    }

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
    if (tariff) tariff.addEventListener("change", recalc);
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

  /* ---------- orbit scene: cartoon rocket around the ball ---------- */
  (function () {
    var scenes = document.querySelectorAll("[data-orbit]");

    function init(scene) {
      var rocket = scene.querySelector(".orbit__rocket");
      if (!rocket) return null;

      var TILT = (-14 * Math.PI) / 180;
      var ct = Math.cos(TILT);
      var st = Math.sin(TILT);
      var CX = 0.5;
      var CY = 0.5375;
      var RX = 0.42;
      var RY = 0.19;
      var period = parseFloat(scene.getAttribute("data-speed")) || 16000;
      var speed = (Math.PI * 2) / period;

      var w = 0;
      var h = 0;
      var angle = -0.8;
      var raf = 0;
      var last = 0;
      var running = false;

      function measure() {
        w = scene.clientWidth;
        h = scene.clientHeight;
      }

      function place(a) {
        if (!w || !h) return;
        var cx = w * CX;
        var cy = h * CY;
        var rx = w * RX;
        var ry = w * RY;

        var lx = rx * Math.cos(a);
        var ly = ry * Math.sin(a);
        var x = cx + lx * ct - ly * st;
        var y = cy + lx * st + ly * ct;

        var dxl = -rx * Math.sin(a);
        var dyl = ry * Math.cos(a);
        var dx = dxl * ct - dyl * st;
        var dy = dxl * st + dyl * ct;
        var deg = (Math.atan2(dy, dx) * 180) / Math.PI;

        var depth = ly / ry;
        var k = (depth + 1) / 2;
        var scale = 0.78 + 0.28 * k;
        var wob = reduce ? 0 : Math.sin(a * 3.1) * 3.2;

        rocket.style.transform =
          "translate(-50%,-50%) translate(" +
          (x - cx).toFixed(2) +
          "px," +
          (y - cy).toFixed(2) +
          "px) rotate(" +
          (deg + wob).toFixed(2) +
          "deg) scale(" +
          scale.toFixed(3) +
          ")";
        rocket.style.zIndex = depth > 0 ? "5" : "2";
        rocket.style.opacity = (0.72 + 0.28 * k).toFixed(2);
      }

      function frame(ts) {
        if (!last) last = ts;
        var dt = Math.min(ts - last, 64);
        last = ts;
        angle += speed * dt;
        if (angle > Math.PI * 2) angle -= Math.PI * 2;
        place(angle);
        raf = window.requestAnimationFrame(frame);
      }

      function start() {
        if (running || reduce) return;
        running = true;
        last = 0;
        raf = window.requestAnimationFrame(frame);
      }

      function stop() {
        running = false;
        if (raf) window.cancelAnimationFrame(raf);
        raf = 0;
      }

      measure();
      place(angle);

      window.addEventListener("resize", function () {
        measure();
        place(angle);
      });

      if (reduce) {
        place(1.2);
        scene.__orbit = { start: function () {}, stop: stop };
        return scene.__orbit;
      }

      if ("IntersectionObserver" in window) {
        new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                start();
              } else {
                stop();
              }
            });
          },
          { rootMargin: "140px" }
        ).observe(scene);
      } else {
        start();
      }

      document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
          stop();
        } else {
          start();
        }
      });

      scene.__orbit = { start: start, stop: stop };
      return scene.__orbit;
    }

    Array.prototype.forEach.call(scenes, init);
  })();

  /* ---------- first-visit intro ---------- */
  (function () {
    var intro = document.getElementById("intro");
    if (!intro) return;

    var KEY = "lux_intro_seen";
    var doc = document.documentElement;
    var stage = intro.querySelector("[data-orbit]");
    var closed = false;

    function finish() {
      if (closed) return;
      closed = true;
      intro.classList.add("is-out");
      doc.classList.remove("intro-pending");
      try {
        sessionStorage.setItem(KEY, "1");
      } catch (e) {}
      window.setTimeout(function () {
        if (stage && stage.__orbit) stage.__orbit.stop();
        if (intro.parentNode) intro.parentNode.removeChild(intro);
      }, 900);
    }

    if (!doc.classList.contains("intro-pending")) {
      if (intro.parentNode) intro.parentNode.removeChild(intro);
      return;
    }

    if (stage && stage.__orbit) stage.__orbit.start();

    window.setTimeout(finish, 3000);
    intro.addEventListener("click", finish);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") finish();
    });
  })();

})();
