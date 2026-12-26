(() => {
  const DAYS = 7;
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(Date.now()).map(p => [p.type, p.value]));
  const today = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day));
  const style = document.createElement("style");
  style.textContent = ".new-badge{display:inline-flex;align-items:center;margin-left:6px;padding:1px 7px;border-radius:999px;background:#e8452c;color:#fff;font-size:11px;font-weight:800;line-height:18px;letter-spacing:.02em;vertical-align:middle}";
  document.head.appendChild(style);
  function apply(root) {
    root.querySelectorAll("time.ic-date[datetime], time.post-date[datetime]").forEach(t => {
      if (t.nextElementSibling && t.nextElementSibling.classList.contains("new-badge")) return;
      const [y, m, d] = t.getAttribute("datetime").split("-").map(Number);
      if (!y || !m || !d) return;
      const age = Math.round((today - Date.UTC(y, m - 1, d)) / 86400000);
      if (age < 0 || age >= DAYS) return;
      const b = document.createElement("span");
      b.className = "new-badge";
      b.textContent = "NEW";
      t.after(b);
    });
  }
  apply(document);
  document.querySelectorAll("[data-post-feed]").forEach(feed => {
    new MutationObserver(() => apply(feed)).observe(feed, { childList: true, subtree: true });
  });
})();
