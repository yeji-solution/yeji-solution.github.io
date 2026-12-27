(() => {
  const dialog = document.getElementById("evidence-dialog");
  const field = id => document.getElementById("evidence-" + id);
  const image = field("image");
  const periods = field("periods");
  const notes = {
    "힙시트":"아이를 안은 사용 장면과 허리가 편하다는 문구로 힙시트의 사용 이점을 보여줍니다.",
    "드라이넷 등산":"등산 장면과 베이스레이어 제품을 함께 배치하고 가격과 체온 유지 메시지를 강조합니다.",
    "유모차워머":"유모차용 워머 제품을 크게 보여주고 겨울 외출에서의 활용과 혜택을 안내합니다.",
    "쪽쪽이":"아이가 쪽쪽이를 사용하는 장면에 할인율과 행사 가격을 크게 배치했습니다.",
    "방석":"방석의 형태와 사용 시 편안함을 보여주고 2개 구성의 할인 가격을 강조합니다.",
    "수면조끼":"잠든 아기의 사용 장면에 수면조끼 행사 가격과 종료 시점을 함께 표시했습니다.",
    "선글라스":"선글라스 제품 사진과 재입고 소식을 함께 보여주며 가벼운 무게를 강조합니다.",
    "이유식":"이유식 보온 용기의 사용 편의와 할인 혜택을 비밀링크 문구로 안내합니다.",
    "강아지 밈":"강아지의 전후 모습을 과장한 밈으로 관심을 끌고 장 건강 제품을 소개합니다.",
    "햄스터 로션":"햄스터 밈과 대화형 문구를 활용해 로션과 연말 구성 혜택을 소개합니다.",
    "버블클렌저":"아이들의 목욕 장면으로 놀이하듯 사용할 수 있는 버블클렌저를 소개합니다.",
    "보관박스":"캐릭터와 집 밖 보관 메시지로 계절옷과 캠핑용품 등의 보관을 제안합니다.",
    "수납박스":"반복되는 캐릭터 반응과 단계별 할인율로 수납박스 행사 혜택을 강조합니다.",
    "우주복":"아이가 움직이는 장면에 편안함과 당일 할인 혜택을 함께 보여줍니다.",
    "유산균 재입고":"과장된 반응 이미지와 재입고 문구로 유산균의 판매 재개와 가격을 알립니다.",
    "유아베개":"선착순 비밀링크 행사와 할인율, 추가 구성 혜택을 강하게 강조합니다."
  };
  const campaignRows = [
    [
      [["쇼핑 일반","3,710원","874.20%"],["파워링크 일반","1,120원","1,826.40%"],["브랜드검색","1,260원","253.80%"],["리타겟 9월","640원","405.60%"],["쇼핑 모바일","540원","946.20%"],["일반","990원","0.00%"]],
      [["쇼핑 확장","3,480원","1,168.40%"],["파워링크 효율","950원","768.20%"],["신규 구매","680원","625.80%"],["리타겟 10월","620원","2,184.60%"],["쇼핑 모바일","1,250원","758.20%"],["일반","1,090원","2,670.40%"]]
    ], [
      [["상시 구매","0건","미표시"],["시즌 인지","2건","미표시"],["쇼핑 트래픽","0건","미표시"]],
      [["행사 구매","38건","958%"],["재방문 구매","208건","1,540%"],["신규 구매","52건","1,790%"],["시즌 구매","172건","2,178%"]]
    ]
  ];
  const browse = field("browse");
  const zoomControls = field("zoom");
  const imageFrame = image.closest(".ed-image");
  let zoom = 1;
  function setZoom(value) {
    zoom = Math.max(1, Math.min(3, value));
    dialog.style.setProperty("--hub-zoom", zoom);
    field("zoom-level").textContent = Math.round(zoom * 100) + "%";
    field("zoom-out").disabled = zoom === 1;
    field("zoom-in").disabled = zoom === 3;
    if (zoom === 1) imageFrame.scrollTo(0, 0);
  }
  field("zoom-out").onclick = () => setZoom(zoom - .5);
  field("zoom-in").onclick = () => setZoom(zoom + .5);
  field("zoom-fit").onclick = () => setZoom(1);
  let gallery = [];
  let current = 0;
  let caseIndex = -1;
  let sources = [];
  function display(index) {
    const item = sources[index];
    const rows = field("rows");
    rows.hidden = true;
    rows.innerHTML = "";
    image.src = item.url;
    image.alt = item.caption;
    markImage();
    field("caption").textContent = item.caption;
    Array.from(periods.children).forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
  }
  function markImage() {
    if (dialog.classList.contains("hub-preview")) {
      image.removeAttribute("role");
      image.removeAttribute("tabindex");
      image.removeAttribute("aria-label");
    } else {
      image.setAttribute("role", "button");
      image.tabIndex = 0;
      image.setAttribute("aria-label", image.alt + " — 크게 보기");
    }
  }
  function open(title, kind, html, items, labels) {
    const names = labels || ["대행 전 · 9월","대행 후 · 10월"];
    Array.from(periods.children).forEach((b,i) => { b.textContent = names[i] || ""; });
    field("title").textContent = title;
    dialog.classList.toggle("hub-preview", kind === "운영 대시보드");
    zoomControls.hidden = kind !== "운영 대시보드";
    setZoom(1);
    dialog.classList.toggle("creative-preview", gallery.length > 0);
    field("kind").textContent = kind;
    field("summary").innerHTML = html;
    sources = items;
    periods.hidden = items.length === 1;
    display(0);
    browse.hidden = !gallery.length;
    if (gallery.length) {
      field("count").textContent = (current+1)+" / "+gallery.length;
      browse.firstElementChild.disabled = current === 0;
      browse.lastElementChild.disabled = current === gallery.length-1;
    }
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }
  document.querySelectorAll(".case-open").forEach((button,index) => {
    button.onclick = () => {
      caseIndex = index;
      gallery = [];
      const rows = [["표에 표시된 캠페인","3개","4개"],["구매완료 수 합계","2건","470건"],["캠페인별 광고수익률","자료 미표시","958% ~ 2,178%"]];
      const scope = "표에 나온 캠페인의 구성과 수가 다릅니다. 구매완료 수는 표시된 행의 합계이며, 10월 광고수익률은 캠페인별 범위입니다.";
      const table = "<table><thead><tr><th>지표</th><th>2026년 9월</th><th>2026년 10월</th></tr></thead><tbody>" + rows.map(row => "<tr><th scope='row'>"+row[0]+"</th><td>"+row[1]+"</td><td>"+row[2]+"</td></tr>").join("")+"</tbody></table>";
      open(button.closest("article").querySelector("h4").textContent,"2026년 운영 사례","<p>"+scope+"</p>"+table,[{url:button.dataset.before,caption:"2026년 9월 원본 표"},{url:button.dataset.after,caption:"2026년 10월 원본 표"}],["2026년 9월","2026년 10월"]);
    };
  });
  document.querySelectorAll(".evidence figure a,.evidence-links a[href$='.png'],.os-ops a").forEach(link => {
    link.setAttribute("aria-haspopup","dialog");
    link.onclick = event => {
      event.preventDefault();
      caseIndex = -1;
      const panel = link.closest(".creative-panel,.creative-show");
      gallery = panel ? Array.from(panel.querySelectorAll("figure a")) : [];
      current = gallery.indexOf(link);
      const figure = link.closest("figure");
      const title = figure?.querySelector("strong")?.textContent || figure?.querySelector("figcaption")?.textContent || "메타 운영 화면";
      const kind = link.closest(".creative-show") ? link.closest(".creative-show").dataset.kind : link.closest(".creative-panel")?.querySelector("h4").textContent.replace(/ \d+종$/,"") || (link.closest(".os-ops") ? "운영 대시보드" : "메타 광고");
      const note = Array.from(figure?.querySelectorAll(".hub-screen dd") || [], item => item.textContent).join(" ") || notes[title] || figure?.querySelector("figcaption")?.textContent || "신규 고객과 재방문 고객을 나누어 살펴본 운영 화면입니다.";
      open(title,kind,"<p>"+note+"</p>",[{url:link.href,caption:title+" · 상세 이미지"}]);
    };
  });
  const baCell = v => { const i = v.indexOf(" → "); return i < 0 ? v : "<span class='nw'>"+v.slice(0,i)+"</span> <span class='nw'>→ "+v.slice(i+3)+"</span>"; };
  const nvRefs = [
    {name:"가전", src:["/media/naver-ref/appliance-before-wm.webp?v=1","/media/naver-ref/appliance-after-wm.webp?v=1"], spend:"250만 → 1,207만", sales:"4,770만 → 13.43억", roas:"1,911% → 11,131%"},
    {name:"위생용품", src:["/media/naver-ref/care-before-wm.webp?v=2","/media/naver-ref/care-after-wm.webp?v=2"], spend:"918만 → 2,312만", sales:"2,003만 → 1.90억", roas:"218% → 821%"},
    {name:"패션", src:["/media/naver-ref/fashion-before-wm.webp?v=1","/media/naver-ref/fashion-after-wm.webp?v=1"], spend:"3,966만 → 7,205만", sales:"1.60억 → 14.56억", roas:"403% → 2,021%"},
    {name:"완구", src:["/media/naver-ref/toy-before-wm.webp?v=1","/media/naver-ref/toy-after-wm.webp?v=1"], spend:"788만 → 2,662만", sales:"5,668만 → 3.35억", roas:"719% → 1,257%"}
  ];
  function nvSources(ref) {
    return [{url:ref.src[0],caption:ref.name+" · 운영 전 광고관리자 화면"},{url:ref.src[1],caption:ref.name+" · 운영 후 광고관리자 화면"}];
  }
  document.querySelectorAll(".nv-open").forEach(trigger => {
    trigger.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      caseIndex = -1;
      gallery = [];
      const first = Math.max(0, nvRefs.findIndex(r => r.name === trigger.dataset.ref));
      const table = "<table class='zz-table'><thead><tr><th>사례</th><th>광고비</th><th>총 전환매출</th><th>총 광고수익률</th></tr></thead><tbody>" + nvRefs.map(r => "<tr><th scope='row'>"+r.name+"</th><td>"+baCell(r.spend)+"</td><td>"+baCell(r.sales)+"</td><td>"+baCell(r.roas)+"</td></tr>").join("") + "</tbody></table>";
      const picker = "<div class='zz-refs' role='group' aria-label='사례 선택'>" + nvRefs.map((r,i) => "<button type='button' data-ref='"+i+"' aria-pressed='"+(i===first)+"'>"+r.name+"</button>").join("") + "</div>";
      open("네이버 운영 사례 4개","네이버 광고관리자","<p>각 화면의 캠페인 합계 행입니다. 사례를 고르면 아래에서 원본 화면을 볼 수 있습니다.</p>"+table+picker,nvSources(nvRefs[first]),["운영 전","운영 후"]);
      field("summary").querySelectorAll(".zz-refs button").forEach(btn => btn.onclick = () => {
        field("summary").querySelectorAll(".zz-refs button").forEach(x => x.setAttribute("aria-pressed", String(x === btn)));
        sources = nvSources(nvRefs[Number(btn.dataset.ref)]);
        display(0);
      });
    });
  });
  const zzRefs = [
    {name:"여성패션", key:"fashion", spend:"7,054만 → 8,371만", sales:"4.40억 → 8.46억", roas:"624% → 1,011%"},
    {name:"패션 잡화", key:"acc", spend:"4,217만 → 5,463만", sales:"2.39억 → 5.50억", roas:"567% → 1,007%"},
    {name:"일상복", key:"ably", spend:"1,338만 → 2,715만", sales:"8,842만 → 1.94억", roas:"661% → 715%"}
  ];
  function zzSources(ref) {
    return [{url:"/media/zigzag-ref/"+ref.key+"-before-wm.webp?v=3",caption:ref.name+" · 운영 전 광고관리자 화면"},{url:"/media/zigzag-ref/"+ref.key+"-after-wm.webp?v=3",caption:ref.name+" · 운영 후 광고관리자 화면"}];
  }
  document.querySelectorAll(".zz-open").forEach(trigger => {
    trigger.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      caseIndex = -1;
      gallery = [];
      const table = "<table class='zz-table'><thead><tr><th>사례</th><th>광고비</th><th>전환매출</th><th>광고수익률</th></tr></thead><tbody>" + zzRefs.map(r => "<tr><th scope='row'>"+r.name+"</th><td>"+baCell(r.spend)+"</td><td>"+baCell(r.sales)+"</td><td>"+baCell(r.roas)+"</td></tr>").join("") + "</tbody></table>";
      const first = Math.max(0, zzRefs.findIndex(r => r.name === trigger.dataset.ref));
      const picker = "<div class='zz-refs' role='group' aria-label='사례 선택'>" + zzRefs.map((r,i) => "<button type='button' data-ref='"+i+"' aria-pressed='"+(i===first)+"'>"+r.name+"</button>").join("") + "</div>";
      open("지그재그 운영 사례 3개","지그재그 광고관리자","<p>각 사례의 광고관리자 전체 광고 지표입니다. 사례를 고르면 아래에서 원본 화면을 볼 수 있습니다.</p>"+table+picker,zzSources(zzRefs[first]),["운영 전","운영 후"]);
      field("summary").querySelectorAll(".zz-refs button").forEach(btn => btn.onclick = () => {
        field("summary").querySelectorAll(".zz-refs button").forEach(x => x.setAttribute("aria-pressed", String(x === btn)));
        sources = zzSources(zzRefs[Number(btn.dataset.ref)]);
        display(0);
      });
    });
  });
  const metaRefs = [
    {name:"데일리웨어", key:"daily", spend:"1,415만 → 1.12억", sales:"2,053만 → 4.18억", roas:"145% → 372%"},
    {name:"뷰티", key:"beauty", spend:"1,713만 → 1.25억", sales:"2,532만 → 4.75억", roas:"148% → 381%"},
    {name:"패션", key:"fashion", spend:"2,290만 → 1.02억", sales:"2,890만 → 3.68억", roas:"126% → 361%"}
  ];
  function metaSources(ref) {
    return [{url:"/media/meta-ref/"+ref.key+"-before-wm.webp?v=12",caption:ref.name+" · 운영 전 광고관리자 화면"},{url:"/media/meta-ref/"+ref.key+"-after-wm.webp?v=12",caption:ref.name+" · 운영 후 광고관리자 화면"}];
  }
  document.querySelectorAll(".meta-open").forEach(trigger => {
    trigger.setAttribute("aria-haspopup","dialog");
    trigger.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      caseIndex = -1;
      gallery = [];
      const table = "<table class='zz-table'><thead><tr><th>사례</th><th>광고비</th><th>구매 매출</th><th>광고수익률</th></tr></thead><tbody>" + metaRefs.map(r => "<tr><th scope='row'>"+r.name+"</th><td>"+baCell(r.spend)+"</td><td>"+baCell(r.sales)+"</td><td>"+baCell(r.roas)+"</td></tr>").join("") + "</tbody></table>";
      const first = Math.max(0, metaRefs.findIndex(r => r.name === trigger.dataset.ref));
      const picker = "<div class='zz-refs' role='group' aria-label='사례 선택'>" + metaRefs.map((r,i) => "<button type='button' data-ref='"+i+"' aria-pressed='"+(i===first)+"'>"+r.name+"</button>").join("") + "</div>";
      open("메타 운영 사례 3개","메타 광고관리자","<p>각 화면에 보이는 캠페인의 합계입니다. 사례를 고르면 아래에서 원본 화면을 볼 수 있습니다.</p>"+table+picker,metaSources(metaRefs[first]),["운영 전","운영 후"]);
      field("summary").querySelectorAll(".zz-refs button").forEach(btn => btn.onclick = () => {
        field("summary").querySelectorAll(".zz-refs button").forEach(x => x.setAttribute("aria-pressed", String(x === btn)));
        sources = metaSources(metaRefs[Number(btn.dataset.ref)]);
        display(0);
      });
    });
  });
  Array.from(periods.children).forEach((b,i) => b.onclick = () => display(i));
  browse.firstElementChild.onclick = () => gallery[current-1]?.click();
  browse.lastElementChild.onclick = () => gallery[current+1]?.click();
  dialog.addEventListener("keydown", event => {
    if (!gallery.length) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      gallery[current + (event.key === "ArrowLeft" ? -1 : 1)]?.click();
    }
  });
  field("close").onclick = () => dialog.close();
  dialog.addEventListener("click", e => { if(e.target === dialog) {const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();} });

  // Capture zoom viewer: tap (or Enter on) the dialog image to read Naver / Zigzag / Meta captures large.
  const zoomDialog = document.getElementById("zoom-dialog");
  if (zoomDialog) {
    const zvStage = document.getElementById("zoom-stage");
    const zvImage = document.getElementById("zoom-image");
    const zvCaption = document.getElementById("zoom-caption");
    const zvSwitch = document.getElementById("zoom-switch");
    const zvOut = document.getElementById("zoom-out");
    const zvIn = document.getElementById("zoom-in");
    const zvLevel = document.getElementById("zoom-level");
    const zvFit = document.getElementById("zoom-fit");
    const zvOriginal = document.getElementById("zoom-original");
    const zvClose = document.getElementById("zoom-close");
    const ZV_READ_WIDTH = 1200, ZV_MAX = 2.5;
    let zvIndex = 0, zvScale = 1, zvFitScale = 1, zvReady = false;
    const zvCalcFit = () => Math.max(0.05, Math.max(120, zvStage.clientWidth - 16) / (zvImage.naturalWidth || 1600));
    function zvLayout(scale, keepCenter) {
      const before = zvImage.getBoundingClientRect();
      const prevW = before.width || 1, prevH = before.height || 1;
      const cx = (zvStage.scrollLeft + zvStage.clientWidth / 2) / prevW;
      const cy = (zvStage.scrollTop + zvStage.clientHeight / 2) / prevH;
      zvScale = Math.max(zvFitScale, Math.min(ZV_MAX, scale));
      const w = Math.round((zvImage.naturalWidth || 1600) * zvScale);
      zvImage.style.setProperty("--zv-w", w + "px");
      zvLevel.textContent = Math.round(zvScale * 100) + "%";
      zvOut.disabled = zvScale <= zvFitScale * 1.001;
      zvIn.disabled = zvScale >= ZV_MAX - 0.001;
      if (keepCenter) {
        const nh = zvImage.getBoundingClientRect().height || prevH;
        zvStage.scrollLeft = Math.max(0, cx * w - zvStage.clientWidth / 2);
        zvStage.scrollTop = Math.max(0, cy * nh - zvStage.clientHeight / 2);
      }
    }
    function zvInitView() {
      zvReady = true;
      zvFitScale = zvCalcFit();
      const read = Math.min(1, Math.max(zvFitScale, ZV_READ_WIDTH / (zvImage.naturalWidth || 1600)));
      zvLayout(read, false);
      zvStage.scrollLeft = 0;
      zvStage.scrollTop = 0;
    }
    function zvMarkSwitch() {
      zvSwitch.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-pressed", String(i === zvIndex)));
    }
    function zvShow(index) {
      if (index < 0 || index >= sources.length) return;
      zvIndex = index;
      const item = sources[index];
      zvReady = false;
      zvImage.src = item.url;
      zvImage.alt = item.caption;
      zvCaption.textContent = item.caption;
      zvMarkSwitch();
      display(index);
      zvStage.scrollLeft = 0;
      zvStage.scrollTop = 0;
      if (zvImage.complete && zvImage.naturalWidth) zvInitView();
    }
    function openZoom() {
      if (!sources.length || dialog.classList.contains("hub-preview")) return;
      zvIndex = Math.max(0, Math.min(sources.length - 1, current));
      zvSwitch.innerHTML = "";
      const labels = Array.from(periods.children).map(b => b.textContent);
      sources.forEach((item, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = labels[i] || ("화면 " + (i + 1));
        b.setAttribute("aria-pressed", String(i === zvIndex));
        b.onclick = () => zvShow(i);
        zvSwitch.appendChild(b);
      });
      zvSwitch.hidden = sources.length < 2;
      zvCaption.textContent = sources[zvIndex].caption;
      zvImage.alt = sources[zvIndex].caption;
      zvImage.src = sources[zvIndex].url;
      zvImage.style.removeProperty("--zv-w");
      zvLevel.textContent = "100%";
      zvOut.disabled = true;
      zvIn.disabled = false;
      zvReady = false;
      if (!zoomDialog.open) zoomDialog.showModal();
      zvStage.scrollLeft = 0;
      zvStage.scrollTop = 0;
      if (zvImage.complete && zvImage.naturalWidth) zvInitView();
    }
    zvImage.addEventListener("load", () => { if (zoomDialog.open) zvInitView(); });
    zvClose.onclick = () => zoomDialog.close();
    zoomDialog.addEventListener("close", () => { zvReady = false; if (dialog.open) image.focus(); });
    zoomDialog.addEventListener("click", e => { if (e.target === zoomDialog) zoomDialog.close(); });
    zvOut.onclick = () => zvLayout(zvScale / 1.35, true);
    zvIn.onclick = () => zvLayout(zvScale * 1.35, true);
    zvFit.onclick = () => { zvFitScale = zvCalcFit(); zvLayout(zvFitScale, false); zvStage.scrollLeft = 0; zvStage.scrollTop = 0; };
    zvOriginal.onclick = () => zvLayout(1, true);
    zoomDialog.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft" && sources.length > 1) { e.preventDefault(); zvShow(zvIndex - 1); }
      else if (e.key === "ArrowRight" && sources.length > 1) { e.preventDefault(); zvShow(zvIndex + 1); }
      else if (e.key === "+" || e.key === "=") { e.preventDefault(); zvLayout(zvScale * 1.35, true); }
      else if (e.key === "-") { e.preventDefault(); zvLayout(zvScale / 1.35, true); }
    });
    // mouse drag pans; touch uses native scroll + pinch zoom (touch-action on .zv-stage)
    let zvDrag = null;
    zvStage.addEventListener("pointerdown", e => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      zvDrag = { x: e.clientX, y: e.clientY, l: zvStage.scrollLeft, t: zvStage.scrollTop };
      zvStage.classList.add("dragging");
      try { zvStage.setPointerCapture(e.pointerId); } catch (_) {}
    });
    zvStage.addEventListener("pointermove", e => {
      if (!zvDrag) return;
      zvStage.scrollLeft = zvDrag.l - (e.clientX - zvDrag.x);
      zvStage.scrollTop = zvDrag.t - (e.clientY - zvDrag.y);
    });
    const zvEndDrag = () => { zvDrag = null; zvStage.classList.remove("dragging"); };
    zvStage.addEventListener("pointerup", zvEndDrag);
    zvStage.addEventListener("pointercancel", zvEndDrag);
    zvImage.addEventListener("dragstart", e => e.preventDefault());
    window.addEventListener("resize", () => {
      if (!zoomDialog.open || !zvReady) return;
      const wasFit = zvScale <= zvFitScale * 1.02;
      zvFitScale = zvCalcFit();
      zvLayout(wasFit ? zvFitScale : zvScale, !wasFit);
    });
    dialog.addEventListener("close", () => { if (zoomDialog.open) zoomDialog.close(); });
    image.addEventListener("click", openZoom);
    image.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openZoom(); } });
  }
})();
