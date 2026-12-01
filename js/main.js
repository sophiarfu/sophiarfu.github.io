/* shared little bits of magic for every page */
(() => {
  /* ---------- reveal the page only once the fonts are in (max 2.5s wait) ---------- */
  const root = document.documentElement;
  const ready = () => { root.classList.remove("fonts-loading"); root.classList.add("fonts-ready"); };
  if (document.fonts && document.fonts.load) {
    Promise.race([
      Promise.all(['1em "Chewy"', '1em "Nanum Pen Script"', '1em "Nunito"'].map((f) => document.fonts.load(f))),
      new Promise((r) => setTimeout(r, 2500)),
    ]).then(ready, ready);
  } else ready();

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const COLORS = ["#ff7bdf", "#7b93ff", "#ffdd6e", "#ffb079", "#b4e632", "#ff7bdf", "#8fe3f5", "#ffdd6e"];

  /* ---------- avatar: drop the art + blinking eyelids + stars into any .avatar ---------- */
  document.querySelectorAll(".avatar").forEach((el) => {
    el.innerHTML = `
      <div class="face">
        <img src="assets/avatar.png" alt="illustrated portrait of sophia" draggable="false">
        <span class="lid l"></span><span class="lid r"></span>
      </div>
      <span class="star yellow"><img src="assets/star-yellow.png" alt=""></span>
      <span class="star pink"><img src="assets/star-pink.png" alt=""></span>
      <span class="star cyan"><img src="assets/star-cyan.png" alt=""></span>`;
    // stagger blinks a touch so it feels alive
    el.querySelectorAll(".lid").forEach((l) => (l.style.animationDelay = `${1 + Math.random() * 2}s`));
    el.addEventListener("click", (e) => {
      if (el.closest("a")) return; // mini header avatar is a link home
      el.classList.remove("wiggle");
      void el.offsetWidth;
      el.classList.add("wiggle");
      const r = el.getBoundingClientRect();
      burst(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2, 14);
    });
  });

  /* ---------- rainbow letters for the big name + page titles ---------- */
  const rainbow = (el, cls) => {
    const words = el.textContent.trim().split(/\s+/);
    let i = 0;
    el.setAttribute("aria-label", el.textContent.trim());
    el.innerHTML = words
      .map((w) => `<span class="word" aria-hidden="true">${[...w]
        .map((c) => `<span class="${cls}" style="--i:${i};color:${COLORS[i++ % COLORS.length]}">${c}</span>`)
        .join("")}</span>`)
      .join("");
  };
  document.querySelectorAll("[data-rainbow]").forEach((el) => rainbow(el, "ch"));
  document.querySelectorAll(".page-title, .brand-name").forEach((el) => rainbow(el, ""));

  /* ---------- hand-drawn underline under every .squiggle link ---------- */
  const paths = [
    "M2 6 C 30 9, 60 3, 98 7",
    "M2 7 C 25 4, 55 10, 98 5",
    "M2 5 C 40 8, 70 4, 98 8",
  ];
  document.querySelectorAll(".squiggle").forEach((a, i) => {
    a.insertAdjacentHTML(
      "beforeend",
      `<svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="${paths[i % 3]}" pathLength="220"/></svg>`
    );
    if (a.getAttribute("href") === location.pathname.split("/").pop()) a.classList.add("current");
  });

  /* ---------- floating doodles in the background ---------- */
  const shapes = {
    star: '<svg viewBox="0 0 40 40"><path d="M20 2 L24 16 L38 20 L24 24 L20 38 L16 24 L2 20 L16 16 Z" fill="C"/></svg>',
    burst: '<svg viewBox="0 0 40 40"><path d="M20 1 L23 14 L35 6 L27 17 L39 20 L27 23 L35 34 L23 26 L20 39 L17 26 L5 34 L13 23 L1 20 L13 17 L5 6 L17 14 Z" fill="C"/></svg>',
    dot: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="9" fill="C"/></svg>',
    squig: '<svg viewBox="0 0 60 20"><path d="M3 10 Q 12 2, 20 10 T 37 10 T 57 10" fill="none" stroke="C" stroke-width="4" stroke-linecap="round"/></svg>',
  };
  const layer = document.createElement("div");
  layer.className = "doodles";
  const keys = Object.keys(shapes);
  const count = innerWidth < 700 ? 8 : 14;
  for (let i = 0; i < count; i++) {
    const d = document.createElement("div");
    d.className = "doodle";
    const size = 14 + Math.random() * 22;
    d.style.cssText = `left:${Math.random() * 96}%;top:${Math.random() * 94}%;width:${size}px;animation-delay:${-Math.random() * 14}s;animation-duration:${10 + Math.random() * 10}s`;
    d.innerHTML = shapes[keys[i % keys.length]].replace("C", COLORS[i % COLORS.length]);
    layer.appendChild(d);
  }
  document.body.prepend(layer);

  /* ---------- sparkle trail + click bursts ---------- */
  const sparkSVG = (c) =>
    `<svg viewBox="0 0 20 20"><path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill="${c}"/></svg>`;
  function spark(x, y, spread = 30) {
    if (reduce) return;
    const s = document.createElement("div");
    s.className = "spark";
    s.style.left = x + "px";
    s.style.top = y + "px";
    s.style.setProperty("--dx", (Math.random() - 0.5) * spread + "px");
    s.style.setProperty("--dy", (Math.random() * 0.8 + 0.2) * spread + "px");
    s.innerHTML = sparkSVG(COLORS[(Math.random() * COLORS.length) | 0]);
    document.body.appendChild(s);
    s.addEventListener("animationend", () => s.remove());
  }
  function burst(x, y, n) {
    for (let i = 0; i < n; i++) {
      const s = document.createElement("div");
      s.className = "spark";
      const ang = (i / n) * Math.PI * 2;
      const dist = 60 + Math.random() * 50;
      s.style.cssText = `left:${x}px;top:${y}px;width:${12 + Math.random() * 12}px;height:auto;--dx:${Math.cos(ang) * dist}px;--dy:${Math.sin(ang) * dist}px`;
      s.innerHTML = sparkSVG(COLORS[i % COLORS.length]);
      document.body.appendChild(s);
      s.addEventListener("animationend", () => s.remove());
    }
  }
  window.burst = burst;
  let last = 0;
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const now = performance.now();
    if (now - last < 45) return;
    last = now;
    spark(e.clientX, e.clientY);
  });

  /* ---------- scroll reveal ---------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.isIntersecting && (en.target.classList.add("in"), io.unobserve(en.target))),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    io.observe(el);
  });

  /* ---------- soft fade between pages ---------- */
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a || e.defaultPrevented || reduce || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto")) return;
    e.preventDefault();
    document.body.classList.add("leaving");
    setTimeout(() => (location.href = href), 280);
  });
  addEventListener("pageshow", (e) => e.persisted && document.body.classList.remove("leaving"));
})();
