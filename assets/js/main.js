/* ==========================================================================
   Padhai Vala — Interactions
   Theme toggle · mobile nav · scroll reveal · animated counters ·
   course filtering · testimonials carousel · FAQ accordion · forms · UI chrome
   ========================================================================== */
(() => {
  "use strict";
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Theme (persisted, respects OS preference) ---------- */
  const root = document.documentElement;
  const stored = localStorage.getItem("lumina-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", stored || (prefersDark ? "dark" : "light"));

  $$("[data-theme-toggle]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("lumina-theme", next);
    })
  );

  /* ---------- Year stamp ---------- */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Navbar: shadow on scroll + scroll progress ---------- */
  const nav = $(".nav");
  const progress = $(".scroll-progress");
  const toTop = $(".to-top");
  const onScroll = () => {
    const y = window.scrollY;
    nav && nav.classList.toggle("scrolled", y > 8);
    toTop && toTop.classList.toggle("show", y > 600);
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop && toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Mobile menu ---------- */
  const burger = $(".nav__burger");
  const links = $(".nav__links");
  if (burger && links) {
    burger.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    $$(".nav__links a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* ---------- Scroll reveal ---------- */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Animated counters ---------- */
  const counters = $$("[data-count]");
  if (counters.length) {
    const run = (el) => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      const dur = 1600;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent = (target % 1 ? val.toFixed(1) : Math.floor(val).toLocaleString()) + suffix;
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = (target % 1 ? target.toFixed(1) : target.toLocaleString()) + suffix;
      };
      requestAnimationFrame(tick);
    };
    const cio = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { run(e.target); cio.unobserve(e.target); } }),
      { threshold: 0.5 }
    );
    counters.forEach((el) => cio.observe(el));
  }

  /* ---------- Course filtering ---------- */
  const chips = $$("[data-filter]");
  const items = $$("[data-cat]");
  if (chips.length && items.length) {
    chips.forEach((chip) =>
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        const f = chip.dataset.filter;
        items.forEach((item) => {
          const show = f === "all" || item.dataset.cat.split(" ").includes(f);
          item.classList.toggle("is-hidden", !show);
        });
      })
    );
  }

  /* ---------- Testimonials carousel ---------- */
  const track = $(".testi-track");
  if (track) {
    const slides = $$(".testi", track);
    const dotsWrap = $(".testi-dots");
    let i = 0, timer;
    slides.forEach((_, idx) => {
      const b = document.createElement("button");
      b.setAttribute("aria-label", "Go to testimonial " + (idx + 1));
      b.addEventListener("click", () => { go(idx); reset(); });
      dotsWrap.appendChild(b);
    });
    const dots = $$("button", dotsWrap);
    const go = (n) => {
      i = (n + slides.length) % slides.length;
      track.style.transform = `translateX(-${i * 100}%)`;
      dots.forEach((d, idx) => d.classList.toggle("active", idx === i));
    };
    const reset = () => { clearInterval(timer); timer = setInterval(() => go(i + 1), 5500); };
    $("[data-testi-next]")?.addEventListener("click", () => { go(i + 1); reset(); });
    $("[data-testi-prev]")?.addEventListener("click", () => { go(i - 1); reset(); });
    go(0); reset();
  }

  /* ---------- FAQ accordion ---------- */
  $$(".faq__item").forEach((item) => {
    const q = $(".faq__q", item);
    const a = $(".faq__a", item);
    q.addEventListener("click", () => {
      const open = item.classList.contains("open");
      $$(".faq__item").forEach((other) => {
        other.classList.remove("open");
        $(".faq__a", other).style.maxHeight = null;
        $(".faq__q", other).setAttribute("aria-expanded", "false");
      });
      if (!open) {
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
        q.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------- Forms (demo handling — no backend) ---------- */
  $$("[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const ok = form.querySelector(".form-ok");
      if (ok) ok.classList.add("show");
      form.reset();
      setTimeout(() => ok && ok.classList.remove("show"), 5000);
    });
  });

  /* ---------- Active nav link by current page ---------- */
  const path = location.pathname.split("/").pop() || "index.html";
  $$(".nav__links a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === path || (path === "index.html" && href === "index.html")) a.classList.add("active");
  });
})();
