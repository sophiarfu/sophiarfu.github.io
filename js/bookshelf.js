(() => {
  const palette = ["#ff9fe6", "#9eb0ff", "#ffe48f", "#ffc29a", "#c9ef6a", "#a8ebf8", "#ffb3b3", "#d7c4ff"];
  const labels = { favorites: "all-time favorites ♡", reading: "currently reading", "to read": "to-read pile" };
  const shelves = {};
  BOOKS.forEach((b) => (shelves[b.shelf] ||= []).push(b));

  const root = document.getElementById("shelves");
  let n = 0;
  Object.entries(shelves).forEach(([name, books]) => {
    const wrap = document.createElement("section");
    wrap.className = "shelf-row";
    wrap.style.animationDelay = `${0.3 + root.children.length * 0.15}s`;
    wrap.innerHTML = `<p class="shelf-label">${labels[name] || name} <small>(${books.length})</small></p><div class="shelf"></div>`;
    const shelf = wrap.querySelector(".shelf");
    books.forEach((b, i) => {
      const el = document.createElement("button");
      el.className = "book" + (i === books.length - 1 && books.length > 2 ? " tilt" : "");
      // deterministic "random" heights/widths so the shelf looks hand-stacked
      const h = 160 + ((n * 37) % 60);
      const w = 40 + ((n * 13) % 18);
      el.style.cssText = `--c:${b.color || palette[n % palette.length]};--h:${h}px;--w:${w}px`;
      el.innerHTML = `<span>${b.title}</span>`;
      el.setAttribute("aria-label", `${b.title} by ${b.author}`);
      el.addEventListener("click", () => open(b, el));
      shelf.appendChild(el);
      n++;
    });
    root.appendChild(wrap);
  });

  const card = document.getElementById("card");
  const scrim = document.getElementById("scrim");
  let active = null;
  function open(b, el) {
    active?.classList.remove("active");
    active = el;
    el.classList.add("active");
    card.querySelector("#card-title").textContent = b.title;
    card.querySelector("#card-by").textContent = "by " + b.author;
    card.querySelector("#card-stars").textContent = b.stars ? "★".repeat(b.stars) + "☆".repeat(5 - b.stars) : "";
    card.querySelector("#card-note").textContent = b.note || "";
    card.style.borderColor = "";
    card.querySelector("h3").style.color = "";
    card.classList.add("open");
    scrim.classList.add("open");
    const r = el.getBoundingClientRect();
    window.burst?.(r.left + r.width / 2, r.top, 10);
    document.getElementById("close").focus();
  }
  function close() {
    card.classList.remove("open");
    scrim.classList.remove("open");
    active?.classList.remove("active");
    active?.focus();
    active = null;
  }
  scrim.addEventListener("click", close);
  document.getElementById("close").addEventListener("click", close);
  addEventListener("keydown", (e) => e.key === "Escape" && close());
})();
