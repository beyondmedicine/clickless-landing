// scroll reveal + count-up
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add("in");
      el.querySelectorAll("[data-count]").forEach(countUp);
      el.querySelectorAll(".bar-fill").forEach(
        (b) => (b.style.width = b.dataset.w + "%"),
      );
      io.unobserve(el);
    }),
  { threshold: 0.2 },
);

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

function countUp(el) {
  if (el.dataset.done) return;
  el.dataset.done = 1;
  const end = +el.dataset.count,
    comma = el.dataset.fmt === "comma",
    dur = 1500,
    t0 = performance.now();
  const step = (t) => {
    const p = Math.min((t - t0) / dur, 1),
      v = Math.round(end * (1 - Math.pow(1 - p, 3)));
    el.textContent = comma ? v.toLocaleString("ko-KR") : v;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// clinics (2026.12.22 기준, 사용 승인 의료기관 · rx=실처방)
const CLINICS = [
  ["한림대학교 성심병원 치과", "", 1],
  ["케이구강악안면외과치과의원", "031-713-2879", 1],
  ["바른정치과의원", "", 1],
  ["서울삼성치과", "032-567-5755", 1],
  ["리빙웰치과병원", "031-916-8020", 1],
  ["서울중심치과", "042-257-2879", 1],
  ["스마트한결치과", "031-342-2828", 1],
  ["연세미래엔미소치과병원", "02-441-2275", 1],
  ["중랑퍼스트치과", "02-2209-2897", 1],
  ["두리치과의원", "", 1],
  ["천안바른치과", "041-554-7528", 1],
  ["티엠디치과", "031-841-2875", 1],
  ["청주서울좋은치과병원", "043-263-7528", 1],
  ["바른얼굴치과교정과의원", "", 1],
  ["서울본치과", "02-3280-2875", 1],
  ["디지털스마일 치과의원", "042-721-2820", 1],
  ["래미안서울치과의원", "02-882-2825", 1],
  ["상아치과교정과치과의원", "031-791-2822", 1],
  ["상아치과의원", "033-763-3477", 1],
  ["포도나무치과", "032-421-2855", 1],
  ["상암하늘치과의원", "02-375-8278", 1],
  ["가디언즈치과의원", "02-771-1400", 1],
  ["구로좋은치과", "02-857-0028", 1],
  ["드림분당예치과병원", "031-713-2875", 1],
  ["로덴예인치과", "02-475-2875", 1],
  ["로덴치과 경성대부경대점", "051-989-2875", 1],
  ["서울디아치과의원", "02-2039-2872", 1],
  ["서울유플란트치과의원", "02-957-2879", 1],
  ["스타시티치과", "02-462-8275", 1],
  ["엔와이치과", "02-867-7528", 1],
  ["연세굿플란트치과", "02-423-2801", 1],
  ["연세에스치과", "031-707-1875", 1],
  ["연세크리스탈치과의원", "052-710-3100", 1],
  ["지디플란트치과의원", "", 1],
  ["탑플랜치과의원", "02-2668-2804", 1],
  ["트리플에스치과교정과구강악안면외과치과의원", "044-414-9528", 1],
  ["튼튼치과의원", "02-512-2833", 1],
  ["동암굿모닝치과의원", "", 1],
  ["성누가치과", "", 1],
  ["연세바로치과교정과치과의원", "031-386-2879", 1],
  ["경희마루치과", "031-258-6868", 1],
  ["서울매스티지치과", "02-3446-8275", 1],
  ["서울센텀턱구강내과치과", "02-627-7285", 1],
  ["연세고운미소치과 서울대입구점", "02-875-7522", 1],
  ["연세바른치과의원", "02-978-2275", 1],
  ["연세온치과의원", "02-2672-5735", 1],
  ["다인치과", "031-663-7977", 1],
  ["모아치과병원", "061-683-1570", 1],
  ["브레인치과의원", "032-214-2888", 1],
  ["선한마음치과의원", "02-938-5974", 1],
  ["연세앤치과", "", 1],
  ["연세이엔오치과", "02-733-2872", 1],
  ["이안치과 광명", "02-891-0075", 1],
  ["이음턱편한치과", "02-6745-2754", 1],
  ["치아나라치과교정과치과의원", "031-594-1028", 1],
  ["파주연세세브란스치과의원", "031-943-7522", 1],
  ["나은병원", ""],
  ["내추럴치과", "032-523-2080"],
  ["노블리안 치과의원", "032-326-5275"],
  ["다산리더스치과의원", "031-566-2879"],
  ["단국대 치과병원", ""],
  ["단국대학교 치과병원", "041-550-0271"],
  ["더프라임치과", "031-676-7528"],
  ["독일웰 치과의원", "02-2057-2829"],
  ["동탄키움치과", "031-874-8844"],
  ["두서울치과의원", "031-715-2275"],
  ["라임나무치과병원", "02-754-2879"],
  ["문치과의원", "02-593-2875"],
  ["미소안치과", "02-855-2811"],
  ["미소플란트치과", "1644-9928"],
  ["바른마음치과", "055-795-2828"],
  ["배곧치과의원", "031-433-2822"],
  ["베이직치과", "053-746-2879"],
  ["보스턴바우치과", ""],
  ["분당서울대병원 구강악안면외과", "031-787-2780"],
  ["쁘띠치과", ""],
  ["삼성바이오치과", "032-821-2876"],
  ["삼성사랑니졸업치과", "02-2138-2802"],
  ["삼성큐치과의원", "031-415-2804"],
  ["서산웰치과의원", "041-668-2878"],
  ["서울다은치과의원", "02-467-2080"],
  ["서울스카이치과", "02-928-2807"],
  ["서울이수플란트치과", "02-3477-2875"],
  ["서울진정치과", "031-838-7528"],
  ["서울탑치과", "02-2062-7528"],
  ["센트럴 치과", "02-2233-2879"],
  ["안승민치과", ""],
  ["얼굴에 미소치과의원", "031-573-2875"],
  ["연세고운미소치과 신촌1호점", "02-3143-6321"],
  ["연세고운미소치과의원", "02-875-7522"],
  ["연세구강내과치과의원", "032-425-9996"],
  ["연세꿈꾸는치과교정과 평택지제점", "031-618-2828"],
  ["연세바로치과", ""],
  ["연세보스톤치과", "031-444-2875"],
  ["연세여우치과", ""],
  ["연세정직한치과의원", "02-582-7575"],
  ["연세희망치과의원", "031-972-3285"],
  ["원주365안심플란트치과의원", ""],
  ["윈치과병원", "031-399-5226"],
  ["유어스치과", "055-364-7600"],
  ["이노치과", "02-354-7070"],
  ["이대목동병원", "02-2650-2720"],
  ["이대서울병원", "02-6986-3403"],
  ["이빛나치과", "031-730-2014"],
  ["이스타치과", "02-578-2833"],
  ["이천예치과", "031-631-2275"],
  ["장안연세치과의원", "031-247-2597"],
  ["전남대치과병원", ""],
  ["전남대학교치과병원", ""],
  ["정성플러스치과", "02-3661-2875"],
  ["조원석치과의원", "041-547-0007"],
  ["즐거운치과의원", "053-811-2275"],
  ["지동욱치과", ""],
  ["청아치과의원", "031-638-6938"],
  ["하나로치과의원", "031-942-2890"],
  ["한림대학교병원 치과", ""],
  ["한림대학교성심병원", "031-380-3870"],
  ["한림대학교성심병원", "031-380-3870"],
  ["해운대 백병원", ""],
  ["형제치과의원", "02-2690-7222"],
  ["화이트치과의원", "02-3426-0028"],
  ["힐링치과", "031-997-0242"],
];

(() => {
  const rxEl = document.getElementById("clRx"),
    okEl = document.getElementById("clOk"),
    q = document.getElementById("clQuery"),
    list = document.getElementById("clList"),
    more = document.getElementById("clMore");
  let opened = false;
  const esc = (s) =>
    s.replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
    );
  const card = ([n, t, rx]) =>
    `<div class="cl-card${rx ? " rx" : ""}"><b>${esc(n)}</b>${t ? `<a href="tel:${t.replace(/-/g, "")}">${t}</a>` : "<span>전화번호는 병원에 문의</span>"}</div>`;
  const render = () => {
    const k = q.value.trim().replace(/\s+/g, "").toLowerCase();
    const hit = CLINICS.filter(
      ([n, t]) =>
        !k ||
        n.replace(/\s+/g, "").toLowerCase().includes(k) ||
        t.replace(/-/g, "").startsWith(k.replace(/-/g, "")),
    );
    const rx = hit.filter((c) => c[2]),
      ok = hit.filter((c) => !c[2]);
    rxEl.innerHTML =
      rx.map(card).join("") || '<p class="cl-empty">검색 결과가 없어요.</p>';
    okEl.innerHTML =
      ok.map(card).join("") || '<p class="cl-empty">검색 결과가 없어요.</p>';
    document.getElementById("clRxN").textContent = rx.length + "곳";
    document.getElementById("clOkN").textContent = ok.length + "곳";
    document.getElementById("clCount").textContent = k ? `${hit.length}곳` : "";
    // 검색 중에는 결과를 가리지 않고, 검색어를 지우면 다시 접는다
    list.classList.toggle("folded", !opened && !k);
  };

  // 접힌 목록 펼치기
  const finish = () => {
    list.classList.remove("folded", "opening");
    list.style.height = "";
  };
  const open = (animate) => {
    if (opened) return;
    opened = true;
    more.setAttribute("aria-expanded", "true");
    if (!animate || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return finish();
    list.style.height = list.offsetHeight + "px";
    list.classList.replace("folded", "opening");
    list.offsetHeight; // 시작 높이를 확정해야 transition이 걸린다
    list.style.height = list.scrollHeight + "px";
    setTimeout(finish, 950);
  };
  more.addEventListener("click", () => {
    list.focus({ preventScroll: true });
    open(true);
  });
  // Tab 이동이나 페이지 내 찾기로 가려진 병원에 닿으면 목록이 안쪽에서 스크롤되므로, 바로 펼쳐서 보여준다
  list.addEventListener("scroll", () => {
    const y = list.scrollTop;
    if (opened || !y) return;
    open(false);
    window.scrollBy({ top: y, behavior: "instant" });
  });
  document.getElementById("clTotal").textContent = CLINICS.length;
  q.addEventListener("input", render);
  render();
})();

// self check
const items = [...document.querySelectorAll(".check-item")],
  out = document.getElementById("checkResult");
const toggle = (it) => {
  it.classList.toggle("on");
  it.setAttribute("aria-checked", it.classList.contains("on"));
  const n = items.filter((i) => i.classList.contains("on")).length;
  out.innerHTML =
    n === 0
      ? "항목을 선택하면 결과가 여기에 표시됩니다."
      : n <= 1
        ? `<b>${n}개</b> 해당 — 지금은 가벼운 신호일 수 있어요. 증상이 반복되면 치과 상담을 권해요.`
        : n <= 3
          ? `<b>${n}개</b> 해당 — 턱관절장애 초기 신호일 수 있어요. 방치하면 만성화되기 쉬우니 치과 상담을 받아 보세요.`
          : `<b>${n}개</b> 해당 — 턱관절장애 가능성이 높아요. 치과 진료를 받고 클릭리스 처방이 필요한지 상담해 보세요.`;
};

items.forEach((it) => {
  it.addEventListener("click", () => toggle(it));
  it.addEventListener("keydown", (e) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      toggle(it);
    }
  });
});

// tabs
document.querySelectorAll(".tab").forEach((t) =>
  t.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((x) => {
      x.classList.toggle("on", x === t);
      x.setAttribute("aria-selected", x === t);
    });
    document
      .querySelectorAll(".panel")
      .forEach((p) =>
        p.classList.toggle("on", p.id === "panel-" + t.dataset.tab),
      );
    document.getElementById("dash").hidden = t.dataset.tab !== "d";
  }),
);
