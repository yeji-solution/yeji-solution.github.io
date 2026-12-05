(() => {
  const dialog = document.getElementById("evidence-dialog");
  const field = id => document.getElementById("evidence-" + id);
  const image = field("image");
  const viewer = image.parentElement;
  const periods = field("periods");
  const zoom = field("zoom");
  const notes = {
    "정수 필터":"생수 대신 집에서 물을 거르는 상황을 제시하고, 필터와 주전자 이미지를 함께 보여줍니다.",
    "경추 베개":"목을 짚은 사람과 베개의 측면 형태를 함께 배치해 사용 장면을 설명합니다.",
    "에센스":"분홍색 배경에서 제품과 모델을 함께 보여주고, 할인 혜택을 별도로 강조합니다.",
    "공기 관리 제품":"실내 공간 위에 방패 이미지를 겹쳐 항균 메시지를 전달합니다.",
    "어린이 유산균":"아이 사진과 질문형 문구로 시작해 보호자가 제품에 관심을 갖도록 구성했습니다.",
    "헤어 제품 할인":"주황색 행사 배경에 여러 제품을 모아 보여주고 묶음 구매 혜택을 강조합니다.",
    "간식 체험가":"체험 가격을 가장 크게 배치하고 아래에 선택할 수 있는 상품을 보여줍니다.",
    "영양제 1+1":"한 개를 사면 한 개를 더 받는 혜택을 제품 사진보다 먼저 읽도록 구성했습니다.",
    "캐릭터 소품":"상자에서 캐릭터가 나오는 장면으로 소품의 모양과 개성을 보여줍니다.",
    "변기 세정제":"변기 사용 장면과 제품을 좌우에 배치해 용도를 한눈에 알 수 있습니다.",
    "주방 세제":"여러 제품 앞에 행사 가격을 크게 배치한 프로모션 소재입니다.",
    "샤워 필터":"푸른 배경에 샤워기와 물방울을 배치해 설치 후 사용 장면을 전달합니다.",
    "칫솔 행사":"칫솔과 기획 구성을 나란히 보여주고 하단 띠에 행사 가격을 표시합니다.",
    "선케어":"푸른 배경과 제품 중심 구도로 자외선 차단 메시지를 강조합니다.",
    "진정 크림":"제품과 사용 시간을 함께 보여주며 진정에 초점을 둔 문구를 강조합니다.",
    "바디 케어":"피부 고민을 먼저 제시하고 질감 확대 이미지와 제품을 함께 배치했습니다."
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
  let gallery = [];
  let current = 0;
  let caseIndex = -1;
  let sources = [];
  function setZoom(on) {
    viewer.classList.toggle("is-zoomed", on);
    viewer.style.setProperty("--large-width", Math.max(image.naturalWidth, viewer.clientWidth * 1.65) + "px");
    zoom.setAttribute("aria-pressed", String(on));
    zoom.textContent = on ? "화면에 맞추기" : "원본 크기로 확대";
    viewer.scrollLeft = 0;
  }
  function display(index) {
    const item = sources[index];
    const rows = field("rows");
    rows.hidden = caseIndex < 0;
    rows.innerHTML = caseIndex < 0 ? "" : "<table><caption>캠페인별 상세 · "+(index === 0 ? "9월" : "10월")+"</caption><thead><tr><th>캠페인</th><th>"+(caseIndex === 0 ? "평균 클릭당 비용" : "구매완료 수")+"</th><th>광고수익률</th></tr></thead><tbody>"+campaignRows[caseIndex][index].map(row=>"<tr><th scope='row'>"+row[0]+"</th><td>"+row[1]+"</td><td>"+row[2]+"</td></tr>").join("")+"</tbody></table>";
    image.src = item.url;
    image.alt = item.caption;
    field("caption").textContent = item.caption;
    setZoom(false);
    Array.from(periods.children).forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
  }
  function open(title, kind, html, items) {
    field("title").textContent = title;
    dialog.classList.toggle("hub-preview", kind === "인사이트 허브");
    zoom.hidden = kind === "인사이트 허브";
    field("kind").textContent = kind;
    field("summary").innerHTML = html;
    sources = items;
    periods.hidden = items.length === 1;
    display(0);
    browse.hidden = !gallery.length;
    if (gallery.length) {
      browse.querySelector("span").textContent = (current+1)+" / "+gallery.length;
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
      const rows = index === 0 ? [
        ["평균 클릭당 비용","2,121원","1,065원"],["총 광고비","1,216만 원","2,152만 원"],["구매완료 광고수익률","902.37%","1,193.08%"]
      ] : [["표에 표시된 캠페인","3개","4개"],["구매완료 수 합계","2건","470건"],["캠페인별 광고수익률","자료 미표시","958% ~ 2,178%"]];
      const scope = index === 0 ? "각 월의 캠페인 64개 집계 기준입니다." : "표에 나온 캠페인의 구성과 수가 다릅니다. 구매완료 수는 표시된 행의 합계이며, 10월 광고수익률은 캠페인별 범위입니다.";
      const table = "<table><thead><tr><th>지표</th><th>대행 전 · 9월</th><th>대행 후 · 10월</th></tr></thead><tbody>" + rows.map(row => "<tr><th scope='row'>"+row[0]+"</th><td>"+row[1]+"</td><td>"+row[2]+"</td></tr>").join("")+"</tbody></table>";
      open(button.closest("article").querySelector("h4").textContent,"2026년 운영 사례","<p>"+scope+"</p>"+table,[{url:button.dataset.before,caption:"대행 전 · 2026년 9월 원본 표"},{url:button.dataset.after,caption:"대행 후 · 2026년 10월 원본 표"}]);
    };
  });
  document.querySelectorAll(".evidence figure a,.evidence-links a[href$='.png']").forEach(link => {
    link.setAttribute("aria-haspopup","dialog");
    link.onclick = event => {
      event.preventDefault();
      caseIndex = -1;
      const panel = link.closest(".creative-panel");
      gallery = panel ? Array.from(panel.querySelectorAll("figure a")) : [];
      current = gallery.indexOf(link);
      const figure = link.closest("figure");
      const title = figure?.querySelector("strong")?.textContent || figure?.querySelector("figcaption")?.textContent || "메타 운영 화면";
      const kind = link.closest(".creative-panel")?.querySelector("h4").textContent.replace(/ 8종$/,"") || (link.closest(".hub-grid") ? "인사이트 허브" : "메타 광고");
      const note = Array.from(figure?.querySelectorAll(".hub-screen dd") || [], item => item.textContent).join(" ") || notes[title] || figure?.querySelector("figcaption")?.textContent || "신규 고객과 재방문 고객을 나누어 살펴본 운영 화면입니다.";
      open(title,kind,"<p>"+note+"</p>",[{url:link.href,caption:title+" · 상세 이미지"}]);
    };
  });
  Array.from(periods.children).forEach((b,i) => b.onclick = () => display(i));
  browse.firstElementChild.onclick = () => gallery[current-1]?.click();
  browse.lastElementChild.onclick = () => gallery[current+1]?.click();
  zoom.onclick = () => setZoom(!viewer.classList.contains("is-zoomed"));
  field("close").onclick = () => dialog.close();
  dialog.addEventListener("click", e => { if(e.target === dialog) {const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();} });
})();
