(() => {
  const show = document.getElementById("creativeShow");
  if (show) {
    const cards = [...show.querySelectorAll(".cs-card")], dots = [...show.querySelectorAll(".cs-dots button")];
    const name = show.querySelector(".cs-name"), n = cards.length;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let active = 0, timer = null, visible = false, hover = false;
    const set = (i) => {
      active = (i + n) % n;
      cards.forEach((c, k) => {
        let d = (k - active + n) % n; if (d > n / 2) d -= n;
        c.dataset.pos = String(d);
        c.querySelector("a").tabIndex = d === 0 ? 0 : -1;
      });
      dots.forEach((b, k) => b.setAttribute("aria-current", String(k === active)));
      name.textContent = cards[active].querySelector("figcaption").textContent;
    };
    const run = () => { clearInterval(timer); timer = null; if (visible && !hover && !still && !document.hidden) timer = setInterval(() => set(active + 1), 2600); };
    set(0);
    show.querySelector(".cs-stage").addEventListener("click", (e) => {
      const card = e.target.closest(".cs-card");
      if (card && card.dataset.pos !== "0") { e.preventDefault(); e.stopPropagation(); set(Number(card.dataset.i)); run(); }
    }, true);
    dots.forEach((b) => b.addEventListener("click", () => { set(Number(b.dataset.go)); run(); }));
    show.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { hover = true; run(); } });
    show.addEventListener("pointerleave", () => { hover = false; run(); });
    let x0 = null;
    show.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, {passive: true});
    show.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) { set(active + (dx < 0 ? 1 : -1)); run(); } });
    document.addEventListener("visibilitychange", run);
    const io = "IntersectionObserver" in window ? new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !show.classList.contains("in")) { show.classList.add("in"); setTimeout(() => show.classList.add("ready"), 1200); }
      run();
    }, {threshold: .35}) : null;
    if (io) io.observe(show); else { show.classList.add("in", "ready"); visible = true; run(); }
  }
  const grid = document.querySelector(".ops-merged-grid.reveal");
  if (grid) {
    if (!("IntersectionObserver" in window)) grid.classList.add("in");
    else { const o = new IntersectionObserver(([en]) => { if (en.isIntersecting) { grid.classList.add("in"); o.disconnect(); } }, {threshold: .2}); o.observe(grid); }
  }
})();
