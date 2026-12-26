(() => {
  const DAYS = 7;
  const today = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Seoul" }));
  today.setHours(0, 0, 0, 0);
  const style = document.createElement("style");
  style.textContent = ".new-badge{display:inline-flex;align-items:center;margin-left:6px;padding:1px 7px;border-radius:999px;background:#e8452c;color:#fff;font-size:11px;font-weight:800;line-height:18px;letter-spacing:.02em;vertical-align:middle}";
  document.head.appendChild(style);
  document.querySelectorAll("time.ic-date[datetime], time.post-date[datetime]").forEach(t => {
    const [y, m, d] = t.getAttribute("datetime").split("-").map(Number);
    if (!y || !m || !d) return;
    const age = Math.round((today - new Date(y, m - 1, d)) / 86400000);
    if (age < 0 || age >= DAYS || t.nextElementSibling?.classList.contains("new-badge")) return;
    const b = document.createElement("span");
    b.className = "new-badge";
    b.textContent = "NEW";
    t.after(b);
  });
})();
