/* ==========================================================
   ELENA • Atelier — logică frontend (fără dependențe)
   ========================================================== */
(function () {
  "use strict";

  var CFG = window.ATELIER_CONFIG || {};
  var DATA = window.ATELIER_DATA || { lookbook: [], pasi: [] };
  var root = document.documentElement;
  root.classList.add("js");

  /* ---------- utilitare ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function waLink(text) {
    return "https://wa.me/" + encodeURIComponent(CFG.whatsapp || "") + "?text=" + encodeURIComponent(text || "");
  }
  function pad(n) { return n < 10 ? "0" + n : String(n); }

  /* ---------- lookbook ---------- */
  function renderLookbook() {
    var grid = $("[data-lookbook]");
    if (!grid) return;
    var html = DATA.lookbook.map(function (p, i) {
      var item =
        '<article class="look" id="piesa-' + esc(p.id) + '">' +
          '<div class="look__frame"' + (p.raport ? ' style="--ar: ' + esc(p.raport) + '"' : "") + ">" +
            '<img src="' + esc(p.imagine) + '" alt="' + esc(p.alt) + '" width="' + p.latime + '" height="' + p.inaltime + '" loading="lazy" decoding="async">' +
          "</div>" +
          '<div class="look__body">' +
            '<p class="look__cat">' + esc(p.categorie) + "</p>" +
            '<h3 class="look__name">' + esc(p.nume) + "</h3>" +
            '<p class="look__material">' + esc(p.material) + "</p>" +
            '<p class="look__note">' + esc(p.nota) + "</p>" +
            '<a class="link-line look__cta" target="_blank" rel="noopener" href="' + esc(waLink(CFG.mesaje.piesa(p.nume))) + '">' +
              'Solicită detalii pe WhatsApp<span class="sr-only"> despre ' + esc(p.nume) + "</span>" +
            "</a>" +
          "</div>" +
        "</article>";
      if (i === DATA.lookbook.length - 1) {
        item +=
          '<div class="lookbook__quote">' +
            "<blockquote>Nu există două piese identice, pentru că nu există două femei identice.</blockquote>" +
            "<p>Fiecare creație pornește de la măsurile tale și de la felul în care vrei să te simți purtând-o.</p>" +
          "</div>";
      }
      return item;
    }).join("");
    grid.innerHTML = html;
  }

  /* ---------- pași ---------- */
  function renderSteps() {
    var list = $("[data-steps]");
    if (!list) return;
    list.innerHTML = DATA.pasi.map(function (s, i) {
      return (
        '<li class="step">' +
          '<span class="step__num" aria-hidden="true">' + pad(i + 1) + "</span>" +
          '<h3 class="step__title">' + esc(s.titlu) + "</h3>" +
          '<p class="step__text">' + esc(s.text) + "</p>" +
        "</li>"
      );
    }).join("");
  }

  /* ---------- date din config ---------- */
  function renderConfig() {
    $$("[data-wa]").forEach(function (a) {
      var key = a.getAttribute("data-wa");
      var msg = CFG.mesaje && typeof CFG.mesaje[key] === "string" ? CFG.mesaje[key] : "";
      a.href = waLink(msg);
      a.target = "_blank";
      a.rel = "noopener";
    });

    var prog = $("[data-program]");
    if (prog && CFG.program) {
      prog.innerHTML = CFG.program.map(function (p) {
        return "<li><span>" + esc(p.zile) + "</span><span>" + esc(p.ore) + "</span></li>";
      }).join("");
    }

    var adr = $("[data-adresa]");
    if (adr && CFG.adresa) adr.innerHTML = esc(CFG.adresa.linie1) + "<br>" + esc(CFG.adresa.oras);
    var maps = $("[data-maps]");
    if (maps && CFG.adresa) maps.href = CFG.adresa.mapsUrl;

    $$("[data-instagram]").forEach(function (a) {
      if (CFG.instagram) {
        a.href = CFG.instagram.url;
        a.setAttribute("aria-label", "Instagram " + CFG.instagram.utilizator);
      }
    });
    var tel = $("[data-telefon]");
    if (tel && CFG.telefonAfisat) tel.textContent = "WhatsApp " + CFG.telefonAfisat;

    var y = $("[data-year]");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- temă zi / seară ---------- */
  function initTheme() {
    var btn = $("[data-theme-toggle]");
    var label = $("[data-theme-label]");
    if (!btn) return;
    function sync() {
      var dark = root.getAttribute("data-theme") === "dark";
      label.textContent = dark ? "Zi" : "Seară";
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      var meta = document.querySelectorAll('meta[name="theme-color"]');
      meta.forEach(function (m) { m.setAttribute("content", dark ? "#12100F" : "#FAF7F2"); });
    }
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("elena-tema", next); } catch (e) {}
      sync();
    });
    sync();
  }

  /* ---------- header & meniu mobil ---------- */
  function initHeader() {
    var header = $(".header");
    var toggle = $("[data-menu-toggle]");
    var nav = $("#nav");

    function setH() { root.style.setProperty("--header-h", header.offsetHeight + "px"); }
    setH();
    window.addEventListener("resize", setH, { passive: true });

    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
        ticking = false;
      });
    }, { passive: true });

    function close() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("has-drawer");
    }
    toggle.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("has-drawer", open);
    });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { close(); toggle.focus(); }
    });

    /* link activ în funcție de secțiune */
    if ("IntersectionObserver" in window) {
      var links = $$(".nav__list a");
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (l) {
            l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id);
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      ["creatii", "poveste", "cum-lucram", "programare"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) io.observe(el);
      });
    }
  }

  /* ---------- bara de jos pe mobil ---------- */
  function initMobileBar() {
    var bar = $("[data-mobile-bar]");
    var hero = $(".hero__cta");
    var invite = $("#programare");
    if (!bar || !("IntersectionObserver" in window)) { if (bar) bar.classList.add("is-visible"); return; }
    var heroVisible = true, inviteVisible = false;
    function update() { bar.classList.toggle("is-visible", !heroVisible && !inviteVisible); }
    new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; update(); }).observe(hero);
    new IntersectionObserver(function (e) { inviteVisible = e[0].isIntersecting; update(); }, { threshold: 0.25 }).observe(invite);
  }

  /* ---------- drawer retușuri ---------- */
  function initDrawer() {
    var dlg = $("#retusuri");
    var opener = $("[data-drawer-open]");
    if (!dlg || !opener) return;
    var supports = typeof dlg.showModal === "function";

    function open() {
      if (supports) dlg.showModal(); else dlg.setAttribute("open", "");
      document.body.classList.add("has-drawer");
      requestAnimationFrame(function () { requestAnimationFrame(function () { dlg.classList.add("is-open"); }); });
      var c = $("[data-drawer-close]", dlg);
      if (c) c.focus();
    }
    function close() {
      dlg.classList.remove("is-open");
      document.body.classList.remove("has-drawer");
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setTimeout(function () {
        if (supports) dlg.close(); else dlg.removeAttribute("open");
        opener.focus();
      }, reduce ? 0 : 320);
    }
    opener.addEventListener("click", open);
    $("[data-drawer-close]", dlg).addEventListener("click", close);
    dlg.addEventListener("cancel", function (e) { e.preventDefault(); close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });
  }

  /* ---------- scroll-reveal editorial ---------- */
  function initReveal() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return; // fallback: totul rămâne vizibil

    var STAGGER = 130; // ms între elementele care apar împreună
    var groups = [
      // [selector, tip]
      [".section__head > div > *, .section__head > :not(div)", "rv-text"],
      [".look", "rv-card"],
      [".lookbook__quote > *", "rv-text"],
      [".story__main, .story__detail", "rv-media"],
      [".story__text > *, .prose > p", "rv-text"],
      [".step", "rv-text"],
      [".invite__lead > *", "rv-text"],
      [".info-block", "rv-text"],
      [".footer__inner > *, .footer__base", "rv-text"]
    ];

    var targets = [];
    groups.forEach(function (g) {
      $$(g[0]).forEach(function (el) {
        if (el.classList.contains("prose")) return; // paragrafele ei se animă individual
        el.classList.add(g[1]);
        targets.push(el);
      });
    });
    if (!targets.length) return;

    function show(el, delay) {
      el.style.setProperty("--rv-delay", delay + "ms");
      el.classList.add("is-visible");
      // după intrare, curățăm întârzierea ca hover-ul să răspundă imediat
      setTimeout(function () {
        el.style.removeProperty("--rv-delay");
        el.classList.add("rv-done");
      }, delay + 1500);
    }

    var io = new IntersectionObserver(function (entries) {
      var batch = entries
        .filter(function (e) { return e.isIntersecting; })
        .sort(function (a, b) {
          var ra = a.boundingClientRect, rb = b.boundingClientRect;
          return (ra.top - rb.top) || (ra.left - rb.left);
        });
      batch.forEach(function (e, i) {
        show(e.target, i * STAGGER);
        io.unobserve(e.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -4% 0px" });

    root.classList.add("rv-ready");
    targets.forEach(function (el) { io.observe(el); });

    // plasă de siguranță: nimic nu rămâne invizibil (print, salt la ancoră etc.)
    function revealAll() {
      targets.forEach(function (el) { el.classList.add("is-visible", "rv-done"); io.unobserve(el); });
    }
    window.addEventListener("beforeprint", revealAll);

    // verificare de rezervă, independentă de observer (dispozitive lente, tab-uri
    // în fundal, salturi la ancoră): după ce derularea se oprește, tot ce e deja
    // în ecran sau deasupra lui apare, în ordine, cu același decalaj
    var sweepTimer = null;
    function sweep() {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      var due = targets.filter(function (el) {
        if (el.classList.contains("is-visible")) return false;
        return el.getBoundingClientRect().top < vh * 0.92;
      });
      due.sort(function (a, b) { return a.getBoundingClientRect().top - b.getBoundingClientRect().top; });
      due.forEach(function (el, i) {
        var above = el.getBoundingClientRect().bottom < 0;
        show(el, above ? 0 : i * STAGGER);
        io.unobserve(el);
      });
      if (targets.every(function (el) { return el.classList.contains("is-visible"); })) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
    }
    function onScroll() {
      clearTimeout(sweepTimer);
      sweepTimer = setTimeout(sweep, 180);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    setTimeout(sweep, 1200);
  }

  /* ---------- pornire ---------- */
  renderLookbook();
  renderSteps();
  renderConfig();
  initTheme();
  initHeader();
  initMobileBar();
  initDrawer();
  initReveal();

  var heroImg = $(".hero__frame img");
  function loaded() { requestAnimationFrame(function () { root.classList.add("is-loaded"); }); }
  if (!heroImg || heroImg.complete) loaded();
  else { heroImg.addEventListener("load", loaded); heroImg.addEventListener("error", loaded); setTimeout(loaded, 2500); }
})();
