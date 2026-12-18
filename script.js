(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;

  /* ---------- Render editable content (see content.js) ---------- */
  const SITE = window.SITE || {};
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  if (SITE.availability) $("#availability").textContent = SITE.availability;
  if (SITE.alNote) $("#alNote").textContent = SITE.alNote;

  if (Array.isArray(SITE.education)) {
    $("#eduList").innerHTML = SITE.education.map(e => `
      <article class="edu reveal">
        <span class="year">${esc(e.year)}</span>
        <div><h3>${esc(e.title)}</h3><p>${esc(e.detail)}</p></div>
        ${e.status ? `<em>${esc(e.status)}</em>` : ""}
      </article>`).join("");
  }

  if (Array.isArray(SITE.projects)) {
    $("#projGrid").innerHTML = SITE.projects.map((p, i) => `
      <article class="proj reveal" data-cat="${esc(p.category)}">
        <span class="num">${String(i + 1).padStart(2, "0")}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.description)}</p>
        <ul class="chips small">${(p.tags || []).map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        ${p.link && /^https?:\/\//.test(p.link.url) ? `<a class="proj-link" href="${esc(p.link.url)}" target="_blank" rel="noopener">${esc(p.link.label || "View project")} <span>↗</span></a>` : ""}
      </article>`).join("");
    const cats = SITE.categories || [];
    $(".filters").innerHTML = [{ id: "all", label: "All" }, ...cats]
      .map((c, i) => `<button class="${i ? "" : "active"}" data-filter="${esc(c.id)}" role="tab" aria-selected="${i ? "false" : "true"}">${esc(c.label)}</button>`).join("");
  }

  /* ---------- Theme (remembered, respects system preference) ---------- */
  const saved = (() => { try { return localStorage.getItem("theme"); } catch { return null; } })();
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = saved || (prefersDark ? "dark" : "light");
  const meta = $('meta[name="theme-color"]');
  const syncMeta = () => meta && (meta.content = root.dataset.theme === "dark" ? "#0b0b0c" : "#fafaf9");
  syncMeta();
  $("#theme").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
    syncMeta();
  });

  /* ---------- Mobile menu ---------- */
  const burger = $("#burger"), links = $("#links");
  const closeMenu = () => { links.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); };
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  $$("a", links).forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => e.key === "Escape" && closeMenu());

  /* ---------- Scroll: progress bar, nav border, active link ---------- */
  const bar = $("#progress"), nav = $("#nav");
  const onScroll = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    nav.classList.toggle("scrolled", h.scrollTop > 10);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const sections = $$("main section[id]");
  const navLinks = $$("a", links);
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => spy.observe(s));

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries, o) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const sibs = en.target.parentElement ? [...en.target.parentElement.children].filter(c => c.classList.contains("reveal")) : [];
        en.target.style.transitionDelay = Math.min(sibs.indexOf(en.target), 5) * 70 + "ms";
        en.target.classList.add("in");
        o.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach(el => io.observe(el));

  /* ---------- Typing effect ---------- */
  const words = ["cybersecurity.", "Python & AI.", "video & storytelling.", "building useful things.", "continuous learning."];
  const out = $("#typed");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { out.textContent = words[0]; }
  else {
    let w = 0, c = 0, del = false;
    const tick = () => {
      const word = words[w];
      out.textContent = word.slice(0, c);
      if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
      if (del && c === 0) { del = false; w = (w + 1) % words.length; return setTimeout(tick, 350); }
      c += del ? -1 : 1;
      setTimeout(tick, del ? 35 : 75);
    };
    tick();
  }

  /* ---------- Hero glow follows the pointer ---------- */
  const glow = $("#glow"), hero = $("#home");
  if (!reduce && glow) {
    hero.addEventListener("pointermove", e => {
      const r = hero.getBoundingClientRect();
      glow.style.left = e.clientX - r.left + "px";
      glow.style.top = e.clientY - r.top + "px";
    });
  }

  /* ---------- Count-up stats ---------- */
  const counters = $$("[data-count]");
  const co = new IntersectionObserver((entries, o) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, end = +el.dataset.count;
      const start = end > 1000 ? end - 6 : 0; // year counts up from a few years earlier
      const t0 = performance.now(), dur = 1100;
      const step = t => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(start + (end - start) * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      reduce ? (el.textContent = end) : requestAnimationFrame(step);
      o.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach(c => co.observe(c));

  /* ---------- Project filter ---------- */
  const fbtns = $$(".filters button");
  fbtns.forEach(b => b.addEventListener("click", () => {
    fbtns.forEach(x => { x.classList.toggle("active", x === b); x.setAttribute("aria-selected", String(x === b)); });
    const f = b.dataset.filter;
    $$(".proj").forEach(p => p.classList.toggle("hide", f !== "all" && p.dataset.cat !== f));
  }));

  /* ---------- Contact form (opens the visitor's email app) ---------- */
  const form = $("#form"), note = $("#note");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form);
    const name = (d.get("name") || "").trim(), email = (d.get("email") || "").trim(), msg = (d.get("message") || "").trim();
    let ok = true;
    $$("input, textarea", form).forEach(f => {
      const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
      f.classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) { note.textContent = "Please fill in all fields with valid details."; return; }
    const subject = encodeURIComponent("Portfolio enquiry from " + name);
    const body = encodeURIComponent(msg + "\n\n— " + name + " (" + email + ")");
    location.href = "mailto:lahirushashindur@gmail.com?subject=" + subject + "&body=" + body;
    note.textContent = "Opening your email app… thank you for reaching out!";
    form.reset();
  });


  /* ---------- Animated network background ---------- */
  (() => {
    const cv = $("#bg"); if (!cv) return;
    const ctx = cv.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, pts = [], raf = 0, rgb = "47,91,255", dark = false;
    const mouse = { x: -9999, y: -9999 };

    const readTheme = () => {
      const hex = getComputedStyle(root).getPropertyValue("--accent").trim().replace("#", "");
      if (hex.length === 6) rgb = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16)).join(",");
      dark = root.dataset.theme === "dark";
      if (still) draw();
    };

    const size = () => {
      const ow = w, oh = h;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(26, Math.min(85, Math.round(w * h / 17000)));
      if (!pts.length) {
        pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.3 + .8 }));
      } else {
        pts.forEach(p => { p.x *= w / ow; p.y *= h / oh; });
        while (pts.length > n) pts.pop();
        while (pts.length < n) pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.3 + .8 });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const link = w < 600 ? 110 : 150, dotA = dark ? .55 : .45, lineA = dark ? .22 : .18;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < link) {
            ctx.strokeStyle = `rgba(${rgb},${(1 - d / link) * lineA})`;
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < 170) {
          ctx.strokeStyle = `rgba(${rgb},${(1 - dm / 170) * .5})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = `rgba(${rgb},${dotA})`;
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.2832); ctx.fill();
      }
    };

    const step = () => {
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
      });
      draw();
      raf = requestAnimationFrame(step);
    };

    size(); readTheme(); draw();
    new MutationObserver(readTheme).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    addEventListener("resize", () => { size(); if (still) draw(); });
    if (!still) {
      addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
      document.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
      addEventListener("touchend", () => { mouse.x = mouse.y = -9999; }, { passive: true });
      document.addEventListener("visibilitychange", () => {
        cancelAnimationFrame(raf);
        if (!document.hidden) raf = requestAnimationFrame(step);
      });
      raf = requestAnimationFrame(step);
    }
  })();

  $("#year").textContent = new Date().getFullYear();
})();
