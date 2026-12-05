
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

    var KEY = "lux_intro_v1";
    var doc = document.documentElement;
    var stage = intro.querySelector("[data-orbit]");
    var closed = false;

    function finish() {
      if (closed) return;
      closed = true;
      intro.classList.add("is-out");
      doc.classList.remove("intro-pending");
      try {
        localStorage.setItem(KEY, "1");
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
