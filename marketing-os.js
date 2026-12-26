(() => {
  const root = document.getElementById("osCal");
  if (!root) return;
  const API = "https://sharn-calendar-public.lmsnism.workers.dev/events";
  const CACHE = "os-calendar-v1";
  const COLORS = {"네이버": "#03a94d", "지그재그": "#ff3f7e", "에이블리": "#7357e0"};
  const PLATFORMS = ["전체", "네이버", "지그재그", "에이블리"];
  const DOW = ["월", "화", "수", "목", "금", "토", "일"];
  const fmt = new Intl.DateTimeFormat("sv-SE", {timeZone: "Asia/Seoul"});
  const today = fmt.format(new Date());
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  const md = (d) => d ? Number(d.slice(5, 7)) + "/" + Number(d.slice(8, 10)) : "";
  const addDays = (d, n) => { const t = new Date(d + "T00:00:00Z"); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
  const diff = (a, b) => Math.round((new Date(b + "T00:00:00Z") - new Date(a + "T00:00:00Z")) / 864e5);
  let expanded = false, events = [], platform = "전체", view = "calendar", selected = today, month = today.slice(0, 7), syncedAt = null;

  function normalize(list) {
    const seen = new Map();
    for (const raw of list) {
      if (!raw || !raw.name || !COLORS[raw.platform]) continue;
      const m = /^\[([^\]]+)\]\s*(.+)$/.exec(raw.name.trim());
      const e = {
        platform: raw.platform, name: m ? m[2] : raw.name.trim(), tag: m ? m[1] : raw.category || "",
        applyStart: raw.applyStart || "", applyEnd: raw.applyEnd || "",
        start: raw.start || raw.end || "", end: raw.end || raw.start || "",
      };
      const last = [e.end, e.applyEnd, e.start].filter(Boolean).sort().pop();
      if (!last || diff(last, today) > 70) continue;
      const n = e.name.replace(/20(\d\d)년/g, "$1년").replace(/[^가-힣a-zA-Z0-9]/g, "");
      const group = [e.platform, e.start, e.end].join("|");
      const list = seen.get(group) || [];
      const prev = list.find((x) => x.n.includes(n) || n.includes(x.n));
      if (!prev) { list.push({n, e}); seen.set(group, list); continue; }
      if (e.name.length < prev.e.name.length) { prev.e.name = e.name; prev.n = n; }
      if (!prev.e.tag && e.tag) prev.e.tag = e.tag;
      if (e.applyEnd && (!prev.e.applyEnd || e.applyEnd > prev.e.applyEnd)) prev.e.applyEnd = e.applyEnd;
    }
    return [...seen.values()].flat().map((x) => x.e);
  }

  function status(e) {
    if (e.start && e.start <= today && today <= e.end) return ["on", "진행 중"];
    if (e.applyEnd && today <= e.applyEnd && (!e.applyStart || e.applyStart <= today)) {
      const d = diff(today, e.applyEnd);
      return ["apply", d === 0 ? "오늘 신청 마감" : "신청 마감 D-" + d];
    }
    if (e.start && e.start > today) return ["soon", "진행 예정"];
    if (e.end && e.end < today) return ["done", "종료"];
    return ["done", "신청 마감"];
  }

  const visible = () => events.filter((e) => platform === "전체" || e.platform === platform);
  const period = (e) => {
    const run = e.start ? (e.start === e.end ? md(e.start) : md(e.start) + "~" + md(e.end)) : "";
    return [e.platform + (e.tag ? " · " + e.tag : ""), run && "진행 " + run, e.applyEnd && "신청 마감 " + md(e.applyEnd)].filter(Boolean).join(" · ");
  };
  const item = (e) => {
    const [cls, label] = status(e);
    return `<li class="os-item" style="--c:${COLORS[e.platform]}"><p><i></i>${esc(e.name)}</p><small>${esc(period(e))}</small><span class="os-badge ${cls}">${label}</span></li>`;
  };
  const onDay = (d) => {
    const list = visible();
    const names = new Set();
    const dl = list.filter((e) => e.applyEnd === d && !(e.start && e.start <= d && d <= e.end))
      .filter((e) => { const k = e.platform + e.name.replace(/[^가-힣a-zA-Z0-9]/g, ""); return !names.has(k) && names.add(k); });
    const run = list.filter((e) => e.start && e.start <= d && d <= e.end)
      .sort((a, b) => diff(a.start, a.end) - diff(b.start, b.end));
    return {dl, run, all: [...dl, ...run]};
  };

  function renderCalendar() {
    const first = month + "-01";
    const lead = (new Date(first + "T00:00:00Z").getUTCDay() + 6) % 7;
    const start = addDays(first, -lead);
    const nextMonth = addDays(addDays(first, 31).slice(0, 7) + "-01", 0);
    const weeks = Math.ceil((lead + diff(first, nextMonth)) / 7);
    let html = DOW.map((d) => `<div class="os-dow">${d}</div>`).join("");
    for (let i = 0; i < weeks * 7; i++) {
      const d = addDays(start, i), {dl, run, all} = onDay(d);
      const chips = [...dl.map((e) => `<span class="os-ev dl" style="--c:${COLORS[e.platform]}"><i></i>마감 · ${esc(e.name)}</span>`),
        ...run.map((e) => `<span class="os-ev" style="--c:${COLORS[e.platform]}"><i></i>${esc(e.name)}</span>`)];
      const dots = [...new Set(all.map((e) => e.platform))].map((p) => `<i style="--c:${COLORS[p]}"></i>`).join("");
      html += `<button type="button" class="os-day${d.slice(0, 7) !== month ? " out" : ""}${d === today ? " today" : ""}" data-day="${d}" aria-pressed="${d === selected}" aria-label="${md(d)} 일정 ${all.length}건"><span class="n">${Number(d.slice(8))}</span>${chips.slice(0, 3).join("")}${chips.length > 3 ? `<span class="os-more">+${chips.length - 3}</span>` : ""}<span class="os-dots">${dots}</span></button>`;
    }
    const {all} = onDay(selected);
    const limit = expanded ? all.length : (matchMedia("(max-width:720px)").matches ? 3 : 4);
    const more = all.length > limit ? `<button type="button" class="os-more-btn" data-expand="1">${all.length - limit}건 더 보기</button>` : "";
    return `<div class="os-grid">${html}</div><div class="os-detail" aria-live="polite"><h4>${md(selected)} 일정 ${all.length}건</h4>${all.length ? `<ul class="os-list">${all.slice(0, limit).map(item).join("")}</ul>${more}` : `<p class="os-empty">이 날은 확인된 일정이 없어요.</p>`}</div>`;
  }

  function renderList() {
    const list = visible();
    const groups = [
      ["진행 중", list.filter((e) => status(e)[0] === "on").sort((a, b) => a.end.localeCompare(b.end))],
      ["신청 받는 중", list.filter((e) => status(e)[0] === "apply").sort((a, b) => a.applyEnd.localeCompare(b.applyEnd))],
      ["진행 예정", list.filter((e) => status(e)[0] === "soon" && diff(today, e.start) <= 60).sort((a, b) => a.start.localeCompare(b.start))],
    ];
    return groups.map(([title, g]) => `<div class="os-group"><h4>${title} ${g.length}건</h4>${g.length ? `<ul class="os-list">${g.slice(0, 10).map(item).join("")}</ul>${g.length > 10 ? `<p class="os-meta">외 ${g.length - 10}건은 달력에서 볼 수 있어요.</p>` : ""}` : `<p class="os-empty">해당하는 일정이 없어요.</p>`}</div>`).join("");
  }

  function render() {
    const list = visible(), count = (k) => list.filter((e) => status(e)[0] === k).length;
    const [y, m] = month.split("-");
    root.innerHTML = `
      <div class="os-cal-top">
        <div class="os-month"><button type="button" class="os-nav" data-move="-1" aria-label="이전 달">‹</button><h3>${y}년 ${Number(m)}월</h3><button type="button" class="os-nav" data-move="1" aria-label="다음 달">›</button></div>
        <div class="os-tools"><button type="button" class="os-today">오늘</button><div class="os-view" role="group" aria-label="보기 방식"><button type="button" data-view="calendar" aria-pressed="${view === "calendar"}">달력</button><button type="button" data-view="list" aria-pressed="${view === "list"}">목록</button></div></div>
      </div>
      <div class="os-filter" role="group" aria-label="플랫폼">${PLATFORMS.map((p) => `<button type="button" data-platform="${p}" aria-pressed="${p === platform}">${COLORS[p] ? `<i style="--c:${COLORS[p]}"></i>` : ""}${p}</button>`).join("")}</div>
      <div class="os-summary"><div class="on"><b>진행 중</b><strong>${count("on")}건</strong></div><div class="apply"><b>신청 받는 중</b><strong>${count("apply")}건</strong></div><div class="soon"><b>진행 예정</b><strong>${count("soon")}건</strong></div></div>
      ${view === "calendar" ? renderCalendar() : renderList()}
      <p class="os-meta">${syncedAt ? "션스페이스 기준 " + esc(syncedAt) + " 업데이트 · " : ""}행사명과 일정만 공개합니다</p>`;
  }

  root.addEventListener("click", (ev) => {
    const b = ev.target.closest("button");
    if (!b) return;
    if (b.dataset.expand) { expanded = true; render(); return; }
    expanded = false;
    if (b.dataset.move) { const t = new Date(month + "-01T00:00:00Z"); t.setUTCMonth(t.getUTCMonth() + Number(b.dataset.move)); month = t.toISOString().slice(0, 7); selected = month === today.slice(0, 7) ? today : month + "-01"; }
    else if (b.classList.contains("os-today")) { month = today.slice(0, 7); selected = today; view = "calendar"; }
    else if (b.dataset.view) view = b.dataset.view;
    else if (b.dataset.platform) platform = b.dataset.platform;
    else if (b.dataset.day) { selected = b.dataset.day; if (selected.slice(0, 7) !== month) month = selected.slice(0, 7); }
    else return;
    render();
    if (b.dataset.day) root.querySelector(`[data-day="${selected}"]`)?.focus({preventScroll: true});
  });

  function apply(data) {
    events = normalize(data.events || []);
    if (data.syncedAt) {
      const t = new Date(data.syncedAt);
      if (!isNaN(t)) syncedAt = new Intl.DateTimeFormat("ko-KR", {timeZone: "Asia/Seoul", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false}).format(t);
    }
    render();
  }

  root.innerHTML = '<p class="os-empty">일정을 불러오는 중이에요.</p>';
  let cached = null;
  try { cached = JSON.parse(localStorage.getItem(CACHE) || "null"); } catch {}
  if (cached) apply(cached);
  // 하루 한 번만 새로 받아 옵니다. 그 사이에는 이 브라우저에 저장한 일정을 씁니다.
  if (cached && cached.savedAt && Date.now() - cached.savedAt < 864e5) return;
  const ctrl = new AbortController();
  setTimeout(() => ctrl.abort(), 8000);
  fetch(API, {signal: ctrl.signal}).then((r) => r.ok ? r.json() : Promise.reject(r.status)).then((data) => {
    if (!Array.isArray(data.events)) throw 0;
    try { localStorage.setItem(CACHE, JSON.stringify({...data, savedAt: Date.now()})); } catch {}
    apply(data);
  }).catch(() => {
    if (!cached) root.innerHTML = '<p class="os-empty">지금은 일정을 불러오지 못했어요. 잠시 후 새로고침해 주세요.</p>';
  });
})();
