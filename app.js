/* TO DO 웹앱 */
(function () {
  "use strict";

  // ============ 아이콘 (색은 모두 글자색을 따라감 → 다크 모드 자동) ============
  const SV = (w, h, inner, extra) => '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '" fill="none" aria-hidden="true"' + (extra || "") + ">" + inner + "</svg>";
  const ST = 'stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
  const IC = {
    left: SV(14, 14, '<path d="M8.5 2.5L4 7l4.5 4.5" ' + ST + ' stroke-width="1.9"/>'),
    right: SV(14, 14, '<path d="M5.5 2.5L10 7l-4.5 4.5" ' + ST + ' stroke-width="1.9"/>'),
    back: SV(24, 24, '<path d="M15 4.5L7.5 12l7.5 7.5" ' + ST + ' stroke-width="2.2"/>'),
    chev: SV(10, 6, '<path d="M8.9 0.9L4.9 4.9L0.9 0.9" ' + ST + ' stroke-width="1.8"/>'),
    x: SV(12, 12, '<path d="M3 3l6 6M9 3l-6 6" ' + ST + ' stroke-width="1.6"/>'),
    chevR: SV(8, 14, '<path d="M1.5 1.5L6.5 7l-5 5.5" ' + ST + ' stroke-width="1.8"/>'),
    // 빈 체크박스도 선으로 그려서 좌우 두께가 똑같이 보이게
    checkOff: '<svg class="ckoff" width="33" height="44" viewBox="0 0 33 44" fill="none" aria-hidden="true"><rect x="6.75" y="8.75" width="19.5" height="26.5" rx="7.25" stroke="currentColor" stroke-width="1.5"/></svg>',
    checkOn: '<svg width="33" height="44" viewBox="0 0 33 44" fill="none" aria-hidden="true"><rect x="6" y="8" width="21" height="28" rx="8" fill="currentColor"/><path d="M21.2 18.6L14.8 25L11.8 22" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--bg)"/></svg>',
    check20: SV(20, 20, '<path d="M15.5 6.5L8.5 13.5L5 10" ' + ST + ' stroke-width="2"/>'),
    grip: SV(20, 20, '<path d="M4 7.5h12M4 12.5h12" ' + ST + ' stroke-width="1.8"/>'),
    minus: '<span class="minus">' + SV(12, 12, '<path d="M2.5 6h7" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>') + "</span>",
    plus: SV(12, 12, '<path d="M6 1.5v9M1.5 6h9" ' + ST + ' stroke-width="1.8"/>'),
    minus12: SV(12, 12, '<path d="M1.5 6h9" ' + ST + ' stroke-width="1.8"/>'),
    reset: SV(20, 20, '<path d="M4.68 6.27A6.5 6.5 0 1 1 3.89 12.22" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.68 2.67v3.6h3.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'),
    trash: SV(20, 20, '<path d="M3.5 5.5h13M8 5.5V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1.5M5 5.5l.8 10.1a1.5 1.5 0 0 0 1.5 1.4h5.4a1.5 1.5 0 0 0 1.5-1.4L15 5.5M8.3 8.5v5.5M11.7 8.5v5.5" ' + ST + ' stroke-width="1.6"/>'),
    gear: SV(22, 22, '<circle cx="5" cy="11" r="1.7" fill="currentColor"/><circle cx="11" cy="11" r="1.7" fill="currentColor"/><circle cx="17" cy="11" r="1.7" fill="currentColor"/>'),
    pen: SV(12, 12, '<path d="M1.8 10.2l.5-2.2L7.9 2.4a1 1 0 0 1 1.4 0l.3.3a1 1 0 0 1 0 1.4L4 9.7z" ' + ST + ' stroke-width="1.4"/>'),
    // 평가 표시 (○ △ ✕)
    good: (s) => SV(s, s, '<circle cx="' + s / 2 + '" cy="' + s / 2 + '" r="' + (s * 0.36) + '" stroke="currentColor" stroke-width="' + (s > 11 ? 1.6 : 1.3) + '"/>'),
    mid: (s) => '<svg width="' + s + '" height="' + s + '" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M5 1.6L8.8 8.2H1.2z" stroke="currentColor" stroke-width="' + (s > 11 ? 1 : 1.2) + '" stroke-linejoin="round"/></svg>',
    bad: (s) => '<svg width="' + s + '" height="' + s + '" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M2 2l6 6M8 2L2 8" stroke="currentColor" stroke-width="' + (s > 11 ? 1.1 : 1.3) + '" stroke-linecap="round"/></svg>',
  };
  // 분류 타입 아이콘
  // 분류 타입 아이콘: 20px 칸, 선 두께 1.8로 통일한 픽토그램
  const TW = ' stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  const TIC = {
    check: SV(20, 20, '<rect x="3" y="3" width="14" height="14" rx="4"' + TW + '/><path d="M7 10.2l2.2 2.2L13.2 8"' + TW + "/>"),
    habit: SV(20, 20, '<path d="M16.6 10A6.6 6.6 0 1 1 14.7 5.3"' + TW + '/><path d="M16.8 3.2v3.3h-3.3"' + TW + "/>"),
    record: SV(20, 20, '<path d="M2.8 9h14.4"' + TW + '/><path d="M3.4 9c.3 4.3 3 7.2 6.6 7.2s6.3-2.9 6.6-7.2"' + TW + '/><path d="M5.6 9c0-2.6 2-4.5 4.4-4.5s4.4 1.9 4.4 4.5"' + TW + "/>"),
    number: SV(20, 20, '<rect x="3" y="3" width="14" height="14" rx="4"' + TW + '/><path d="M7 8.2h6"' + TW + "/>"),
    event: SV(20, 20, '<rect x="3" y="4.5" width="14" height="12.5" rx="4"' + TW + '/><path d="M3.4 8.8h13.2M7 2.8v3.2M13 2.8v3.2"' + TW + "/>"),
  };
  // 메모 도구 (같은 굵기·크기로 정돈)
  const TOOLS = {
    bold: SV(20, 20, '<path d="M6 3.5h4.8a3.1 3.1 0 0 1 0 6.2H6zM6 9.7h5.6a3.4 3.4 0 0 1 0 6.8H6z"' + TW + "/>"),
    check: TIC.check,
    bullet: SV(20, 20, '<path d="M4 5.5h.01M4 10h.01M4 14.5h.01" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M8 5.5h9M8 10h9M8 14.5h9"' + TW + "/>"),
    divider: SV(20, 20, '<path d="M3 10h14"' + TW + "/>"),
  };

  // ============ 도우미 ============
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const pad2 = (n) => (n < 10 ? "0" : "") + n;
  const key = (d) => d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  const parseKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
  const todayKey = () => key(new Date());
  const ymKey = (y, m) => y + "-" + pad2(m + 1);
  const josa = (w) => { const c = (w || "").trim().slice(-1).charCodeAt(0); if (c >= 0xac00 && c <= 0xd7a3) return (c - 0xac00) % 28 ? "을" : "를"; return "을"; };
  const WD = ["일", "월", "화", "수", "목", "금", "토"];

  // 햅틱: 안드로이드는 진동, 아이폰(iOS 18+)은 숨은 스위치를 눌러 기본 햅틱을 냄
  const hapEl = document.createElement("label");
  hapEl.className = "hap";
  hapEl.innerHTML = '<input type="checkbox" switch tabindex="-1">';
  document.body.appendChild(hapEl);
  function haptic() {
    try { if (navigator.vibrate && navigator.vibrate(8)) return; } catch (e) {}
    const a = document.activeElement;
    if (a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA" || a.isContentEditable)) return; // 입력 중엔 키보드가 내려가지 않게 생략
    try { hapEl.click(); } catch (e) {}
  }

  // ============ 저장 (IndexedDB, 실패 시 localStorage) ============
  const DB = {
    db: null,
    open() {
      return new Promise((res) => {
        try {
          const r = indexedDB.open("todo-app", 1);
          r.onupgradeneeded = () => r.result.createObjectStore("kv");
          r.onsuccess = () => { this.db = r.result; res(); };
          r.onerror = () => res();
        } catch (e) { res(); }
      });
    },
    get(k) {
      return new Promise((res) => {
        if (!this.db) { try { res(JSON.parse(localStorage.getItem("todo-app:" + k) || "null")); } catch (e) { res(null); } return; }
        const t = this.db.transaction("kv").objectStore("kv").get(k);
        t.onsuccess = () => res(t.result || null);
        t.onerror = () => res(null);
      });
    },
    set(k, v) {
      if (!this.db) { try { localStorage.setItem("todo-app:" + k, JSON.stringify(v)); } catch (e) {} return; }
      try { this.db.transaction("kv", "readwrite").objectStore("kv").put(v, k); } catch (e) {}
    },
  };

  const DEFAULT = () => ({
    v: 2,
    cats: [
      { id: "todo", name: "일정", type: "check", fixed: true },
      { id: uid(), name: "습관", type: "habit" },
      { id: uid(), name: "식단", type: "record" },
      { id: uid(), name: "몸무게", type: "number" },
    ],
    data: {},
    rate: {},
    habit: {},
    memo: { blocks: [] },
    flags: { habitCat: true, order1: true, evCat: true, order2: true, order3: true, name2: true, merge1: true, name3: true },
  });

  let S = DEFAULT();
  const UI = { cat: "todo", sel: todayKey(), y: 0, m: 0, tab: 0 };
  let saveT = 0;
  function save() { S.updatedAt = Date.now(); clearTimeout(saveT); saveT = setTimeout(() => DB.set("state", compact(S)), 250); Sync.schedule(); }
  function saveNow() { clearTimeout(saveT); DB.set("state", compact(S)); }
  // 오래 써도 가볍게: 빈 날짜·빈 목록·지운 분류의 찌꺼기·기본값(안 한 일) 표시를 저장하지 않음
  function compact(st) {
    const ids = {};
    st.cats.forEach((c) => { ids[c.id] = 1; });
    ["data", "rate", "habit"].forEach((sec) => {
      const o = st[sec] || {};
      Object.keys(o).forEach((cid) => {
        const b = o[cid];
        if (!ids[cid] || !b || typeof b !== "object") { delete o[cid]; return; }
        Object.keys(b).forEach((k) => {
          const v = b[k];
          if (v === "" || v == null || (Array.isArray(v) && !v.length)) delete b[k];
          else if (Array.isArray(v)) v.forEach((it) => { if (it && typeof it === "object" && it.d === false) delete it.d; });
        });
        if (!Object.keys(b).length) delete o[cid];
      });
    });
    if (st.man) { const tb = (st.data && st.data.todo) || {}; Object.keys(st.man).forEach((k) => { if (!Array.isArray(tb[k]) || !tb[k].length) delete st.man[k]; }); if (!Object.keys(st.man).length) delete st.man; }
    return st;
  }

  const cat = () => S.cats.find((c) => c.id === UI.cat) || S.cats[0];
  const bucket = (cid) => (S.data[cid] = S.data[cid] || {});
  const items = (cid, k) => { const b = bucket(cid); return Array.isArray(b[k]) ? b[k] : []; };
  function setItems(cid, k, arr) { const b = bucket(cid); if (arr.length) b[k] = arr; else delete b[k]; save(); }
  const rates = (cid) => (S.rate[cid] = S.rate[cid] || {});

  // ---- 습관 ----
  const habitsOf = (cid, y, m) => ((S.habit[cid] || {})[ymKey(y, m)] || []);
  // 요일로 정한 습관(days: 0=일 … 6=토)은 그 요일에, 예전 간격 습관은 n일마다
  const ALLD = [0, 1, 2, 3, 4, 5, 6];
  const WORDER = [1, 2, 3, 4, 5, 6, 0]; // 월요일부터
  const isDue = (h, dt) => (Array.isArray(h.days) ? h.days.indexOf(dt.getDay()) >= 0 : dt.getDate() >= (h.start || 1) && (dt.getDate() - (h.start || 1)) % Math.max(1, h.every || 1) === 0);
  function dayHabits(cid, k) {
    const dt = parseKey(k);
    const done = items(cid, k);
    return habitsOf(cid, dt.getFullYear(), dt.getMonth()).filter((h) => isDue(h, dt) || done.indexOf(h.id) >= 0).map((h) => ({ h, done: done.indexOf(h.id) >= 0 }));
  }
  const everyLabel = (n) => (n <= 1 ? "매일" : n + "일마다");
  const habitLabel = (h) => {
    if (!Array.isArray(h.days)) return everyLabel(h.every);
    if (h.days.length === 7) return "매일";
    if (!h.days.length) return "요일 없음";
    return WORDER.filter((x) => h.days.indexOf(x) >= 0).map((x) => WD[x]).join(",");
  };

  // ---- 식단 ----
  const MEALS = ["아침", "점심", "저녁", "간식"];
  const RANK = { 아침: 0, 점심: 1, 저녁: 2 };
  function insertMeal(arr, it) {
    const a = arr.slice();
    if (RANK[it.meal] === undefined) { a.push(it); return a; }
    const i = a.findIndex((x) => RANK[x.meal] !== undefined && RANK[x.meal] > RANK[it.meal]);
    if (i < 0) a.push(it); else a.splice(i, 0, it);
    return a;
  }
  const RATES = [["good", "좋아요"], ["mid", "보통이에요"], ["bad", "아쉬워요"]];

  // ============ 오늘로 맞추기 ============
  function goToday() {
    const t = new Date();
    UI.sel = key(t);
    UI.y = t.getFullYear();
    UI.m = t.getMonth();
  }

  // ---- 공휴일 (우주항공청 월력요항 기준, 2025~2028 / 그 밖의 해는 양력 공휴일만) ----
  const HOL = (() => {
    const o = {};
    const add = (y, list) => list.split(",").forEach((x) => { const [md, n] = x.split(":"); o[y + "-" + md] = n; });
    add(2025, "01-01:신정,01-27:임시공휴일,01-28:설날,01-29:설날,01-30:설날,03-01:삼일절,03-03:대체휴일,05-05:어린이날,05-06:대체휴일,06-03:대통령 선거,06-06:현충일,08-15:광복절,10-03:개천절,10-05:추석,10-06:추석,10-07:추석,10-08:대체휴일,10-09:한글날,12-25:크리스마스");
    add(2026, "01-01:신정,02-16:설날,02-17:설날,02-18:설날,03-01:삼일절,03-02:대체휴일,05-01:노동절,05-05:어린이날,05-24:부처님오신날,05-25:대체휴일,06-03:지방선거,06-06:현충일,07-17:제헌절,08-15:광복절,08-17:대체휴일,09-24:추석,09-25:추석,09-26:추석,10-03:개천절,10-05:대체휴일,10-09:한글날,12-25:크리스마스");
    add(2027, "01-01:신정,02-06:설날,02-07:설날,02-08:설날,02-09:대체휴일,03-01:삼일절,05-01:노동절,05-03:대체휴일,05-05:어린이날,05-13:부처님오신날,06-06:현충일,07-17:제헌절,07-19:대체휴일,08-15:광복절,08-16:대체휴일,09-14:추석,09-15:추석,09-16:추석,10-03:개천절,10-04:대체휴일,10-09:한글날,10-11:대체휴일,12-25:크리스마스,12-27:대체휴일");
    add(2028, "01-01:신정,01-26:설날,01-27:설날,01-28:설날,03-01:삼일절,04-12:국회의원 선거,05-01:노동절,05-02:부처님오신날,05-05:어린이날,06-06:현충일,07-17:제헌절,08-15:광복절,10-02:추석,10-03:추석,10-04:추석,10-05:대체휴일,10-09:한글날,12-25:크리스마스");
    return o;
  })();
  const SOLAR = { "01-01": "신정", "03-01": "삼일절", "05-05": "어린이날", "06-06": "현충일", "08-15": "광복절", "10-03": "개천절", "10-09": "한글날", "12-25": "크리스마스" };
  function holiday(k) {
    const y = +k.slice(0, 4);
    if (y >= 2025 && y <= 2028) return HOL[k] || "";
    const md = k.slice(5);
    if (y >= 2026 && md === "05-01") return "노동절";
    if (y >= 2026 && md === "07-17") return "제헌절";
    return SOLAR[md] || "";
  }

  // ---- 약속: 시작 날짜 칸에 저장, 여러 날이면 끝 날짜(e)를 함께 ----
  function evAll(cid) {
    const b = bucket(cid), out = [];
    Object.keys(b).forEach((k) => { if (Array.isArray(b[k])) b[k].forEach((it) => out.push({ it, s: k, e: it.e && it.e > k ? it.e : k })); });
    return out.sort((a, b) => (a.s < b.s ? -1 : a.s > b.s ? 1 : b.e > a.e ? 1 : b.e < a.e ? -1 : 0));
  }
  const evOn = (cid, k) => evAll(cid).filter((x) => x.s <= k && x.e >= k);
  const shortDate = (k) => { const d = parseKey(k); return (d.getMonth() + 1) + "." + d.getDate(); };
  const longDate = (k) => { const d = parseKey(k); return (d.getMonth() + 1) + "월 " + d.getDate() + "일 (" + WD[d.getDay()] + ")"; };
  const spanDays = (x) => Math.round((parseKey(x.e) - parseKey(x.s)) / 864e5) + 1;
  const rangeLabel = (x) => (x.s === x.e ? "" : shortDate(x.s) + " – " + shortDate(x.e) + " (" + spanDays(x) + "일)");

  // 달 이동: 다른 달은 1일, 이번 달로 돌아오면 오늘
  function goMonth(delta) {
    const d = new Date(UI.y, UI.m + delta, 1);
    const t = new Date();
    if (d.getFullYear() === t.getFullYear() && d.getMonth() === t.getMonth()) { goToday(); return; }
    UI.y = d.getFullYear(); UI.m = d.getMonth();
    UI.sel = key(d);
  }

  // ============ 뼈대 ============
  const app = $("#app");
  app.innerHTML =
    '<div class="pager" id="pager"><div class="pages" id="pages"><div class="page" id="pTodo"></div><div class="page" id="pMemo"></div></div></div>' +
    '<div class="nav"><div class="contents"><div class="seg" role="tablist"><button role="tab" class="todo" data-tab="0">TO DO</button><button role="tab" class="memo" data-tab="1">MEMO</button></div>' +
    '<button class="gear" id="gear" aria-label="설정">' + IC.gear + "</button></div></div>" +
    '<div id="layer"></div>';
  const pTodo = $("#pTodo"), pMemo = $("#pMemo"), pages = $("#pages"), layer = $("#layer");

  function setTab(i, instant) {
    UI.tab = i;
    if (instant) pages.classList.add("instant");
    pages.style.transform = "translateX(" + -50 * i + "%)";
    if (instant) requestAnimationFrame(() => pages.classList.remove("instant"));
    $$(".seg button").forEach((b, j) => { b.classList.toggle("on", j === i); b.setAttribute("aria-selected", j === i ? "true" : "false"); });
    if (document.activeElement && document.activeElement.blur && !instant) document.activeElement.blur();
  }
  $$(".seg button").forEach((b) => b.addEventListener("click", () => {
    const i = +b.dataset.tab;
    // 보고 있는 탭을 한 번 더 누르면 맨 위로
    if (i === UI.tab) { (i ? pMemo : pTodo).scrollTo({ top: 0, behavior: "smooth" }); return; }
    setTab(i);
  }));
  $("#gear").addEventListener("click", () => openSettings());
  function updateGear() { $("#gear").classList.toggle("dot", Sync.ready && !Sync.user); }

  // 다시 그려도 스크롤이 튀지 않게
  function keepScroll(fn) { const st = pTodo.scrollTop; fn(); if (pTodo.scrollTop !== st) pTodo.scrollTop = st; }

  // ============ TO DO 화면 ============
  function renderTodo() {
    const c = cat();
    const yy = String(UI.y).slice(-2);
    keepScroll(() => {
      pTodo.innerHTML =
        '<div class="ctrl"><div class="ctrl-l"><span class="ym">' + yy + "年 " + (UI.m + 1) + '月</span><div class="arrows"><button class="arr" data-act="prev" aria-label="이전 달">' + IC.left + '</button><button class="arr" data-act="next" aria-label="다음 달">' + IC.right + "</button></div></div>" +
        '<button class="chip" data-act="cats" aria-haspopup="dialog"><span>' + esc(c.name) + "</span>" + IC.chev + "</button></div>" +
        '<div class="dates"><div class="dh">' + WD.map((w) => "<span>" + w + "</span>").join("") + '</div><div class="cal" id="cal"></div></div>' +
        '<div class="list" id="list"></div>';
      drawCal();
      drawList();
    });
  }
  const renderCal = () => keepScroll(drawCal);
  const renderList = () => keepScroll(drawList);
  const refresh = () => keepScroll(() => { drawCal(); drawList(); });

  function cellHTML(c, k, d, selected, today) {
    const b = bucket(c.id)[k];
    let has = false, inner = "", cls = "", mark = "";
    if (c.type === "record") {
      const arr = Array.isArray(b) ? b : [];
      const r = rates(c.id)[k];
      has = arr.length > 0 || !!r;
      const t = arr.map((it) => (it.meal || "기")[0]).join(","); // 등록된 순서·개수 그대로 (간식 3개면 간,간,간)
      if (t) inner = '<div class="mtxt">' + t + "</div>";
      if (r) mark = '<span class="mark">' + IC[r](9) + "</span>";
    } else if (c.type === "check") {
      // 할일+일정: 일정은 왼쪽 선, 할일은 작은 체크박스. 공휴일 이름도 한 줄 차지
      const hn = holiday(k);
      const wd = parseKey(k).getDay();
      if (hn) cls = " hol";
      const cont = (UI.evIdx && UI.evIdx[k]) || [];
      const arr = cont.concat(Array.isArray(b) ? b : []);
      has = arr.length > 0;
      const lines = (hn ? ['<div class="ln hl"><i>' + esc(hn) + "</i></div>"] : []).concat(arr.map((it) =>
        '<div class="ln">' + (it.ev ? MINI_BAR : it.d ? MINI_ON : MINI_OFF) + "<i>" + esc(it.t) + "</i></div>"));
      if (lines.length) inner = '<div class="pv pvt">' + (lines.length >= 4 ? lines.slice(0, 2).join("") + '<div class="more">+' + (lines.length - 2) + "</div>" : lines.join("")) + "</div>";
    } else if (c.type === "number") {
      has = b !== undefined && b !== null && b !== "";
      if (has) { inner = '<div class="val">' + esc(b) + "</div>"; cls = " numc"; }
    } else if (c.type === "event") {
      const hn = holiday(k);
      const wd = parseKey(k).getDay();
      if (hn) cls = " hol";
      else if (wd === 0 || wd === 6) cls = " wkend";
      const evs = (UI.evIdx && UI.evIdx[k]) || [];
      has = evs.length > 0;
      const BAR = '<svg width="4" height="10" viewBox="0 0 4 10" fill="none" aria-hidden="true"><path d="M1 2L1 9" stroke="currentColor" stroke-width="1.2"/></svg>';
      // 여러 날 일정은 칸마다 "이름(몇째 날)" — 이름이 길어도 (2)는 잘리지 않게 따로
      const lines = (hn ? ['<div class="ln hl"><i>' + esc(hn) + "</i></div>"] : []).concat(
        evs.map((x) => '<div class="ln">' + (x.s === x.e ? "" : BAR) + "<i>" + esc(x.it.t) + "</i></div>")); // 왼쪽 선은 여러 날 약속에만
      if (lines.length) inner = '<div class="pv pvt">' + (lines.length >= 4 ? lines.slice(0, 2).join("") + '<div class="more">+' + (lines.length - 2) + "</div>" : lines.join("")) + "</div>";
    } else if (c.type === "habit") {
      const list = dayHabits(c.id, k);
      if (list.length) {
        has = list.every((x) => x.done);
        inner = '<div class="dots">' + list.map((x) => "<b" + (x.done ? "" : ' class="o"') + "></b>").join("") + "</div>";
      }
    }
    return '<button class="day' + (has ? " has" : "") + (selected ? " sel" : "") + cls + '" data-day="' + k + '"><div class="dtop"><div class="num' + (today && !selected ? " today" : "") + '"><span>' + d + "</span></div>" + mark + "</div>" + inner + "</button>";
  }

  function drawCal() {
    const box = $("#cal");
    if (!box) return;
    const c = cat();
    const first = new Date(UI.y, UI.m, 1);
    const days = new Date(UI.y, UI.m + 1, 0).getDate();
    const lead = first.getDay();
    const tk = todayKey();
    const cells = [];
    const isEv = c.type === "event";
    let evs = [];
    if (isEv) {
      evs = evAll(c.id);
      UI.evIdx = {};
      evs.forEach((x) => { for (const d = parseKey(x.s); key(d) <= x.e; d.setDate(d.getDate() + 1)) (UI.evIdx[key(d)] = UI.evIdx[key(d)] || []).push(x); });
    } else if (c.type === "check") {
      // 여러 날 일정: 시작 다음 날부터 끝날까지 이어지는 칸에 표시
      UI.evIdx = {};
      evAll(c.id).forEach((x) => { if (x.e <= x.s) return; const d = parseKey(x.s); d.setDate(d.getDate() + 1); for (; key(d) <= x.e; d.setDate(d.getDate() + 1)) (UI.evIdx[key(d)] = UI.evIdx[key(d)] || []).push(x.it); });
    }
    // 앞뒤 빈칸은 지난달·다음달 날짜를 흐리게 채움 (눌러서 그 달로, 꾹 눌러 이어서 약속 잡기)
    const outCell = (dt) => cellHTML(c, key(dt), dt.getDate(), key(dt) === UI.sel, key(dt) === tk).replace('class="day', 'class="day out');
    for (let i = lead; i > 0; i--) cells.push(outCell(new Date(UI.y, UI.m, 1 - i)));
    for (let d = 1; d <= days; d++) {
      const k = UI.y + "-" + pad2(UI.m + 1) + "-" + pad2(d);
      cells.push(cellHTML(c, k, d, k === UI.sel, k === tk));
    }
    for (let n = 1; cells.length % 7; n++) cells.push(outCell(new Date(UI.y, UI.m + 1, n)));
    let html = "";
    for (let i = 0; i < cells.length; i += 7) html += '<div class="wk">' + cells.slice(i, i + 7).join("") + "</div>";
    box.innerHTML = html;
    fitLines(box);
  }
  // 칸에 안 들어가는 글자는 '..'로 (한 글자라도 더 보이게)
  function fitLines(box) {
    $$(".ln i", box).forEach((el) => {
      if (el.scrollWidth <= el.clientWidth + 0.5) return;
      const full = el.textContent;
      let lo = 0, hi = full.length;
      while (lo < hi) { const mid = (lo + hi + 1) >> 1; el.textContent = full.slice(0, mid).trimEnd() + ".."; if (el.scrollWidth <= el.clientWidth + 0.5) lo = mid; else hi = mid - 1; }
      el.textContent = full.slice(0, Math.max(1, lo)).trimEnd() + "..";
    });
  }

  // 달력 칸 안의 작은 아이콘: 일정 선 / 체크박스(목록 체크박스를 그대로 줄인 모양)
  const MINI_BAR = '<svg class="mbar" width="1" height="10" viewBox="0 0 1 10" fill="none" aria-hidden="true"><path d="M0.5 1.5L0.5 9" stroke="currentColor" stroke-width="1"/></svg>';
  const MINI_OFF = '<svg class="mck" width="6" height="8" viewBox="0 0 21 28" aria-hidden="true"><rect x="1.75" y="1.75" width="17.5" height="24.5" rx="6.5" fill="none" stroke="currentColor" stroke-width="3.5"/></svg>';
  const MINI_ON = '<svg class="mck" width="6" height="8" viewBox="0 0 21 28" aria-hidden="true"><rect width="21" height="28" rx="8" fill="currentColor"/><path d="M15.2 10.6L8.8 17L5.8 14" fill="none" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const delbg = '<div class="delbg"><button class="delbtn" data-act="askdel" aria-label="삭제">' + IC.trash + "</button></div>";
  function rowHTML(c, it) {
    let lead = "";
    if (c.type === "check" && it.ev) lead = '<span class="cb lnk"><i></i></span>';
    else if (c.type === "check") lead = '<button class="cb" data-act="toggle" aria-label="완료">' + (it.d ? IC.checkOn : IC.checkOff) + "</button>";
    else if (c.type === "event") lead = '<span class="cb lnk"><i></i></span>';
    else if (c.type === "record") lead = '<button class="mdd" data-mdd aria-haspopup="listbox"><span>' + esc(it.meal || "끼니") + "</span>" + IC.chev + "</button>";
    const ev = c.type === "event" || (c.type === "check" && it.ev);
    const x = ev && it.__s ? { s: it.__s, e: it.e && it.e > it.__s ? it.e : it.__s } : ev ? { s: UI.sel, e: it.e && it.e > UI.sel ? it.e : UI.sel } : null;
    const side = x && x.s !== x.e ? '<span class="side evside">' + "<b>" + (Math.round((parseKey(UI.sel) - parseKey(x.s)) / 864e5) + 1) + "</b> / " + spanDays(x) + "일</span>" : "";
    return '<div class="rowwrap' + (it.__s ? " cont" : "") + '" data-id="' + it.id + '"' + (it.__s ? ' data-es="' + it.__s + '"' : "") + ">" + delbg + '<div class="row' + (c.type === "check" || ev ? "" : " nocheck") + '">' + lead + '<div class="txt" data-act="edit">' + esc(it.t) + "</div>" + side + "</div></div>";
  }

  function drawList() {
    const c = cat();
    const list = $("#list");
    if (!list) return;
    list.classList.remove("rec", "evlist");
    if (c.type === "number") {
      const v = bucket(c.id)[UI.sel];
      const has = v !== undefined && v !== null && v !== "";
      let diff = "";
      if (has) {
        const b = bucket(c.id);
        const prevK = Object.keys(b).filter((k) => k < UI.sel && b[k] !== "" && !isNaN(parseFloat(b[k]))).sort().pop();
        if (prevK) {
          const dv = Math.round((parseFloat(v) - parseFloat(b[prevK])) * 100) / 100;
          const y = parseKey(UI.sel); y.setDate(y.getDate() - 1);
          const who = prevK === key(y) ? "어제보다" : "지난 기록보다";
          diff = dv === 0 ? who + " 그대로" : who + " " + (dv > 0 ? "+" : "−") + Math.abs(dv);
        }
      }
      // 몸무게도 약속처럼 왼쪽 선 (비어 있으면 회색)
      list.innerHTML = '<div class="rowwrap' + (has ? "" : " numempty") + '" data-id="__num" data-act="numedit">' + delbg + '<div class="row nocheck"><span class="cb lnk"><i></i></span>' +
        '<div class="txt' + (has ? "" : " ph") + '">' + (has ? esc(v) : "탭하여 입력") + "</div>" + (diff ? '<span class="diff">' + diff + "</span>" : "") + "</div></div>";
      return;
    }
    if (c.type === "habit") { drawHabitList(c, list); return; }
    if (c.type === "event") {
      list.classList.add("evlist");
      // 이날 시작한 일정 + 앞에서 이어지는 여러 날 일정
      const cont = evOn(c.id, UI.sel).filter((x) => x.s !== UI.sel).map((x) => Object.assign({}, x.it, { __s: x.s }));
      list.innerHTML = cont.concat(items(c.id, UI.sel)).map((it) => rowHTML(c, it)).join("") +
        '<div class="rowwrap add" data-act="add"><div class="row"><div class="cb lnk"><i></i></div><div class="txt ph">탭하여 입력</div></div></div>';
      return;
    }
    const arr = items(c.id, UI.sel);
    if (c.type === "record") {
      const r = rates(c.id)[UI.sel];
      const meal = curMeal(arr);
      list.classList.add("rec");
      list.innerHTML = arr.map((it) => rowHTML(c, it)).join("") +
        '<div class="rowwrap add dadd" data-act="dadd"><div class="row nocheck"><button class="mdd" data-mdd aria-haspopup="listbox"><span>' + meal + "</span>" + IC.chev + '</button><div class="txt ph">탭하여 입력</div></div>' +
        "</div>" +
        '<div class="rateline"><b>오늘 식단은</b><div class="rate-b">' +
        RATES.map((x) => '<button data-act="rate" data-r="' + x[0] + '" class="' + (r === x[0] ? "on" : "") + '" aria-pressed="' + (r === x[0]) + '" aria-label="' + x[1] + '">' + IC[x[0]](16) + "</button>").join("") + "</div></div>";
      return;
    }
    // 앞에서 이어지는 여러 날 일정이 맨 위, 그다음 이날 적은 것 (일정 먼저 → 할일, 직접 바꾼 순서는 그대로)
    const cont = evOn(c.id, UI.sel).filter((x) => x.s !== UI.sel && x.it.ev).map((x) => Object.assign({}, x.it, { __s: x.s }));
    list.innerHTML = cont.concat(arr).map((it) => rowHTML(c, it)).join("") +
      '<div class="rowwrap add" data-act="add"><div class="row"><div class="cb">' + IC.checkOff + '</div><div class="txt ph">탭하여 입력</div></div></div>';
  }

  function drawHabitList(c, list) {
    const dt = parseKey(UI.sel);
    const y = dt.getFullYear(), m = dt.getMonth();
    const hs = habitsOf(c.id, y, m);
    if (!hs.length) {
      const pm = new Date(y, m - 1, 1);
      const prev = habitsOf(c.id, pm.getFullYear(), pm.getMonth());
      list.innerHTML = '<div class="empty"><p>이번 달 습관을 등록해 주세요</p>' +
        (prev.length ? '<button class="sbtn" data-act="hcopy">' + "지난달 습관 불러오기</button>" : "") +
        '<button class="sbtn' + (prev.length ? " soft" : "") + '" data-act="hsetup">등록하기</button></div>';
      return;
    }
    const rows = dayHabits(c.id, UI.sel);
    list.innerHTML = rows.map((x) => '<div class="rowwrap habit" data-hid="' + x.h.id + '"><div class="row"><button class="cb" data-act="htoggle" aria-label="완료">' + (x.done ? IC.checkOn : IC.checkOff) + '</button><div class="txt">' + esc(x.h.t) + "</div></div></div>").join("") +
      (rows.length ? "" : '<div class="row nocheck" data-act="hsetup"><div class="txt ph">이날은 할 습관이 없어요</div></div>');
  }

  // ---- 키보드가 올라올 때 화면 전체가 밀려 올라가지 않게 ----
  // 아이폰은 입력칸이 키보드에 가려질 자리면 화면 전체를 밀어 올림(위 탭이 아래에서 올라붙는 것처럼 보임).
  // 커서를 넣기 전에 목록을 먼저 올려 두면 밀어 올리지 않음.
  const coarse = () => !!(window.matchMedia && matchMedia("(pointer: coarse)").matches);
  const kbOpen = () => !!window.visualViewport && window.innerHeight - visualViewport.height > 150;
  // 스크롤 위치는 바로 바꾸고, 보이는 건 살짝 미끄러지듯 (뚝 끊기지 않게)
  function glideTo(page, top) {
    const before = page.scrollTop;
    page.scrollTop = top;
    const d = page.scrollTop - before;
    if (!d) return;
    page.style.transition = "none";
    page.style.transform = "translateY(" + d + "px)";
    page.getBoundingClientRect();
    page.style.transition = "transform .24s cubic-bezier(.2,.8,.2,1)";
    page.style.transform = "";
    clearTimeout(page._gl);
    page._gl = setTimeout(() => { page.style.transition = ""; }, 260);
  }
  // 입력이 끝나 키보드가 내려가면, 입력 전에 보던 위치로 돌아감
  let editPage = null, editTop = 0;
  function endEditLater() {
    setTimeout(() => {
      if (!editPage) return;
      const a = document.activeElement;
      if (a && a !== document.body && editPage.contains(a)) return; // 다음 입력이 이어짐
      if (kbOpen()) return endEditLater();
      const pg = editPage; editPage = null;
      glideTo(pg, editTop);
      setTimeout(() => { if (!editPage) pg.style.paddingBottom = ""; }, 280);
    }, 120);
  }
  function noPanFocus(rowEl, inp, below) {
    const page = rowEl.closest(".page");
    if (page && editPage !== page) { editPage = page; editTop = page.scrollTop; }
    if (coarse() && page && !kbOpen()) {
      const need = rowEl.getBoundingClientRect().bottom + below + 16 - (window.innerHeight - Math.min(Math.max(kbGuess, 250), window.innerHeight * 0.5));
      if (need > 0) {
        page.style.paddingBottom = "calc(var(--bot) + " + (140 + kbGuess) + "px)";
        page.scrollTop += need; // 커서 넣기 전에 자리를 잡아야 아이폰이 화면을 밀어 올리지 않음
        inp.focus({ preventScroll: true });
        // 보이는 건 부드럽게
        page.style.transition = "none"; page.style.transform = "translateY(" + need + "px)";
        page.getBoundingClientRect();
        page.style.transition = "transform .24s cubic-bezier(.2,.8,.2,1)"; page.style.transform = "";
        clearTimeout(page._gl); page._gl = setTimeout(() => { page.style.transition = ""; }, 260);
        return endEditLater;
      }
    }
    inp.focus({ preventScroll: true });
    return endEditLater;
  }
  // 시트 안 입력칸: 키보드 자리에 시트를 미리 올려 두고 커서
  function noPanSheet(sh, inp) {
    if (coarse() && !kbOpen()) {
      const g = Math.min(Math.max(kbGuess, 250), window.innerHeight * 0.5);
      sh.style.transition = "none"; sh.style.bottom = g + "px"; sh.style.maxHeight = "calc(100% - " + g + "px - var(--top) - 24px)"; sh.dataset.guess = "1"; sh.getBoundingClientRect();
      setTimeout(() => { sh.style.transition = ""; }, 30);
      setTimeout(() => { if (sh.dataset.guess) { delete sh.dataset.guess; sh.style.bottom = ""; sh.style.maxHeight = ""; } }, 900);
    }
    inp.focus({ preventScroll: true });
  }

  // ---- 입력 (여러 줄로 늘어나는 입력칸) ----
  function startInput(rowEl, initial, onCommit, opts) {
    opts = opts || {};
    const txt = rowEl.querySelector(".txt");
    let inp;
    if (opts.decimal) { inp = document.createElement("input"); inp.type = "text"; inp.inputMode = "decimal"; }
    else { inp = document.createElement("textarea"); inp.rows = 1; }
    inp.enterKeyHint = opts.next ? "next" : "done";
    inp.value = initial || "";
    inp.placeholder = opts.placeholder || "";
    // 아이폰은 16px보다 작은 입력칸에서 화면을 확대함 → 16px로 쓰고 15px 크기로 줄여 보여줌
    const wrap = document.createElement("span");
    wrap.className = "inwrap";
    wrap.appendChild(inp);
    txt.replaceWith(wrap);
    const fit = () => {
      if (inp.tagName === "TEXTAREA") { inp.style.height = "0px"; inp.style.height = inp.scrollHeight + "px"; }
      wrap.style.height = inp.offsetHeight + "px";
    };
    fit();
    inp.addEventListener("input", fit);
    const unpad = noPanFocus(rowEl, inp, opts.below || 0);
    try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) {}
    let done = false;
    const finish = (keepGoing) => {
      unpad();
      if (done) return;
      done = true;
      onCommit(inp.value.replace(/\n/g, " ").trim(), keepGoing);
    };
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); finish(true); }
    });
    // 빈 곳을 누르면 입력 끝 (아이폰은 빈 곳 탭으로 포커스가 안 빠질 때가 있음)
    const outside = (e) => {
      if (done) return off();
      if (rowEl.contains(e.target) || (e.target.closest && e.target.closest("#layer, .sheet, .dlg"))) return;
      inp.blur(); // 칩 누른 직후라도 blur에서 잠시 뒤 다시 확인해 끝냄
      if (!(opts.hold && opts.hold())) { off(); finish(false); }
    };
    const off = () => { document.removeEventListener("touchstart", outside, true); document.removeEventListener("mousedown", outside, true); };
    document.addEventListener("touchstart", outside, true);
    document.addEventListener("mousedown", outside, true);
    const onBlur = () => {
      if (done) return off();
      // 칩을 누르는 중이면 잠시 기다렸다가, 그래도 포커스가 없으면 끝냄 (칩이 남지 않게)
      if (opts.hold && opts.hold()) { setTimeout(() => { if (!done && document.activeElement !== inp) onBlur(); }, 350); return; }
      off(); finish(false);
    };
    inp.addEventListener("blur", onBlur);
  }

  function focusAddRow() {
    const add = $("#list .rowwrap.add");
    if (!add) return;
    const c = cat();
    if (c.type === "event") { focusEventAdd(add, c); return; }
    if (c.type === "check") { openTaskInput(add, c, null); return; }
    startInput(add, "", (val, keep) => {
      if (val) { setItems(c.id, UI.sel, items(c.id, UI.sel).concat([{ id: uid(), t: val }])); haptic(); }
      refresh();
    }, { placeholder: "탭하여 입력" });
  }
  // 새로 적은 건 그날 맨 아래 (등록 순서)
  function insertTask(cid, k, it) {
    const arr = items(cid, k).slice();
    arr.push(it); // 등록한 순서대로
    setItems(cid, k, arr);
  }
  // 할일 분류 입력줄: 이름 + 아랫줄 [할일|일정] 칩 (+ 일정이면 기간 선택 칩)
  // edit: { it, K } 이면 그 항목 편집
  function openTaskInput(wrap, c, edit) {
    const it0 = edit ? edit.it : null, K = edit ? edit.K : UI.sel;
    let mode = it0 && it0.ev ? "ev" : "todo";
    let rs = it0 && it0.ev && it0.e && it0.e > K ? [K, it0.e] : null;
    let picking = false, holdUntil = 0;
    const row = $(".row", wrap);
    const lead = row.firstElementChild;
    const side = $(".side", wrap); if (side) side.remove();
    const chips = document.createElement("div");
    chips.className = "tchips";
    const paint = () => {
      lead.className = mode === "ev" ? "cb lnk" : "cb";
      lead.innerHTML = mode === "ev" ? "<i></i>" : it0 && it0.d ? IC.checkOn : IC.checkOff;
      const lbl = rs ? rangeLabel({ s: rs[0], e: rs[1] }) : "";
      chips.innerHTML = '<span class="tseg"><button data-m="todo" class="' + (mode === "todo" ? "on" : "") + '">할일</button><button data-m="ev" class="' + (mode === "ev" ? "on" : "") + '">약속</button></span>' +
        (mode === "ev" ? '<span class="mdd tchip' + (rs ? " set" : "") + '"><button class="tl" data-rg>' + (rs ? lbl : "기간 선택") + IC.chev + "</button></span>" + (rs ? '<button class="cx" data-cx aria-label="기간 지우기">' + IC.x + "</button>" : "") : "");
      chips.classList.toggle("ev", mode === "ev");
    };
    paint();
    wrap.appendChild(chips);
    startInput(wrap, it0 ? it0.t : "", (val) => {
      chips.remove();
      if (edit) {
        let arr = items(c.id, K);
        if (!val) { setItems(c.id, K, arr.filter((x) => x.id !== it0.id)); refresh(); return; }
        const n = Object.assign({}, it0, { t: val });
        delete n.e; delete n.ev;
        let start = K;
        if (mode === "ev") { n.ev = 1; delete n.d; if (rs) { start = rs[0]; if (rs[1] > rs[0]) n.e = rs[1]; } }
        if (start === K) setItems(c.id, K, arr.map((x) => (x.id === it0.id ? n : x)));
        else { setItems(c.id, K, arr.filter((x) => x.id !== it0.id)); insertTask(c.id, start, n); }
      } else if (val) {
        const n = { id: uid(), t: val };
        let start = UI.sel;
        if (mode === "ev") { n.ev = 1; if (rs) { start = rs[0]; if (rs[1] > rs[0]) n.e = rs[1]; } }
        insertTask(c.id, start, n);
        haptic();
      }
      refresh();
    }, { placeholder: "탭하여 입력", below: 46, hold: () => picking || performance.now() < holdUntil });
    const inp = $("textarea", wrap);
    // 칩 동작. 아이폰은 터치 시작을 막으면 click이 안 오므로, 할일/약속·×는 터치 시작에서 바로 처리
    const act = (t) => {
      if (t.closest("[data-cx]")) { rs = null; paint(); picking = false; inp.focus(); return; }
      const m = t.closest("[data-m]");
      if (m) { mode = m.dataset.m; if (mode === "todo") rs = null; paint(); picking = false; holdUntil = performance.now() + 300; inp.focus(); haptic(); return; }
      if (t.closest("[data-rg]")) {
        picking = true;
        inp.blur(); // 시트 위로 커서가 비치지 않게
        pickRange(rs ? rs[0] : K, rs ? rs[1] : K, (a, b) => { rs = [a, b]; paint(); }, () => { picking = false; inp.focus(); }, false, K);
      }
    };
    let touched = 0;
    chips.addEventListener("touchstart", (e) => {
      holdUntil = performance.now() + 800;
      const t = e.target.closest("[data-m],[data-cx]");
      if (!t) return;
      e.preventDefault(); touched = performance.now(); act(t); // 입력칸 포커스·키보드 유지
    }, { passive: false });
    chips.addEventListener("mousedown", (e) => { holdUntil = performance.now() + 800; if (e.target.closest("[data-m],[data-cx]")) e.preventDefault(); });
    chips.addEventListener("click", (e) => {
      e.stopPropagation();
      if (performance.now() - touched < 800 && e.target.closest("[data-m],[data-cx]")) return; // 터치로 이미 처리
      act(e.target);
    });
  }
  // 다음 끼니 기본값: 적은 끼니(아침·점심·저녁) 다음 (없으면 아침, 저녁 뒤는 간식)
  function nextMeal(arr) {
    const idx = arr.map((it) => RANK[it.meal]).filter((i) => i !== undefined);
    if (!idx.length) return "아침";
    const mx = Math.max.apply(null, idx);
    return mx < 2 ? MEALS[mx + 1] : "간식";
  }
  const curMeal = (arr) => (UI.dmeal && UI.dmeal.k === UI.sel ? UI.dmeal.m : nextMeal(arr));
  // 일정: 입력칸 아래 '날짜 선택' 칩 → 기간 고르기 (키보드는 고르는 동안 잠시 내려감)
  function focusEventAdd(add, c) {
    let s0 = UI.sel, e0 = UI.sel, picking = false;
    const row = $(".row", add);
    row.classList.add("withchip");
    const chip = document.createElement("button");
    chip.className = "mdd dchip";
    const label = () => { chip.innerHTML = "<span>" + (e0 > s0 ? rangeLabel({ s: s0, e: e0 }) : s0 !== UI.sel ? shortDate(s0) : "기간 선택") + "</span>" + IC.chev; };
    label();
    startInput(add, "", (val) => {
      if (val) { const it = { id: uid(), t: val }; if (e0 > s0) it.e = e0; setItems(c.id, s0, items(c.id, s0).concat([it])); haptic(); }
      refresh();
    }, { placeholder: "탭하여 입력", hold: () => picking });
    const inp = $("textarea", add);
    inp.parentNode.after(chip);
    chip.addEventListener("pointerdown", () => { picking = true; }); // 칩을 누르면 입력이 끝난 걸로 보지 않음
    chip.addEventListener("click", (e) => {
      e.stopPropagation();
      picking = true;
      chip.classList.add("open");
      pickRange(s0, e0, (a, b) => { s0 = a; e0 = b; label(); }, () => { picking = false; chip.classList.remove("open"); inp.focus(); });
    });
  }

  // 기간 고르기: 시작일 → 끝일 누르고 확인 (같은 날 두 번이면 하루 일정)
  // 날짜/기간 고르기 시트
  // 기간: 기준일(anchor)이 골라져 있고, 다른 날을 누르면 기준일~그날 (앞 날짜면 그날~기준일)
  //       2일 이상일 때만 '확인'이 켜짐. 바깥(딤)을 누르면 고른 것 없이 닫힘
  // 날짜(single): 하루 고르고 확인
  // o.pop: 가운데 팝업 / o.free: 아무것도 안 골라진 채 시작, 하루만 골라도 확인
  function pickRange(s0, e0, onOk, onClose, single, anchor, o) {
    o = o || {};
    let start = anchor || s0, step = 1; // 기준일이 시작일로 골라진 상태 → 다음 터치는 끝일
    let a = s0, b = e0 > s0 ? e0 : s0;
    if (b > a) step = 2;
    const base = a || UI.sel;
    if (!a) { a = b = ""; step = 0; }
    let vy = parseKey(base).getFullYear(), vm = parseKey(base).getMonth();
    const box = document.createElement("div");
    box.className = "rpick" + (o.pop ? " rpop" : "");
    box.innerHTML = '<div class="dim" data-rx></div><div class="sheet rsheet" role="dialog" aria-label="' + (single ? "날짜 선택" : "기간 선택") + '"><div class="sheet-h"><b>' + (single ? "날짜 선택" : "기간 선택") + "</b></div>" +
      '<div class="rnav"><button class="arr" data-rm="-1" aria-label="이전 달">' + IC.left + '</button><b id="rM"></b><button class="arr" data-rm="1" aria-label="다음 달">' + IC.right + "</button></div>" +
      '<div class="rdh">' + WD.map((w) => "<span>" + w + "</span>").join("") + '</div><div class="rgrid" id="rG"></div>' +
      '<div class="rok"><button class="bigbtn" id="rOk">확인</button></div></div>';
    layer.appendChild(box);
    const okBtn = $("#rOk", box);
    const paint = () => {
      $("#rM", box).textContent = vy + "년 " + (vm + 1) + "월";
      const lead = new Date(vy, vm, 1).getDay(), n = new Date(vy, vm + 1, 0).getDate();
      let h = "";
      // 앞뒤 빈칸은 지난달·다음달 날짜를 흐리게 (눌러서 고를 수 있음)
      const cell = (dt, out) => {
        const k = key(dt);
        const cls = (k === a || k === b ? " end" : "") + (k > a && k < b ? " mid" : "") + (k === a && b > a ? " st" : "") + (k === b && b > a ? " en" : "") + (holiday(k) ? " hol" : "") + (out ? " out" : "");
        return '<button class="rd' + cls + '" data-k="' + k + '">' + dt.getDate() + "</button>";
      };
      for (let i = lead; i > 0; i--) h += cell(new Date(vy, vm, 1 - i), true);
      for (let d = 1; d <= n; d++) h += cell(new Date(vy, vm, d), false);
      for (let d = 1; (lead + n + d - 1) % 7; d++) h += cell(new Date(vy, vm + 1, d), true);
      $("#rG", box).innerHTML = h;
      okBtn.disabled = o.free ? !a : !single && !(b > a);
    };
    paint();
    const close = () => { box.remove(); onClose && onClose(); };
    // 달 넘기기: 바닥 달력과 같은 움직임 (스와이프·화살표)
    const grid = $("#rG", box);
    let busy = false, noClickUntil = 0;
    const slide = (go) => {
      if (busy) return;
      busy = true;
      const w = grid.clientWidth;
      grid.style.transition = "transform .09s ease-in, opacity .09s linear";
      grid.style.transform = "translateX(" + -go * w * 0.12 + "px)"; grid.style.opacity = "0";
      setTimeout(() => {
        const d = new Date(vy, vm + go, 1); vy = d.getFullYear(); vm = d.getMonth(); paint();
        grid.style.transition = "none";
        grid.style.transform = "translateX(" + go * w * 0.12 + "px)";
        grid.getBoundingClientRect();
        grid.style.transition = "transform .2s cubic-bezier(.2,.8,.2,1), opacity .18s ease-out";
        grid.style.transform = ""; grid.style.opacity = "";
        setTimeout(() => { busy = false; }, 200);
      }, 90);
    };
    let sw = null;
    grid.addEventListener("pointerdown", (e) => { sw = { x: e.clientX, y: e.clientY, dx: 0, on: false, id: e.pointerId }; });
    grid.addEventListener("pointermove", (e) => {
      if (!sw) return;
      const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
      if (!sw.on) {
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { sw = null; return; }
        if (Math.abs(dx) < 10) return;
        sw.on = true; grid.style.transition = "none";
        try { grid.setPointerCapture(sw.id); } catch (err) {}
      }
      sw.dx = dx;
      grid.style.transform = "translateX(" + dx * 0.4 + "px)";
      grid.style.opacity = String(1 - Math.min(Math.abs(dx) / grid.clientWidth, 1) * 0.3);
    });
    const swEnd = () => {
      if (!sw) return;
      const g = sw; sw = null;
      if (!g.on) return;
      noClickUntil = performance.now() + 350;
      const go = Math.abs(g.dx) > 50 ? (g.dx < 0 ? 1 : -1) : 0;
      if (go) { haptic(); slide(go); return; }
      grid.style.transition = "transform .2s cubic-bezier(.2,.8,.2,1), opacity .2s";
      grid.style.transform = ""; grid.style.opacity = "";
    };
    grid.addEventListener("pointerup", swEnd);
    grid.addEventListener("pointercancel", swEnd);
    box.addEventListener("click", (e) => {
      if (performance.now() < noClickUntil) return;
      const t = e.target.closest("[data-k],[data-rm],[data-rx],#rOk");
      if (!t) return;
      if (t.dataset.rm) { slide(+t.dataset.rm); return; }
      if (t.dataset.k) {
        const k = t.dataset.k;
        if (single) a = b = k;
        else if (step === 0) { start = a = b = k; step = 1; } // 처음 고르는 날
        else if (step === 1) { a = k < start ? k : start; b = k < start ? start : k; step = 2; } // 두 번째 터치: 기간 완성
        else { start = a = b = k; step = 1; } // 세 번째 터치: 새 시작일
        haptic(); paint(); return;
      }
      if (t.id === "rOk") { if (t.disabled) return; box.remove(); single ? onOk(a) : onOk(a, b); onClose && onClose(); return; }
      close();
    });
  }

  // ============ 추가·편집 바텀시트 (+ 버튼 / 편집) ============
  // 키보드가 올라올 자리에 미리 시트를 올려두고 커서를 넣어, 화면 전체가 밀려 올라가는 움직임을 없앰
  let kbGuess = 0;
  try { kbGuess = +(localStorage.getItem("kbh") || 0); } catch (e) {}
  if (!kbGuess) kbGuess = Math.round(window.innerHeight * 0.4);
  function focusDietAdd() {
    const add = $("#list .rowwrap.dadd");
    if (!add) return;
    const c = cat();
    startInput(add, "", (val, keep) => {
      if (val) { setItems(c.id, UI.sel, insertMeal(items(c.id, UI.sel), { id: uid(), t: val, meal: curMeal(items(c.id, UI.sel)) })); UI.dmeal = null; haptic(); }
      refresh();
    }, { placeholder: "탭하여 입력" });
  }
  // 끼니 고르기: 아이폰 기본 액션 시트처럼. 입력 중이어도 키보드가 내려가지 않게 터치를 직접 처리
  let mctx = null;
  const hidePop = () => { if (mctx) { mctx.chip.classList.remove("open"); layer.innerHTML = ""; } mctx = null; };
  function mealTap(el) {
    if (el.hasAttribute("data-mx")) { hidePop(); return; }
    if (el.hasAttribute("data-mopt")) {
      const m = el.dataset.mopt;
      if (!mctx) return;
      const { wrap, chip } = mctx;
      chip.querySelector("span").textContent = m;
      const c = cat();
      if (wrap.dataset.id) setItems(c.id, UI.sel, items(c.id, UI.sel).map((x) => (x.id === wrap.dataset.id ? Object.assign({}, x, { meal: m }) : x)));
      else UI.dmeal = { k: UI.sel, m };
      hidePop();
      if (wrap.dataset.id) renderCal();
      return;
    }
    const chip = el.closest("[data-mdd]");
    if (!chip) return;
    const wrap = chip.closest(".rowwrap");
    const cur = chip.querySelector("span").textContent;
    mctx = { wrap, chip };
    chip.classList.add("open");
    haptic();
    const it = wrap.dataset.id ? items(cat().id, UI.sel).find((x) => x.id === wrap.dataset.id) : null;
    const typing = $("textarea", wrap);
    const title = it ? it.t : typing && typing.value.trim() ? typing.value.trim() : "끼니";
    layer.innerHTML = '<div class="dim" data-mx></div><div class="asheet" role="dialog" aria-label="끼니"><div class="agroup"><div class="atitle">' + esc(title) + "</div>" +
      MEALS.map((x) => '<button class="abtn' + (x === cur ? " cur" : "") + '" data-mopt="' + x + '">' + x + "</button>").join("") +
      '</div><div class="agroup"><button class="abtn cancel" data-mx>취소</button></div></div>';
  }
  let mealTouched = false;
  const MSEL = "[data-mdd],[data-mopt],[data-mx]";
  // 손을 뗄 때 열기: 스크롤하다 스친 건 무시 (움직임 10px 넘으면 취소)
  let mt = null;
  document.addEventListener("touchstart", (e) => {
    const t = e.target.closest && e.target.closest(MSEL);
    mt = t ? { t, x: e.touches[0].clientX, y: e.touches[0].clientY, at: Date.now() } : null;
  }, { passive: true, capture: true });
  document.addEventListener("touchmove", (e) => {
    if (mt && Math.hypot(e.touches[0].clientX - mt.x, e.touches[0].clientY - mt.y) > 10) mt = null;
  }, { passive: true, capture: true });
  document.addEventListener("touchcancel", () => (mt = null), true);
  document.addEventListener("touchend", (e) => {
    const m = mt; mt = null;
    if (!m) return;
    e.preventDefault(); // 입력 중이면 키보드가 내려가지 않게
    mealTouched = true;
    if (Date.now() - m.at < 600 || m.t.hasAttribute("data-mx") || m.t.hasAttribute("data-mopt")) mealTap(m.t);
  }, { passive: false, capture: true });
  document.addEventListener("mousedown", (e) => { if (e.target.closest && e.target.closest(MSEL)) e.preventDefault(); }, true);
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest(MSEL);
    if (!t) return;
    e.stopPropagation();
    if (mealTouched) { mealTouched = false; return; }
    mealTap(t);
  }, true);

  pTodo.addEventListener("click", (e) => {
    if (performance.now() < suppressClickUntil) return;
    let t = e.target.closest("[data-act],[data-day]");
    // 등록된 줄을 탭하면 편집창 (체크박스·끼니 칩·삭제 버튼은 제외)
    const hw = e.target.closest(".rowwrap.habit");
    if (hw && !e.target.closest("[data-act=htoggle]")) { openHabitSetup(); return; }
    const rw = e.target.closest(".rowwrap[data-id]");
    if (rw && rw.dataset.id !== "__num" && !(t && /^(toggle|askdel)$/.test(t.dataset.act)) && !e.target.closest("[data-mdd]")) {
      if (rw.classList.contains("open")) { closeSwipe(); return; }
      if (rw.querySelector("textarea,input")) return;
      openItemMenu(rw); return;
    }
    if (!t) return;
    const c = cat();
    if (t.dataset.day) {
      const dk = t.dataset.day;
      UI.sel = dk;
      refresh();
      return;
    }
    const act = t.dataset.act;
    const wrap = t.closest(".rowwrap");
    if (wrap && wrap.classList.contains("open") && act !== "askdel") { closeSwipe(); return; }
    if (act === "prev" || act === "next") {
      slideMonth(act === "prev" ? -1 : 1);
    } else if (act === "cats") openCatSheet();
    else if (act === "add") { if (!t.querySelector("textarea")) focusAddRow(); }
    else if (act === "dadd") { if (!t.querySelector("textarea")) focusDietAdd(); }
    else if (act === "toggle") {
      const arr = items(c.id, UI.sel).map((it) => (it.id === wrap.dataset.id ? Object.assign({}, it, { d: !it.d }) : it));
      setItems(c.id, UI.sel, arr);
      haptic();
      refresh();
    } else if (act === "htoggle") {
      const hid = t.closest(".rowwrap").dataset.hid;
      const arr = items(c.id, UI.sel);
      setItems(c.id, UI.sel, arr.indexOf(hid) >= 0 ? arr.filter((x) => x !== hid) : arr.concat([hid]));
      haptic();
      refresh();
    } else if (act === "hsetup") openHabitSetup();
    else if (act === "hcopy") {
      const dt = parseKey(UI.sel);
      const pm = new Date(dt.getFullYear(), dt.getMonth() - 1, 1);
      const start = startDayFor(dt.getFullYear(), dt.getMonth());
      const hm = (S.habit[c.id] = S.habit[c.id] || {});
      hm[ymKey(dt.getFullYear(), dt.getMonth())] = habitsOf(c.id, pm.getFullYear(), pm.getMonth()).map((h) => (Array.isArray(h.days) ? { id: uid(), t: h.t, days: h.days.slice() } : { id: uid(), t: h.t, every: h.every, start }));
      save(); refresh(); toast("지난달 습관을 가져왔어요");
    } else if (act === "rate") {
      const r = rates(c.id);
      if (r[UI.sel] === t.dataset.r) delete r[UI.sel]; else r[UI.sel] = t.dataset.r;
      save(); haptic(); refresh();
    } else if (act === "edit") {
      // 글자를 누르면: 할일은 완료/미완료, 식단은 반응 없음 (편집은 꾹 눌러서)
      if (c.type === "check" && !wrap.dataset.es && !(items(c.id, UI.sel).find((x) => x.id === wrap.dataset.id) || {}).ev) {
        setItems(c.id, UI.sel, items(c.id, UI.sel).map((it) => (it.id === wrap.dataset.id ? Object.assign({}, it, { d: !it.d }) : it)));
        haptic();
        refresh();
      }
    } else if (act === "numedit") {
      // 몸무게: 비어 있으면 바로 입력, 적힌 뒤엔 탭하면 편집창
      if (t.querySelector("input")) return;
      if (wrap.classList.contains("open")) { closeSwipe(); return; }
      const cur = bucket(c.id)[UI.sel];
      if (cur == null || cur === "") editNumber(wrap); else openItemMenu(wrap);
    } else if (act === "askdel") askDelete(wrap);
  });

  // 여러 날 일정은 시작한 날 칸에 저장돼 있음
  const kOf = (wrap) => (wrap && wrap.dataset.es) || UI.sel;
  function editItem(wrap) {
    const c = cat();
    const id = wrap.dataset.id, K = kOf(wrap);
    const it = items(c.id, K).find((x) => x.id === id);
    if (!it) return;
    const side = $(".side", wrap); if (side) side.remove();
    startInput(wrap, it.t, (val) => {
      let arr = items(c.id, K);
      arr = val ? arr.map((x) => (x.id === id ? Object.assign({}, x, { t: val }) : x)) : arr.filter((x) => x.id !== id);
      setItems(c.id, K, arr);
      refresh();
    });
  }
  function editNumber(wrap) {
    const c = cat();
    const cur = bucket(c.id)[UI.sel];
    startInput(wrap, cur == null ? "" : String(cur), (val) => {
      const b = bucket(c.id);
      const n = val.replace(/,/g, ".");
      if (n) b[UI.sel] = n; else delete b[UI.sel];
      save();
      refresh();
    }, { decimal: true, placeholder: "탭하여 입력" });
  }

  function askDelete(wrap) {
    const c = cat();
    const id = wrap.dataset.id;
    let name;
    if (id === "__num") name = String(bucket(c.id)[UI.sel]);
    let rest = "";
    if (id !== "__num") { const it = items(c.id, kOf(wrap)).find((x) => x.id === id); name = it ? it.t : ""; rest = multiDel(it, kOf(wrap)); }
    confirmDel(name, rest || josa(name) + " 삭제할까요?", () => {
      if (id === "__num") { delete bucket(c.id)[UI.sel]; save(); }
      else setItems(c.id, kOf(wrap), items(c.id, kOf(wrap)).filter((x) => x.id !== id));
      refresh();
    }, () => closeSwipe());
  }

  // 여러 날 약속 지울 때: "나트랑여행 5일치 일정을 / 모두 삭제할까요?"
  function multiDel(it, k) {
    if (!it || !it.e || it.e <= k) return "";
    return " " + spanDays({ s: k, e: it.e }) + "일치 일정을<br>모두 삭제할까요?";
  }
  function keepFocusTap(el, fn) {
    let touched = false;
    el.addEventListener("touchstart", (e) => { if (!e.target.closest("button")) return; e.preventDefault(); touched = true; fn(e); }, { passive: false });
    el.addEventListener("mousedown", (e) => { if (e.target.closest("button")) e.preventDefault(); });
    el.addEventListener("click", (e) => { if (touched) { touched = false; return; } if (e.target.closest("button")) fn(e); });
  }

  // ---- 팝업 ----
  // 확인 팝업: 열려 있는 바텀시트는 닫지 않고 그 위에 띄움
  function dialog(html, yesLabel, onYes, onNo, noLabel) {
    const box = document.createElement("div");
    box.className = "dlgwrap";
    box.innerHTML = '<div class="dim dlgdim"></div><div class="dialog" role="alertdialog"><div class="dlg-msg"><p>' + html + '</p></div><div class="dlg-btns">' +
      (noLabel === null ? "" : '<button class="keep">' + (noLabel || "유지") + "</button>") + '<button class="go">' + yesLabel + "</button></div></div>";
    if (document.activeElement && document.activeElement.blur && !layer.contains(document.activeElement)) document.activeElement.blur();
    layer.appendChild(box);
    const close = () => box.remove();
    const keep = $(".keep", box);
    if (keep) keep.onclick = () => { close(); onNo && onNo(); };
    $(".dlgdim", box).onclick = () => { close(); onNo && onNo(); };
    $(".go", box).onclick = () => { close(); onYes && onYes(); };
  }
  const confirmDel = (name, rest, onYes, onNo, yes) => dialog("<b>" + esc(name) + "</b>" + rest, yes || "삭제", onYes, onNo);
  const info = (t) => dialog(esc(t), "확인", null, null, null);

  // 아이폰 기본 액션 시트
  function actionSheet(title, acts) {
    layer.innerHTML = '<div class="dim" id="aDim"></div><div class="asheet" role="dialog"><div class="agroup">' + (title ? '<div class="atitle">' + esc(title) + "</div>" : "") +
      acts.map((a, i) => '<button class="abtn' + (a.red ? " red" : "") + '" data-i="' + i + '">' + esc(a.label) + (a.date ? '<input type="date" value="' + a.date.value + '" aria-label="' + esc(a.label) + '">' : "") + "</button>").join("") +
      '</div><div class="agroup"><button class="abtn cancel" data-i="x">취소</button></div></div>';
    const close = () => { layer.innerHTML = ""; };
    $("#aDim").onclick = close;
    $$(".abtn", layer).forEach((b) => {
      const a = acts[+b.dataset.i];
      if (b.dataset.i === "x") { b.onclick = close; return; }
      if (a.date) {
        const inp = $("input", b);
        inp.addEventListener("change", () => { if (inp.value) { close(); a.date.onChange(inp.value); } });
        return;
      }
      b.onclick = () => { close(); a.fn(); };
    });
  }

  // ---- 밀어서 삭제 · 길게 누르기 · 탭 스와이프 ----
  let gesture = null;
  let suppressClickUntil = 0;
  const SW = 80; // 삭제 버튼 자리
  // 삭제 네모: 줄이 밀린 만큼 커짐 (줄 끝과 12px, 오른쪽 끝과 12px)
  const delW = (w, x) => { const b = w.querySelector(".delbtn"); if (b) b.style.width = Math.max(0, -x - 24) + "px"; };
  function shutRow(w) {
    w.classList.remove("open", "rowdrag");
    w.querySelector(".row").style.transform = "";
    delW(w, 0);
    setTimeout(() => { if (!w.classList.contains("open") && !w.classList.contains("rowdrag")) { w.classList.remove("swiping"); const b = w.querySelector(".delbtn"); if (b) b.style.width = ""; } }, 220);
  }
  function closeSwipe() { $$(".rowwrap.open").forEach(shutRow); }

  const pager = $("#pager");
  pager.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (layer.firstChild) return;
    suppressClickUntil = 0;
    if (e.target.closest(".tchips, .inwrap")) return; // 입력·편집 중인 줄은 밀기/꾹 누르기 없음
    const wrap = e.target.closest(".rowwrap:not(.add):not(.ev)");
    const inEditor = e.target.closest(".ed");
    gesture = { x: e.clientX, y: e.clientY, wrap, axis: null, dx: 0, inEditor, id: e.pointerId };
  });
  pager.addEventListener("pointermove", (e) => {
    const g = gesture;
    if (!g || g.done || e.pointerId !== g.id) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.axis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      clearTimeout(g.lp);
      g.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (g.axis === "x") {
        if (g.wrap && UI.tab === 0 && !g.wrap.classList.contains("habit") && (dx < 0 || g.wrap.classList.contains("open"))) g.mode = "row";
        else if (g.inEditor && window.getSelection && String(window.getSelection()).length) g.mode = null;
        else g.mode = UI.tab === 0 ? "month" : null; // 옆으로 밀면 달 이동 (메모에선 아무 일 없음)
        if (g.mode === "row") { closeOthers(g.wrap); g.wrap.classList.add("swiping", "rowdrag"); g.base = g.wrap.classList.contains("open") ? -SW : 0; }
        if (g.mode === "month") { g.cal = $("#cal"); if (g.cal) g.cal.classList.add("drag"); }
        // 옆으로 미는 동안 위아래 스크롤이 같이 움직이지 않게
        $$(".page").forEach((p) => p.classList.add("lock"));
      }
    }
    if (g.axis !== "x") return;
    g.dx = dx;
    if (g.mode === "row") {
      const x = Math.min(0, g.base + dx);
      g.wrap.querySelector(".row").style.transform = "translateX(" + x + "px)";
      delW(g.wrap, x);
      const far = x < -pager.clientWidth * 0.45;
      if (far !== !!g.far) { g.far = far; if (far) haptic(); }
    } else if (g.mode === "month" && g.cal) {
      // 손가락을 그대로 따라오게
      g.cal.style.transform = "translateX(" + dx * 0.4 + "px)";
      g.cal.style.opacity = String(1 - Math.min(Math.abs(dx) / pager.clientWidth, 1) * 0.3);
    }
  });
  pager.addEventListener("touchmove", (e) => { if (gesture && gesture.axis === "x" && gesture.mode) e.preventDefault(); }, { passive: false });
  function endGesture(e) {
    const g = gesture;
    if (!g || (e && e.pointerId !== g.id)) return;
    clearTimeout(g.lp);
    gesture = null;
    $$(".page").forEach((p) => p.classList.remove("lock"));
    if (g.done) return;
    if (g.axis === "x") suppressClickUntil = performance.now() + 300;
    if (g.mode === "row") {
      const x = g.base + g.dx;
      const row = g.wrap.querySelector(".row");
      g.wrap.classList.remove("rowdrag");
      if (x < -40) { row.style.transform = "translateX(-" + SW + "px)"; delW(g.wrap, -SW); g.wrap.classList.add("open"); if (x < -pager.clientWidth * 0.45) askDelete(g.wrap); }
      else shutRow(g.wrap);
    } else if (g.mode === "month") {
      const go = Math.abs(g.dx) > Math.min(60, pager.clientWidth * 0.15) ? (g.dx < 0 ? 1 : -1) : 0;
      if (!go) { if (g.cal) { g.cal.classList.remove("drag"); g.cal.style.transform = ""; g.cal.style.opacity = ""; } return; }
      haptic();
      slideMonth(go, null, g.cal);
    }
  }
  // 달 넘기기: 지금 달이 밀려 나가고 다음 달이 옆에서 미끄러져 들어옴 (두욱~)
  let sliding = false;
  function slideMonth(go, selK, cal0) {
    if (sliding) return;
    const cal = cal0 || $("#cal");
    const w = pager.clientWidth;
    const swap = () => {
      goMonth(go);
      if (selK) UI.sel = selK;
      renderTodo();
      const nc = $("#cal");
      if (!nc) { sliding = false; return; }
      nc.classList.add("drag");
      nc.style.transform = "translateX(" + go * w * 0.12 + "px)";
      nc.style.opacity = "0";
      nc.getBoundingClientRect();
      nc.classList.remove("drag");
      nc.classList.add("slidein");
      nc.style.transform = ""; nc.style.opacity = "";
      setTimeout(() => { nc.classList.remove("slidein"); sliding = false; }, 220);
    };
    if (!cal) { swap(); return; }
    sliding = true;
    cal.classList.remove("drag");
    cal.classList.add("slideout");
    cal.style.transform = "translateX(" + -go * w * 0.12 + "px)";
    cal.style.opacity = "0";
    setTimeout(swap, 90);
  }
  function closeOthers(keep) { $$(".rowwrap.open").forEach((w) => { if (w !== keep) shutRow(w); }); }
  pager.addEventListener("pointerup", endGesture);
  pager.addEventListener("pointercancel", (e) => { if (gesture && gesture.mode === "month") gesture.dx = 0; if (gesture && gesture.mode === "row") gesture.dx = 0; endGesture(e); });
  pager.addEventListener("contextmenu", (e) => { if (e.target.closest(".rowwrap")) e.preventDefault(); });

  // ---- 길게 누르기 메뉴 (아이폰 기본 액션 시트) ----
  function moveItem(c, id, nk) {
    const it = items(c.id, UI.sel).find((x) => x.id === id);
    if (!it || nk === UI.sel) return;
    setItems(c.id, UI.sel, items(c.id, UI.sel).filter((x) => x.id !== id));
    setItems(c.id, nk, c.type === "record" ? insertMeal(items(c.id, nk), it) : items(c.id, nk).concat([it]));
    refresh();
    const d = parseKey(nk);
    toast(d.getMonth() + 1 + "월 " + d.getDate() + "일로 옮겼어요");
  }
  function openItemMenu(wrap) {
    const c = cat();
    const id = wrap.dataset.id;
    if (id === "__num") {
      const v = bucket(c.id)[UI.sel];
      if (v == null || v === "") return;
      actionSheet(String(v), [{ label: "편집", fn: () => editNumber(wrap) }, { label: "삭제", red: true, fn: () => askDelete(wrap) }]);
      return;
    }
    if (c.type === "event") {
      const K = kOf(wrap);
      const it = items(c.id, K).find((x) => x.id === id);
      if (!it) return;
      const E = it.e && it.e > K ? it.e : K;
      const moveEv = (s0, e0, msg) => {
        setItems(c.id, K, items(c.id, K).filter((x) => x.id !== id));
        const n = Object.assign({}, it); delete n.e; if (e0 > s0) n.e = e0;
        setItems(c.id, s0, items(c.id, s0).concat([n]));
        refresh(); toast(msg || (e0 > s0 ? rangeLabel({ s: s0, e: e0 }) + "로 바꿨어요" : longDate(s0) + "로 옮겼어요"));
      };
      const plus1 = (k) => { const d = parseKey(k); d.setDate(d.getDate() + 1); return key(d); };
      const acts = [{ label: "편집", fn: () => editItem(wrap) },
        { label: "날짜 변경", fn: () => pickRange(K, E, (s0, e0) => moveEv(s0, e0)) }];
      if (!wrap.dataset.es && items(c.id, UI.sel).length > 1) acts.push({ label: "순서 변경", fn: openReorder });
      acts.push({ label: "삭제", red: true, fn: () => confirmDel(it.t, multiDel(it, K) || josa(it.t) + " 삭제할까요?", () => { setItems(c.id, K, items(c.id, K).filter((x) => x.id !== id)); refresh(); }) });
      actionSheet(it.t, acts);
      return;
    }
    if (c.type === "check") {
      const K = kOf(wrap);
      const it = items(c.id, K).find((x) => x.id === id);
      if (!it) return;
      const tmr = (k) => { const d = parseKey(k); d.setDate(d.getDate() + 1); return key(d); };
      const acts = [{ label: "편집", fn: () => openTaskInput(wrap, c, { it, K }) },
        { label: "내일로 이동", fn: () => {
          // 여러 날 일정은 기간 길이 그대로 하루씩 뒤로
          const n = Object.assign({}, it);
          if (n.e) n.e = tmr(n.e);
          setItems(c.id, K, items(c.id, K).filter((x) => x.id !== id));
          insertTask(c.id, tmr(K), n);
          refresh(); haptic(); toast(longDate(tmr(K)) + "로 옮겼어요");
        } },
        { label: "날짜 변경", fn: () => it.ev ? pickRange(K, it.e && it.e > K ? it.e : K, (s0, e0) => {
          const n = Object.assign({}, it); delete n.e; if (e0 > s0) n.e = e0;
          if (s0 === K) setItems(c.id, K, items(c.id, K).map((x) => (x.id === id ? n : x)));
          else { setItems(c.id, K, items(c.id, K).filter((x) => x.id !== id)); insertTask(c.id, s0, n); }
          refresh(); toast(e0 > s0 ? rangeLabel({ s: s0, e: e0 }) + "로 바꿨어요" : longDate(s0) + "로 옮겼어요");
        }, null, false, K, { free: true }) : pickRange(K, K, (v) => {
          // 여러 날 일정은 기간 길이를 그대로 두고 옮김
          const n = Object.assign({}, it);
          if (n.e) { const d = parseKey(n.e); d.setDate(d.getDate() + Math.round((parseKey(v) - parseKey(K)) / 864e5)); n.e = key(d); }
          setItems(c.id, K, items(c.id, K).filter((x) => x.id !== id));
          insertTask(c.id, v, n);
          refresh(); toast(longDate(v) + "로 옮겼어요");
        }, null, true) }];
      if (!wrap.dataset.es && items(c.id, UI.sel).length > 1) acts.push({ label: "순서 변경", fn: openReorder });
      acts.push({ label: "삭제", red: true, fn: () => confirmDel(it.t, multiDel(it, K) || josa(it.t) + " 삭제할까요?", () => { setItems(c.id, K, items(c.id, K).filter((x) => x.id !== id)); refresh(); }) });
      actionSheet(it.t, acts);
      return;
    }
    const it = items(c.id, UI.sel).find((x) => x.id === id);
    if (!it) return;
    const acts = [{ label: "편집", fn: () => editItem(wrap) }];
    if (c.type !== "record") acts.push({ label: "날짜 변경", fn: () => pickRange(UI.sel, UI.sel, (v) => moveItem(c, id, v), null, true) });
    if (items(c.id, UI.sel).length > 1) acts.push({ label: "순서 변경", fn: openReorder });
    acts.push({ label: "삭제", red: true, fn: () => confirmDel(it.t, josa(it.t) + " 삭제할까요?", () => { setItems(c.id, UI.sel, items(c.id, UI.sel).filter((x) => x.id !== id)); refresh(); }) });
    actionSheet(it.t, acts);
  }

  // ---- 순서 변경 ----
  // 순서 바꾸기 카드: 원래 줄 그대로 복사 (체크박스·선·글자 위치가 바뀌지 않게)
  function liftRow(w) {
    const x = w.cloneNode(true);
    x.classList.remove("open", "swiping", "rowdrag");
    x.removeAttribute("data-act");
    $$(".delbg", x).forEach((d) => d.remove());
    const r = x.querySelector(".row"); r.style.transform = "";
    return x.outerHTML;
  }
  function openReorder() {
    const c = cat();
    const arr = items(c.id, UI.sel).slice();
    const wraps = $$("#list .rowwrap[data-id]").filter((w) => w.dataset.id !== "__num" && !w.dataset.es);
    if (!wraps.length) { layer.innerHTML = ""; return; }
    const rects = wraps.map((w) => w.getBoundingClientRect());
    const top0 = rects[0].top + 2;
    const hs = rects.map((r) => r.height - 4);
    layer.innerHTML = '<div class="dim" id="rDim"></div>' + arr.map((it, i) => '<div class="lift moving" data-i="' + i + '" style="top:' + (rects[i].top + 2) + "px;height:" + hs[i] + 'px;touch-action:none"><div class="list' + ($("#list").classList.contains("rec") ? " rec" : "") + '">' + liftRow(wraps[i]) + '</div><span class="grip">' + IC.grip + "</span></div>").join("");
    $$(".lift .row", layer).forEach((r) => (r.style.transform = ""));
    const cards = $$(".lift", layer);
    let order = arr.map((_, i) => i);
    const tops = () => { let y = top0; return order.map((ci) => { const t = y; y += hs[ci] + 4; return t; }); };
    const place = () => { const tp = tops(); order.forEach((ci, pos) => { if (!cards[ci].classList.contains("dragging")) cards[ci].style.top = tp[pos] + "px"; }); };
    cards.forEach((card, ci) => {
      card.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        card.setPointerCapture(e.pointerId);
        card.classList.add("dragging");
        card.classList.remove("moving");
        haptic();
        const y0 = e.clientY, start = parseFloat(card.style.top);
        const mv = (ev) => {
          const y = start + ev.clientY - y0;
          card.style.top = y + "px";
          const center = y + hs[ci] / 2;
          const others = order.filter((x) => x !== ci);
          let pos = 0, acc = top0;
          for (let p = 0; p < others.length; p++) { if (center > acc + hs[others[p]] / 2) pos = p + 1; acc += hs[others[p]] + 4; }
          const cur = order.indexOf(ci);
          if (pos !== cur) { order.splice(cur, 1); order.splice(pos, 0, ci); place(); }
        };
        const up = () => {
          card.removeEventListener("pointermove", mv);
          card.removeEventListener("pointerup", up);
          card.removeEventListener("pointercancel", up);
          card.classList.remove("dragging");
          card.classList.add("moving");
          place();
        };
        card.addEventListener("pointermove", mv);
        card.addEventListener("pointerup", up);
        card.addEventListener("pointercancel", up);
      });
    });
    $("#rDim").onclick = () => { setItems(c.id, UI.sel, order.map((i) => arr[i])); if (c.type === "check") { S.man = S.man || {}; S.man[UI.sel] = 1; } layer.innerHTML = ""; refresh(); };
  }

  function toast(msg) {
    $$(".toast").forEach((x) => x.remove());
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2000);
  }

  // ============ 분류 시트 (보기 → 편집 → 새 분류, 한 시트 안에서 바뀜) ============
  const TYPES = [
    { t: "check", name: "체크리스트", desc: "할일을 적고 하나씩 체크해요" },
    { t: "number", name: "숫자", desc: "몸무게처럼 하루에 숫자 하나를 적어요" },
    { t: "record", name: "식단", desc: "아침·점심·저녁·간식을 적고 평가해요" },
    { t: "habit", name: "습관", desc: "이번 달 습관을 정하면 요일대로 달력에 놓여요" },
  ];
  // 새 분류 고를 때 보여주는 달력 칸 미리보기 (1일 기준)
  function previewCell(t) {
    const bar = (o) => '<svg width="4" height="10" viewBox="0 0 4 10" fill="none" aria-hidden="true"><path d="M1 2L1 9" stroke="currentColor" stroke-width="1.2"' + (o ? ' opacity="0.4"' : "") + "/></svg>";
    let inner = "", cls = "", mark = "";
    if (t === "check") inner = '<div class="pv">' + [["운동", 0], ["장보기", 0], ["책 읽기", 1]].map((x) => '<div class="ln' + (x[1] ? " undone" : "") + '">' + bar(x[1]) + "<i>" + x[0] + "</i></div>").join("") + "</div>";
    if (t === "number") { inner = '<div class="val">51.2</div>'; cls = " numc"; }
    if (t === "record") { inner = '<div class="mtxt">아,점,저,간</div>'; mark = '<span class="mark">' + IC.good(9) + "</span>"; }
    if (t === "habit") inner = '<div class="dots"><b></b><b></b><b></b><b class="o"></b></div>';
    if (t === "event") inner = '<div class="hname">신정</div><div class="pvbar">여행</div>';
    if (t === "event") cls = " hol";
    return '<span class="day has pvcell' + cls + '" aria-hidden="true"><span class="dtop"><span class="num"><span>1</span></span>' + mark + "</span>" + inner + "</span>";
  }
  function openCatSheet(mode) {
    mode = mode || "view";
    const chip = $(".chip");
    chip && chip.classList.add("open");
    const close = () => { layer.innerHTML = ""; const ch = $(".chip"); ch && ch.classList.remove("open"); renderTodo(); };
    let html = '<div class="dim" id="sDim"></div><div class="sheet" role="dialog" aria-label="분류">';
    if (mode === "view") {
      html += '<div class="sheet-h"><b>분류</b><button class="pill" id="sEdit">편집</button></div><div class="sheet-l">' +
        S.cats.map((c) => '<button class="sheet-r' + (c.id === UI.cat ? " on" : "") + '" data-c="' + c.id + '"><span class="sic">' + (TIC[c.icon || c.type] || TIC.check) + '</span><span class="nm">' + esc(c.name) + "</span>" + (c.id === UI.cat ? IC.check20 : "") + "</button>").join("") + "</div>";
    } else if (mode === "edit") {
      // 편집: 순서 바꾸기 + 보고 있는 달 기록 비우기 (분류 추가·삭제·이름 바꾸기는 없음)
      html += '<div class="sheet-h"><b>분류 편집</b><button class="pill" id="sDone">완료</button></div><div class="sheet-l" id="elist">' +
        S.cats.map((c) => '<div class="sheet-r" data-c="' + c.id + '"><span class="sic">' + (TIC[c.icon || c.type] || TIC.check) + '</span><span class="nm">' + esc(c.name) + '</span><button class="ctrash" data-reset="' + c.id + '" aria-label="' + esc(c.name) + ' 이번 달 기록 비우기">' + IC.reset + '</button><span class="grip" aria-label="순서 바꾸기">' + IC.grip + "</span></div>").join("") +
        "</div>";
    } else {
      html += '<div class="sheet-h"><div class="hl"><button class="back" id="sBack" aria-label="뒤로">' + IC.back + '</button><b>새 분류</b></div></div><div class="sheet-l">' +
        '<label class="sinput"><input id="cName" maxlength="20" placeholder="분류 이름" enterkeyhint="done"></label>' +
        TYPES.map((x, i) => '<button class="trow' + (i === 0 ? " on" : "") + '" data-t="' + x.t + '">' + previewCell(x.t) + '<span class="tt"><b>' + x.name + "</b><span>" + x.desc + '</span></span><span class="radio"></span></button>').join("") +
        '</div><div class="sheet-f"><button class="sbtn off" id="cAdd">추가</button></div>';
    }
    html += "</div>";
    layer.innerHTML = html;
    $("#sDim").onclick = () => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); close(); };
    if (mode === "view") {
      $("#sEdit").onclick = () => openCatSheet("edit");
      $$(".sheet-r", layer).forEach((b) => (b.onclick = () => { UI.cat = b.dataset.c; close(); }));
    } else if (mode === "edit") {
      $("#sDone").onclick = () => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); openCatSheet("view"); };
      $$("[data-reset]", layer).forEach((b) => (b.onclick = () => askReset(S.cats.find((x) => x.id === b.dataset.reset))));
      gripSort($("#elist"));
    } else {
      let type = "check";
      const inp = $("#cName"), btn = $("#cAdd");
      setTimeout(() => inp.focus(), 50);
      inp.addEventListener("input", () => btn.classList.toggle("off", !inp.value.trim()));
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) inp.blur(); });
      $$(".trow", layer).forEach((b) => (b.onclick = () => { type = b.dataset.t; $$(".trow", layer).forEach((x) => x.classList.toggle("on", x === b)); }));
      $("#sBack").onclick = () => openCatSheet("edit");
      btn.onclick = () => {
        const name = inp.value.trim();
        if (!name) { toast("분류 이름을 먼저 적어 주세요"); inp.focus(); return; }
        const c = { id: uid(), name, type };
        S.cats.push(c);
        save(); saveNow();
        UI.cat = c.id;
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        close();
        if (type === "habit") openHabitSetup();
      };
    }
  }
  // 손잡이로 순서 바꾸기 (분류 편집)
  function gripSort(box) {
    $$(".sheet-r .grip", box).forEach((g) => {
      g.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        const row = g.closest(".sheet-r");
        const rows = $$(".sheet-r[data-c]", box);
        const h = row.getBoundingClientRect().height;
        const startIdx = rows.indexOf(row);
        let idx = startIdx;
        g.setPointerCapture(e.pointerId);
        row.classList.add("dragging");
        haptic();
        const y0 = e.clientY;
        const mv = (ev) => {
          const dy = ev.clientY - y0;
          row.style.transform = "translateY(" + dy + "px)";
          idx = Math.max(0, Math.min(rows.length - 1, startIdx + Math.round(dy / h)));
          rows.forEach((r, i) => {
            if (r === row) return;
            let shift = 0;
            if (startIdx < idx && i > startIdx && i <= idx) shift = -h;
            if (startIdx > idx && i < startIdx && i >= idx) shift = h;
            r.style.transform = shift ? "translateY(" + shift + "px)" : "";
            r.style.transition = "transform .15s";
          });
        };
        const up = () => {
          g.removeEventListener("pointermove", mv);
          g.removeEventListener("pointerup", up);
          g.removeEventListener("pointercancel", up);
          const moved = S.cats.splice(startIdx, 1)[0];
          S.cats.splice(idx, 0, moved);
          save(); saveNow();
          openCatSheet("edit");
        };
        g.addEventListener("pointermove", mv);
        g.addEventListener("pointerup", up);
        g.addEventListener("pointercancel", up);
      });
    });
  }

  // ============ 밀어서 들어가는 화면 (왼쪽 끝에서 밀면 뒤로) ============
  let pushEl = null, pushBack = null;
  function openPush(html, onBack) {
    if (pushEl) pushEl.remove();
    $$(".bottombtn, .bfade").forEach((b) => b.remove());
    pushEl = document.createElement("div");
    pushEl.className = "push";
    pushEl.innerHTML = html;
    document.body.appendChild(pushEl);
    pushBack = onBack || closePush;
    const el = pushEl;
    let sx = null, sy = 0, dx = 0, on = false;
    el.addEventListener("pointerdown", (e) => { sx = e.clientX < 28 ? e.clientX : null; sy = e.clientY; dx = 0; on = false; });
    el.addEventListener("pointermove", (e) => {
      if (sx === null) return;
      dx = e.clientX - sx;
      if (!on && Math.abs(e.clientY - sy) > Math.abs(dx)) { sx = null; return; }
      if (dx > 8) on = true;
      if (on) el.style.transform = "translateX(" + Math.max(0, dx) + "px)";
    });
    const end = () => { if (sx === null) return; sx = null; if (on && dx > el.clientWidth * 0.3) { el.style.transform = ""; pushBack(); } else el.style.transform = ""; on = false; };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("touchmove", (e) => { if (on) e.preventDefault(); }, { passive: false });
    return pushEl;
  }
  function closePush() {
    if (!pushEl) return;
    const el = pushEl;
    pushEl = null;
    $$(".bottombtn, .bfade").forEach((b) => b.remove());
    el.remove();
  }
  const pnav = (title, back) => '<div class="pnav"><div class="bar"><button class="back" id="' + back + '" aria-label="뒤로">' + IC.back + "</button><b>" + title + '</b><span style="width:40px"></span></div></div>';
  function bottomBtn(label, onClick, offMsg) {
    const btn = document.createElement("button");
    btn.className = "bottombtn";
    btn.textContent = label;
    btn.onclick = () => { if (btn.classList.contains("off")) { if (offMsg) toast(typeof offMsg === "function" ? offMsg() : offMsg); return; } onClick(); };
    // 버튼 뒤 흰 그라데이션 (버튼 위로 20px 더)
    const fade = document.createElement("div");
    fade.className = "bfade";
    document.body.appendChild(fade);
    document.body.appendChild(btn);
    return btn;
  }

  // ============ 습관 정하기 (바텀시트) ============
  function startDayFor() { return 1; } // 언제 정해도 그달 1일부터
  function openHabitSetup() {
    const c = cat();
    const dt = parseKey(UI.sel);
    const y = dt.getFullYear(), m = dt.getMonth();
    const days = new Date(y, m + 1, 0).getDate();
    const hm = (S.habit[c.id] = S.habit[c.id] || {});
    const K = ymKey(y, m);
    const list = () => (hm[K] = hm[K] || []);
    let draft = null; // 새 습관: 이름과 요일을 같이 정함 (처음엔 매일)
    const NEW = () => ({ t: "", days: ALLD.slice() });
    const daysOf = (h) => (Array.isArray(h.days) ? h.days : (h.every || 1) <= 1 ? ALLD.slice() : []);
    const done = () => {
      if (draft && draft.t.trim()) list().push({ id: uid(), t: draft.t.trim(), days: draft.days.slice() });
      draft = null;
      if (!list().length) delete hm[K];
      save(); layer.innerHTML = ""; refresh();
    };
    const CHK_ON = SV(20, 20, '<rect x="2.5" y="2.5" width="15" height="15" rx="4.5" fill="currentColor"/><path d="M6.8 10.2l2.2 2.2 4.2-4.4" stroke="var(--bg)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>');
    const CHK_OFF = SV(20, 20, '<rect x="3" y="3" width="14" height="14" rx="4"' + TW + "/>");
    const daysHTML = (h) => {
      const d = daysOf(h), all = d.length === 7;
      return '<button class="hall' + (all ? " on" : "") + '" data-all aria-pressed="' + all + '">' + (all ? CHK_ON : CHK_OFF) + "<span>매일</span></button>";
    };
    const chipsHTML = (h) => {
      const d = daysOf(h);
      return '<div class="wds">' + WORDER.map((x) => '<button class="wd' + (d.indexOf(x) >= 0 ? " on" : "") + '" data-wd="' + x + '" aria-pressed="' + (d.indexOf(x) >= 0) + '">' + WD[x] + "</button>").join("") + "</div>" +
        (!Array.isArray(h.days) && (h.every || 1) > 1 ? '<p class="hold">지금은 ' + h.every + "일마다예요. 요일을 누르면 요일로 바뀌어요.</p>" : "");
    };
    // 요일 하나 켜고 끄기 / 매일 켜고 끄기
    const flip = (h, b) => {
      let d = daysOf(h).slice();
      if (b.hasAttribute("data-all")) d = d.length === 7 ? [] : ALLD.slice();
      else { const x = +b.dataset.wd; d = d.indexOf(x) >= 0 ? d.filter((y) => y !== x) : d.concat([x]); }
      h.days = d; delete h.every; delete h.start;
    };
    const syncRow = (r, h) => {
      const d = daysOf(h), all = d.length === 7;
      const a = $("[data-all]", r);
      a.classList.toggle("on", all); a.setAttribute("aria-pressed", all); a.firstElementChild.outerHTML = all ? CHK_ON : CHK_OFF;
      $$("[data-wd]", r).forEach((w) => { const on = d.indexOf(+w.dataset.wd) >= 0; w.classList.toggle("on", on); w.setAttribute("aria-pressed", on); });
      const hold = $(".hold", r); if (hold) hold.remove();
    };
    // 시트는 한 번만 그리고, 바뀌는 줄만 다시 그려서 움찔거리지 않게
    layer.innerHTML = '<div class="dim" id="hDim"></div><div class="sheet" role="dialog" aria-label="이번 달 습관"><div class="sheet-h"><b>이번 달 습관</b><button class="pill" id="hDone">완료</button></div><div class="sheet-l">' +
      '<div id="hl"></div></div></div>';
    $("#hDim").onclick = done;
    $("#hDone").onclick = () => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); done(); };
    const box = $("#hl", layer);
    const paint = (focusDraft) => {
      box.innerHTML = list().map((h) => '<div class="hrow" data-h="' + h.id + '"><div class="hline"><button data-hdel aria-label="' + esc(h.t) + ' 삭제">' + IC.minus + '</button><div class="tt"><b>' + esc(h.t) + "</b></div>" + daysHTML(h) + (list().length > 1 ? '<span class="hgrip" aria-label="순서 변경">' + IC.grip + "</span>" : "") + "</div>" + chipsHTML(h) + "</div>").join("") +
        (draft ? '<div class="hrow draft"><div class="hline"><span class="plusc">' + IC.plus + '</span><div class="tt"><input id="hNew" placeholder="습관 이름" maxlength="30" enterkeyhint="done" value="' + esc(draft.t) + '"></div>' + daysHTML(draft) + "</div>" + chipsHTML(draft) + "</div>"
          : '<button class="sheet-r addr" id="hAdd"><span class="plusc">' + IC.plus + '</span><span class="nm">습관 추가</span></button>');
      $$(".hrow[data-h]", box).forEach((r) => {
        const h = list().find((x) => x.id === r.dataset.h);
        // 이름을 누르면 그 자리에서 이름 고치기
        const tt = $(".tt", r);
        tt.addEventListener("click", () => {
          if ($("input", tt)) return;
          tt.innerHTML = '<input class="hnmin" maxlength="30" enterkeyhint="done" value="' + esc(h.t) + '">';
          const inp = $("input", tt);
          let fin = false;
          const end = () => {
            if (fin) return; fin = true;
            const v = inp.value.trim();
            if (v && v !== h.t) { h.t = v; save(); haptic(); }
            tt.innerHTML = "<b>" + esc(h.t) + "</b>";
            const del = $("[data-hdel]", r); if (del) del.setAttribute("aria-label", h.t + " 삭제");
          };
          inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); inp.blur(); } });
          inp.addEventListener("blur", end);
          noPanSheet(box.closest(".sheet"), inp);
          try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) {}
        });
        r.addEventListener("click", (e) => { const b = e.target.closest("[data-all],[data-wd]"); if (!b) return; flip(h, b); syncRow(r, h); save(); haptic(); });
        $("[data-hdel]", r).onclick = () => {
          // 분류 삭제처럼 확인 받고 지움 (체크해 둔 기록 수도 알려줌)
          const b = bucket(c.id);
          const n = Object.keys(b).filter((k) => Array.isArray(b[k]) && b[k].indexOf(h.id) >= 0).length;
          if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
          confirmDel(h.t, n ? " 기록 " + n + "개도 같이 지울까요?" : josa(h.t) + " 이번 달 습관에서 지울까요?", () => {
            hm[K] = list().filter((x) => x.id !== h.id);
            Object.keys(b).forEach((k) => { if (Array.isArray(b[k]) && b[k].indexOf(h.id) >= 0) { b[k] = b[k].filter((x) => x !== h.id); if (!b[k].length) delete b[k]; } });
            save(); haptic(); openHabitSetup();
          }, () => openHabitSetup());
        };
      });
      // 오른쪽 손잡이로 순서 바꾸기
      $$(".hgrip", box).forEach((g) => g.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        const rows = $$(".hrow[data-h]", box);
        const row = g.closest(".hrow");
        const from = rows.indexOf(row);
        const rects = rows.map((r) => r.getBoundingClientRect());
        const hh = rects[from].height;
        let to = from;
        g.setPointerCapture(e.pointerId);
        row.classList.add("hdrag");
        haptic();
        const y0 = e.clientY;
        const mv = (ev) => {
          const dy = ev.clientY - y0;
          row.style.transform = "translateY(" + dy + "px)";
          const mid = rects[from].top + hh / 2 + dy;
          to = from;
          rects.forEach((r, i) => { if (i > from && mid > r.top + r.height / 2) to = i; if (i < from && mid < r.top + r.height / 2 && to === from) to = i; });
          rows.forEach((r, i) => {
            if (r === row) return;
            const sh = from < to && i > from && i <= to ? -hh : from > to && i < from && i >= to ? hh : 0;
            r.style.transition = "transform .15s"; r.style.transform = sh ? "translateY(" + sh + "px)" : "";
          });
        };
        const up = () => {
          g.removeEventListener("pointermove", mv); g.removeEventListener("pointerup", up); g.removeEventListener("pointercancel", up);
          if (to !== from) { const arr = list(); const [m] = arr.splice(from, 1); arr.splice(to, 0, m); save(); haptic(); }
          paint();
        };
        g.addEventListener("pointermove", mv); g.addEventListener("pointerup", up); g.addEventListener("pointercancel", up);
      }));
      const add = $("#hAdd", box);
      if (add) add.onclick = () => { draft = NEW(); paint(true); };
      const dr = $(".hrow.draft", box);
      if (dr) {
        const inp = $("#hNew", dr);
        // 요일·매일을 눌러도 키보드가 내려가지 않게
        keepFocusTap(dr, (e) => { const b = e.target.closest("[data-all],[data-wd]"); if (!b) return; flip(draft, b); syncRow(dr, draft); haptic(); });
        let dead = false;
        const commit = (again) => {
          if (dead) return;
          dead = true;
          const v = inp.value.trim();
          if (v) { list().push({ id: uid(), t: v, days: draft.days.slice() }); save(); haptic(); }
          draft = again && v ? NEW() : null;
          // 다른 버튼을 눌러 입력이 끝난 경우엔 그 누름이 먼저 처리되도록 조금 뒤에 다시 그림
          if (again) paint(!!v); else setTimeout(() => { if (box.isConnected) paint(); }, 150);
        };
        inp.addEventListener("input", () => (draft.t = inp.value));
        inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); commit(true); } });
        inp.addEventListener("blur", () => { if (draft && !dead) commit(false); });
        if (focusDraft) {
          const sh = box.closest(".sheet"), sc = box.closest(".sheet-l");
          noPanSheet(sh, inp);
          const t0 = performance.now();
          const stick = () => { if (!sc || !inp.isConnected) return; sc.scrollTop = sc.scrollHeight; if (performance.now() - t0 < 700) requestAnimationFrame(stick); };
          stick();
        }
      }
    };
    // 아직 습관이 없으면 바로 이름 칸에 커서 (습관 추가를 안 눌러도 됨)
    if (!list().length) { draft = NEW(); paint(true); } else paint();
  }

  // ============ 설정 (톱니바퀴) ============
  const bkFile = document.createElement("input");
  bkFile.type = "file";
  bkFile.accept = "application/json,.json";
  bkFile.hidden = true;
  document.body.appendChild(bkFile);
  bkFile.onchange = () => { importBackup(bkFile.files[0]); bkFile.value = ""; };
  function openSettings() {
    const c = cat();
    const acc = Sync.user ? '<button class="grow" data-s="acc">로그아웃</button>'
      : '<button class="grow" data-s="acc">로그인<span class="chev">' + IC.chevR + "</span></button>";
    layer.innerHTML = '<div class="dim" id="gDim"></div><div class="sheet" role="dialog" aria-label="설정"><div class="sheet-h"><b>설정</b></div><div class="sheet-l">' +
      '<div class="glist">' + acc + "</div>" +
      '<div class="glist"><button class="grow" data-s="out">백업 내보내기<span class="chev">' + IC.chevR + '</span></button><button class="grow" data-s="in">백업 불러오기<span class="chev">' + IC.chevR + "</span></button></div>" +
      '<div class="glist"><button class="grow red" data-s="reset">전체 기록 초기화</button></div></div></div>';
    const close = () => { layer.innerHTML = ""; };
    $("#gDim").onclick = close;
    $('[data-s="acc"]', layer).onclick = () => { close(); if (Sync.user) askLogout(); else openAccount(); };
    $('[data-s="out"]', layer).onclick = () => { close(); exportBackup(); };
    $('[data-s="in"]', layer).onclick = () => { close(); bkFile.click(); };
    $('[data-s="reset"]', layer).onclick = () => { close(); askResetAll(); };
  }

  function askLogout() {
    dialog("<b>" + esc(Sync.user.email || "") + "</b>에서 로그아웃할까요?<br>이 폰에서는 기록이 안 보이고, 다시 로그인하면 그대로 돌아와요.", "로그아웃", async () => { await Sync.logout(); openAccount(true, true); }, null, "취소");
  }

  // 모든 달·모든 분류 기록 지우기 (메모는 그대로) — 두 번 확인
  function askResetAll() {
    dialog('<b>모든 기록을 초기화하시겠어요?</b><span class="dsub">초기화 후에는 되돌릴 수 없어요.</span>', "삭제", () => {
      setTimeout(() => dialog("<b>정말 삭제할까요?</b>", "삭제", () => {
        S.data = {}; S.rate = {}; S.habit = {};
        save(); saveNow(); refresh();
        toast("모든 기록을 지웠어요");
      }), 0);
    });
  }

  // 보고 있는 달의 한 분류 기록 모두 지우기
  function askReset(c, back) {
    c = c || cat();
    back = back || (() => {});
    const ym = String(UI.y).slice(-2) + "년 " + (UI.m + 1) + "월";
    const pre = UI.y + "-" + pad2(UI.m + 1) + "-";
    const b = bucket(c.id);
    const keys = Object.keys(b).filter((k) => k.indexOf(pre) === 0);
    const rk = Object.keys(rates(c.id)).filter((k) => k.indexOf(pre) === 0);
    const n = keys.reduce((sum, k) => sum + (Array.isArray(b[k]) ? b[k].length : b[k] !== "" && b[k] != null ? 1 : 0), 0);
    // 습관은 체크한 기록뿐 아니라 그달에 등록한 습관 자체도 내역으로 셈
    if (c.type === "habit") {
      const hm = S.habit[c.id] || {}, K = ymKey(UI.y, UI.m), hn = (hm[K] || []).length;
      if (!hn && !n) { toast(ym + "에는 지울 습관 기록이 없어요"); back(); return; }
      dialog(ym + " 습관 <b>" + hn + "개</b>" + (n ? "와 체크 기록 <b>" + n + "개</b>를" : "를") + "<br>모두 없앨까요?", "삭제", () => {
        keys.forEach((k) => delete b[k]);
        delete hm[K];
        save(); refresh(); back();
        toast(ym + " 습관 " + hn + "개를 삭제했어요");
      }, back);
      return;
    }
    if (!n && !rk.length) { toast(ym + "에는 지울 " + c.name + " 기록이 없어요"); back(); return; }
    dialog(ym + " " + esc(c.name) + " <b>" + (n + rk.length) + "개</b>를<br>모두 없앨까요?", "삭제", () => {
      keys.forEach((k) => delete b[k]);
      rk.forEach((k) => delete rates(c.id)[k]);
      save(); refresh(); back();
      toast(ym + " " + c.name + " " + (n + rk.length) + "개를 삭제했어요");
    }, back);
  }

  // ============ Supabase 로그인 · 동기화 ============
  const Sync = {
    cfg: window.TODO_CONFIG || {},
    sb: null, user: null, timer: 0, busy: false, pending: false, lastAt: 0, email: "",
    get ready() { return !!(this.cfg.supabaseUrl && this.cfg.supabaseAnonKey); },
    async load() {
      if (!this.ready || this.sb) return !!this.sb;
      if (!window.supabase) {
        // 인터넷이 느려도 로그인이 풀린 것처럼 보이지 않게 몇 번 다시 시도
        for (let i = 0; i < 3 && !window.supabase; i++) {
          await new Promise((res) => {
            const sc = document.createElement("script");
            sc.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js";
            sc.onload = res; sc.onerror = () => { sc.remove(); setTimeout(res, 1500 * (i + 1)); };
            document.head.appendChild(sc);
          });
        }
      }
      if (!window.supabase) return false;
      this.sb = window.supabase.createClient(this.cfg.supabaseUrl, this.cfg.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true, storageKey: "todo-auth" } });
      this.sb.auth.onAuthStateChange((ev, session) => {
        if (ev === "PASSWORD_RECOVERY") setTimeout(openSetPassword, 0);
        if (ev === "SIGNED_OUT") { this.user = null; updateGear(); }
        if (session && session.user) { this.user = session.user; updateGear(); }
      });
      const { data } = await this.sb.auth.getSession();
      this.user = data && data.session ? data.session.user : null;
      return true;
    },
    schedule() {
      if (!this.user) return;
      this.pending = true;
      clearTimeout(this.timer);
      this.timer = setTimeout(() => this.push(), 1500);
    },
    meta() { return { lastAt: this.lastAt, user: this.user ? this.user.id : "", email: this.user ? this.user.email : this.email }; },
    async push() {
      if (!this.user || this.busy) return;
      this.busy = true;
      try {
        const { error } = await this.sb.from("todo_state").upsert({ user_id: this.user.id, data: S, updated_at: new Date(S.updatedAt || Date.now()).toISOString() });
        if (error) throw error;
        this.pending = false;
        this.lastAt = Date.now();
        DB.set("sync", this.meta());
      } catch (e) {
        this.pending = true;
      } finally { this.busy = false; }
    },
    async pull() {
      if (!this.user) return;
      try {
        const meta = (await DB.get("sync")) || {};
        // 먼저 저장 시각만 확인하고, 계정 쪽이 더 새로울 때만 전체 기록을 받음 (데이터 사용량 절약)
        if (meta.user === this.user.id && !this.pending) {
          const h = await this.sb.from("todo_state").select("updated_at").eq("user_id", this.user.id).maybeSingle();
          if (h.error) throw h.error;
          const at = h.data ? new Date(h.data.updated_at).getTime() : 0;
          if (h.data && at === (S.updatedAt || 0)) { this.lastAt = Date.now(); DB.set("sync", this.meta()); return; }
        }
        const { data, error } = await this.sb.from("todo_state").select("data, updated_at").eq("user_id", this.user.id).maybeSingle();
        if (error) throw error;
        const remote = data && data.data;
        const remoteAt = data ? new Date(data.updated_at).getTime() : 0;
        const localAt = S.updatedAt || 0;
        const localHas = hasContent(S);
        if (!remote) { if (localHas) await this.push(); return; }
        if (meta.user !== this.user.id && localHas && hasContent(remote) && JSON.stringify(remote) !== JSON.stringify(S)) {
          return chooseDialog("어느 기록을 쓸까요?", "계정에 저장된 기록", "이 폰 기록", () => this.adopt(remote), () => { S.updatedAt = Date.now(); this.push(); });
        }
        if (remoteAt > localAt) this.adopt(remote);
        else if (localAt > remoteAt || this.pending) await this.push();
        else { this.lastAt = Date.now(); DB.set("sync", this.meta()); }
      } catch (e) { /* 인터넷이 안 되면 다음에 다시 */ }
    },
    adopt(remote) {
      S = normalize(remote);
      if (!S.cats.some((c) => c.id === UI.cat)) UI.cat = S.cats[0].id;
      saveNow();
      this.lastAt = Date.now();
      DB.set("sync", this.meta());
      if (!(document.activeElement && document.activeElement.matches && document.activeElement.matches("input,textarea,.ed"))) { renderTodo(); renderMemo(); }
    },
    here() { return location.origin + location.pathname; },
    async login(email, pw) {
      const { data, error } = await this.sb.auth.signInWithPassword({ email, password: pw });
      if (error) throw error;
      this.user = data.user;
      this.email = email;
      updateGear();
      await this.pull();
      DB.set("sync", this.meta());
    },
    async signup(email, pw) {
      const { data, error } = await this.sb.auth.signUp({ email, password: pw, options: { emailRedirectTo: this.here() } });
      if (error) throw error;
      this.email = email;
      if (data.session) { this.user = data.user; updateGear(); await this.pull(); return "in"; }
      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) return "exists";
      return "confirm";
    },
    async resetMail(email) {
      const { error } = await this.sb.auth.resetPasswordForEmail(email, { redirectTo: this.here() });
      if (error) throw error;
    },
    async setPassword(pw) {
      const { data, error } = await this.sb.auth.updateUser({ password: pw });
      if (error) throw error;
      this.user = data.user;
    },
    async logout() {
      // 이 앱에서만 로그아웃 (같은 계정을 쓰는 다른 앱은 그대로)
      try { await this.sb.auth.signOut({ scope: "local" }); } catch (e) {}
      this.user = null;
      DB.set("sync", { email: this.email });
      wipeLocal();
      UI.locked = true;
      updateGear();
    },
  };
  function hasContent(st) {
    if (!st) return false;
    const d = st.data || {};
    const any = Object.keys(d).some((c) => Object.keys(d[c] || {}).length);
    return any || !!(st.memo && st.memo.blocks && st.memo.blocks.length);
  }
  function chooseDialog(title, a, b, onA, onB) {
    layer.innerHTML = '<div class="dim"></div><div class="dialog" role="alertdialog"><div class="dlg-msg"><p>' + esc(title) + '</p></div><div class="dlg-btns col"><button class="go" data-x="a">' + esc(a) + '</button><button class="keep" data-x="b">' + esc(b) + "</button></div></div>";
    $('[data-x="a"]', layer).onclick = () => { layer.innerHTML = ""; onA(); };
    $('[data-x="b"]', layer).onclick = () => { layer.innerHTML = ""; onB(); };
  }
  window.addEventListener("online", () => { if (Sync.pending) Sync.push(); });

  // 계정: 로그인 전엔 시작 화면(이메일로 시작 / 게스트로 시작), 로그인 후엔 계정 정보
  function openAccount(first, lockedStart) {
    const el = openPush('<div class="pnav"><div class="bar"><button class="back" id="acBack" aria-label="뒤로">' + IC.back + '</button><b id="acTitle"></b><span style="width:40px"></span></div></div><div id="acc"></div>');
    let mode = "start";
    let email = Sync.email || "";
    const box = $("#acc", el);
    const back = () => {
      if (mode === "email" && !Sync.user) { mode = "start"; draw(); }
      else if (UI.locked && !Sync.user) return; // 로그인 전 잠긴 상태에선 시작 화면을 닫지 않음
      else { DB.set("onboarded", true); closePush(); }
    };
    pushBack = back;
    $("#acBack", el).onclick = back;
    let btn = null;
    const setBtn = (label, fn, offMsg) => { $$(".bottombtn, .bfade").forEach((x) => x.remove()); btn = label ? bottomBtn(label, fn, offMsg) : null; return btn; };
    const draw = () => {
      $("#acTitle", el).textContent = Sync.user ? "계정" : mode === "email" ? "이메일로 시작" : "";
      $("#acBack", el).style.visibility = UI.locked && !Sync.user && mode === "start" ? "hidden" : "";
      if (Sync.user) {
        const last = Sync.lastAt ? new Date(Sync.lastAt) : null;
        box.innerHTML = '<div class="form"><div class="fsec"><div class="flabel">로그인한 계정</div><div class="finput"><span class="fval">' + esc(Sync.user.email || "") + "</span></div></div>" +
          '<div class="fsec"><div class="flabel">동기화</div><div class="note">' + (last ? "마지막 동기화 " + (last.getMonth() + 1) + "월 " + last.getDate() + "일 " + pad2(last.getHours()) + ":" + pad2(last.getMinutes()) : "아직 동기화 전이에요") + '</div><div class="note">입력할 때마다 자동으로 저장돼요. <button class="link" id="syncNow">지금 동기화</button></div></div></div>';
        $("#syncNow", el).onclick = async () => { await Sync.pull(); await Sync.push(); draw(); toast("동기화했어요"); };
        // 로그인 끝: '확인'을 누르면 닫고 달력으로 (로그아웃은 ⋯ 설정에서)
        setBtn("확인", () => { DB.set("onboarded", true); closePush(); });
        return;
      }
      if (mode === "start") {
        box.innerHTML = '<div class="onb"><img class="onb-ic" src="icons/modu-180.png" alt=""><b>Modu</b><p>이메일로 시작 시 기록이 계정에 저장돼요.<br>앱을 지우거나 폰을 바꿔도 그대로예요.</p></div>' +
          '<div class="onb-btns"><button class="sbtn" id="goEmail">' + SV(20, 20, '<rect x="2.5" y="4.5" width="15" height="11" rx="2.5" ' + ST + ' stroke-width="1.6"/><path d="M3.5 6l6.5 4.8L16.5 6" ' + ST + ' stroke-width="1.6"/>') + '이메일로 시작</button><button class="link" id="goGuest">게스트로 시작</button></div>';
        setBtn(null);
        $("#goEmail", el).onclick = () => { if (!Sync.ready) { toast("지금은 로그인을 쓸 수 없어요"); return; } mode = "email"; draw(); };
        $("#goGuest", el).onclick = () => {
          DB.set("onboarded", true);
          if (UI.locked) { DB.set("sync", {}); Sync.email = ""; UI.locked = false; wipeLocal(); } // 계정 기록은 숨긴 채 빈 상태로 시작
          closePush();
          if (first) toast("이 폰에만 저장돼요. 설정에서 언제든 로그인할 수 있어요");
        };
        return;
      }
      box.innerHTML = '<div class="form"><div class="intro">처음이라면 아래 이메일로 계정이 생성되며,<br>이미 계정이 있다면 로그인돼요.</div>' +
        '<div class="fsec"><div class="flabel">이메일</div><label class="finput"><input id="acEmail" type="email" inputmode="email" autocomplete="email" placeholder="이메일 주소" value="' + esc(email) + '"></label></div>' +
        '<div class="fsec"><div class="flabel">비밀번호</div><label class="finput"><input id="acPw" type="password" autocomplete="current-password" placeholder="6자 이상"></label></div>' +
        '<div class="links"><button class="link" id="acForgot">비밀번호를 잊었어요</button></div></div>';
      const ie = $("#acEmail", el), ip = $("#acPw", el);
      const valid = () => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(ie.value.trim()) && ip.value.length >= 6;
      setBtn("계속", async () => {
        email = ie.value.trim();
        const pw = ip.value;
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        btn.classList.add("off"); btn.textContent = "확인 중…";
        const idle = () => { if (btn) { btn.classList.toggle("off", !valid()); btn.textContent = "계속"; } };
        try { UI.locked = false; await Sync.login(email, pw); DB.set("onboarded", true); closePush(); renderTodo(); renderMemo(); toast("로그인했어요"); return; } // 로그인하면 계정 화면 없이 바로 앱으로
        catch (e) {
          const msg = String((e && e.message) || "");
          if (/confirm/i.test(msg)) { idle(); info("메일함에서 확인 링크를 먼저 눌러 주세요. 누른 뒤 다시 계속을 누르면 돼요."); return; }
          if (/fetch|network/i.test(msg)) { idle(); toast("인터넷 연결을 확인해 주세요"); return; }
        }
        // 로그인이 안 되면: 새 계정인지, 비밀번호가 틀린 건지 확인
        try {
          const r = await Sync.signup(email, pw);
          idle();
          if (r === "in") { DB.set("onboarded", true); closePush(); renderTodo(); renderMemo(); toast("계정을 만들었어요"); }
          else if (r === "exists") toast("비밀번호가 맞지 않아요");
          else info(email + " 로 확인 메일을 보냈어요. 링크를 누른 뒤 다시 계속을 눌러 주세요.");
        } catch (e2) { idle(); toast("비밀번호가 맞지 않아요"); }
      }, () => "이메일과 6자 이상 비밀번호를 적어 주세요");
      btn.classList.toggle("off", !valid());
      ie.oninput = ip.oninput = () => { email = ie.value.trim(); btn.classList.toggle("off", !valid()); };
      $("#acForgot", el).onclick = async () => {
        email = ie.value.trim();
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { toast("이메일을 먼저 적어 주세요"); ie.focus(); return; }
        try { await Sync.resetMail(email); info(email + " 로 메일을 보냈어요. 링크를 누르면 새 비밀번호를 정할 수 있어요. 정한 뒤 이 앱에서 로그인해 주세요."); }
        catch (e) { toast("보내지 못했어요. 잠시 뒤 다시 해 주세요"); }
      };
    };
    draw();
  }

  function openSetPassword() {
    const el = openPush(pnav("새 비밀번호", "spBack") + '<div class="form"><div class="fsec"><div class="flabel">새 비밀번호</div><label class="finput"><input id="spPw" type="password" autocomplete="new-password" placeholder="6자 이상"></label></div></div>');
    $("#spBack", el).onclick = () => closePush();
    const ip = $("#spPw", el);
    const btn = bottomBtn("완료", async () => {
      btn.classList.add("off");
      try { await Sync.setPassword(ip.value); closePush(); toast("비밀번호를 정했어요. 홈 화면 앱에서 로그인해 주세요"); history.replaceState(null, "", location.pathname); }
      catch (e) { btn.classList.remove("off"); toast("저장하지 못했어요. 메일 링크를 다시 받아 주세요"); }
    }, "비밀번호를 6자 이상 적어 주세요");
    btn.classList.add("off");
    ip.oninput = () => btn.classList.toggle("off", ip.value.length < 6);
  }

  // ============ 백업 ============
  async function exportBackup() {
    saveNow();
    const name = "todo-backup-" + todayKey() + ".json";
    const blob = new Blob([JSON.stringify(S)], { type: "application/json" });
    try {
      const file = new File([blob], name, { type: "application/json" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: name }); return; }
    } catch (e) { if (e && e.name === "AbortError") return; }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  function importBackup(file) {
    if (!file) return;
    const r = new FileReader();
    r.onload = () => {
      let data;
      try { data = JSON.parse(r.result); } catch (e) { toast("백업 파일을 읽을 수 없어요"); return; }
      if (!data || !Array.isArray(data.cats) || typeof data.data !== "object") { toast("백업 파일이 아니에요"); return; }
      dialog("지금 기록을 백업으로 바꿀까요?", "바꾸기", () => {
        S = normalize(data);
        UI.cat = S.cats[0].id;
        save(); saveNow();
        renderTodo();
        renderMemo();
        toast("불러왔어요");
      });
    };
    r.readAsText(file);
  }
  function normalize(d) {
    const s = DEFAULT();
    s.cats = d.cats && d.cats.length ? d.cats : s.cats;
    if (!s.cats.some((c) => c.fixed)) s.cats[0].fixed = true;
    s.data = d.data || {};
    s.rate = d.rate || {};
    s.habit = d.habit || {};
    s.memo = d.memo && Array.isArray(d.memo.blocks) ? d.memo : { blocks: [] };
    s.flags = d.flags || {};
    // 예전 기록에 '습관' 분류를 한 번만 추가 (지우면 다시 안 생김)
    if (!s.flags.habitCat) {
      if (!s.cats.some((c) => c.type === "habit")) s.cats.push({ id: uid(), name: "습관", type: "habit" });
      s.flags.habitCat = true;
    }
    // 예전 이름 '할 일' → '할일'
    s.cats.forEach((c) => { if (c.name === "할 일") c.name = "할일"; });
    // 기본 분류 순서를 한 번만 정리: 할일 → 습관 → 식단 → 몸무게 → 그 밖에 만든 분류
    if (!s.flags.order1) {
      const rank = (c) => (c.fixed ? 0 : c.type === "habit" && c.name === "습관" ? 1 : c.type === "record" && c.name === "식단" ? 2 : c.type === "number" && c.name === "몸무게" ? 3 : 9);
      s.cats = s.cats.map((c, i) => ({ c, i })).sort((a, b) => rank(a.c) - rank(b.c) || a.i - b.i).map((x) => x.c);
      s.flags.order1 = true;
    }
    // 기본 분류 '약속'을 한 번만 추가 (할일 바로 다음, 지우면 다시 안 생김)
    if (!s.flags.evCat) {
      if (!s.cats.some((c) => c.type === "event")) { const i = s.cats.findIndex((c) => c.fixed); s.cats.splice(i + 1, 0, { id: uid(), name: "약속", type: "event" }); }
      s.flags.evCat = true;
    }
    // '약속' → '일정', 기본 순서 일정 → 할일 → 습관 → 식단 → 몸무게 (한 번만)
    if (!s.flags.order2) {
      const rank = (c) => (c.type === "event" ? 0 : c.fixed ? 1 : c.type === "habit" ? 2 : c.type === "record" ? 3 : c.type === "number" ? 4 : 9);
      s.cats = s.cats.map((c, i) => ({ c, i })).sort((a, b) => rank(a.c) - rank(b.c) || a.i - b.i).map((x) => x.c);
      s.flags.order2 = true;
    }
    // 분류 이름 '일정' → '약속' (한 번만)
    if (!s.flags.name2) {
      s.cats.forEach((c) => { if (c.type === "event" && c.name === "일정") c.name = "약속"; });
      s.flags.name2 = true;
    }
    // 기본 순서 할일 → 약속 → 습관 → 식단 → 몸무게 (한 번만)
    if (!s.flags.order3) {
      const rank = (c) => (c.fixed ? 0 : c.type === "event" ? 1 : c.type === "habit" ? 2 : c.type === "record" ? 3 : c.type === "number" ? 4 : 9);
      s.cats = s.cats.map((c, i) => ({ c, i })).sort((a, b) => rank(a.c) - rank(b.c) || a.i - b.i).map((x) => x.c);
      s.flags.order3 = true;
    }
    s.updatedAt = d.updatedAt || 0;
    // 약속 분류 → 할일 분류의 '일정'으로 합치기 (한 번만, 합치기 전 상태는 백업)
    if (!s.flags.merge1) {
      const evCats = s.cats.filter((c) => c.type === "event");
      const todo = s.cats.find((c) => c.fixed) || s.cats.find((c) => c.type === "check");
      if (evCats.length && todo) {
        try { DB.set("backup-merge1", JSON.parse(JSON.stringify(s))); } catch (e) {}
        const tb = (s.data[todo.id] = s.data[todo.id] || {});
        evCats.forEach((ec) => {
          const eb = s.data[ec.id] || {};
          Object.keys(eb).forEach((k) => {
            if (!Array.isArray(eb[k]) || !eb[k].length) return;
            const moved = eb[k].map((it) => { const n = Object.assign({}, it, { ev: 1 }); delete n.d; return n; });
            tb[k] = moved.concat(Array.isArray(tb[k]) ? tb[k] : []); // 그날 맨 위에
          });
          delete s.data[ec.id]; if (s.rate) delete s.rate[ec.id];
        });
        s.cats = s.cats.filter((c) => c.type !== "event");
        s.updatedAt = Date.now();
      }
      s.flags.merge1 = true;
    }
    // 합친 분류 이름 '할일' → '일정' (아이콘은 할일 체크 아이콘 그대로)
    { const t = s.cats.find((c) => c.fixed); if (t) delete t.icon; }
    if (!s.flags.name3) {
      const t = s.cats.find((c) => c.fixed);
      if (t) { if (t.name === "할일") t.name = "일정"; }
      s.flags.name3 = true;
    }
    return compact(s);
  }

  // ============ MEMO ============
  const SAFE = (html) => {
    const div = document.createElement("div");
    div.innerHTML = html;
    const walk = (n) => {
      Array.from(n.childNodes).forEach((ch) => {
        if (ch.nodeType === 3) return;
        if (ch.nodeType !== 1) { ch.remove(); return; }
        const tag = ch.tagName;
        walk(ch);
        if (tag === "B" || tag === "STRONG" || tag === "BR") { Array.from(ch.attributes).forEach((a) => ch.removeAttribute(a.name)); return; }
        if (tag === "SPAN" && /font-weight:\s*(bold|[6-9]00)/.test(ch.getAttribute("style") || "")) { const b = document.createElement("b"); while (ch.firstChild) b.appendChild(ch.firstChild); ch.replaceWith(b); return; }
        while (ch.firstChild) n.insertBefore(ch.firstChild, ch);
        ch.remove();
      });
    };
    walk(div);
    return div.innerHTML;
  };

  // 메모는 하나의 편집 영역(아이폰 메모처럼): 여러 줄을 한 번에 드래그해 고를 수 있음
  // 각 줄 = <div class="blk 종류">, 종류: t 글 / b 구분점 / c 체크 / d 구분선
  // 체크박스·구분점은 그림(가상 요소)이라 글 선택에 끼어들지 않음
  const MDOC = () => $("#doc");
  const D_INNER = '\u200B<span class="hr" contenteditable="false"></span>\u200B';
  const dOk = (n) => n.childNodes.length === 3 && n.firstChild.nodeType === 3 && n.lastChild.nodeType === 3 && n.childNodes[1].className === "hr" && n.firstChild.data === "\u200B" && n.lastChild.data === "\u200B";
  // 커서가 구분선 왼쪽인지
  function dLeft(d, r) {
    const sp = d.querySelector(".hr");
    if (!sp) return false;
    const pre = document.createRange(); pre.setStartBefore(sp);
    return r.compareBoundaryPoints(Range.START_TO_START, pre) <= 0;
  }
  function caretD(d, right) {
    const doc = MDOC();
    if (document.activeElement !== doc) doc.focus({ preventScroll: true });
    if (!dOk(d)) d.innerHTML = D_INNER;
    const r = document.createRange();
    if (right) r.setStart(d.lastChild, 1); else r.setStart(d.firstChild, 0);
    r.collapse(true);
    const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  function blkHTML(b) {
    if (b.type === "d") return '<div class="blk d" data-id="' + b.id + '">' + D_INNER + "</div>";
    return '<div class="blk ' + b.type + (b.type === "c" && b.done ? " done" : "") + '" data-id="' + b.id + '">' + (SAFE(b.html || "") || "<br>") + "</div>";
  }
  function renderMemo() {
    pMemo.innerHTML = '<div class="tools" id="tools">' +
      ["bold", "check", "bullet", "divider"].map((k) => '<button data-tool="' + k + '" aria-label="' + { bold: "굵게", check: "체크리스트", bullet: "구분점", divider: "구분선" }[k] + '">' + TOOLS[k] + "</button>").join("") +
      '</div><div class="ed mdoc" id="doc" contenteditable="true" autocapitalize="off" spellcheck="false"></div>';
    drawDoc();
    keepFocusTap($("#tools"), (e) => { const b = e.target.closest("[data-tool]"); if (b) tool(b.dataset.tool); });
  }
  function drawDoc() {
    const doc = MDOC();
    if (!doc) return;
    const bl = S.memo.blocks;
    const st = pMemo.scrollTop;
    doc.innerHTML = (bl.length ? bl : [{ id: uid(), type: "t", html: "" }]).map(blkHTML).join("");
    markEmpty();
    if (pMemo.scrollTop !== st) pMemo.scrollTop = st;
  }
  const blkType = (el) => (el.classList.contains("c") ? "c" : el.classList.contains("b") ? "b" : el.classList.contains("d") ? "d" : "t");
  function markEmpty() {
    const doc = MDOC();
    if (!doc) return;
    const kids = doc.children;
    doc.classList.toggle("noText", kids.length === 1 && blkType(kids[0]) === "t" && !kids[0].textContent);
  }
  // 브라우저가 지우기·붙이기로 구조를 흐트러뜨려도 줄 단위로 다시 정리
  function normalizeDoc() {
    const doc = MDOC();
    if (!doc) return;
    const seen = {};
    let loose = null;
    Array.from(doc.childNodes).forEach((n) => {
      const isBlk = n.nodeType === 1 && n.tagName === "DIV";
      if (!isBlk) {
        if (n.nodeType === 3 && !n.textContent) { n.remove(); return; }
        if (!loose) { loose = document.createElement("div"); loose.className = "blk t"; doc.insertBefore(loose, n); }
        loose.appendChild(n);
        return;
      }
      loose = null;
      if (!n.classList.contains("blk")) n.className = "blk t";
      // 줄 안에 또 줄이 들어간 경우 풀어냄
      $$(":scope > div", n).forEach((inner) => { if (!inner.classList.contains("d")) { while (inner.firstChild) n.insertBefore(inner.firstChild, inner); inner.remove(); } });
      if (!n.dataset.id || seen[n.dataset.id]) n.dataset.id = uid();
      seen[n.dataset.id] = 1;
      if (blkType(n) === "d") {
        n.removeAttribute("contenteditable");
        if (!dOk(n)) {
          // 선 왼쪽에 들어간 글은 위 줄로, 오른쪽 글은 아래 줄로
          const sp = n.querySelector(".hr");
          const before = document.createRange(), after = document.createRange();
          before.selectNodeContents(n); after.selectNodeContents(n);
          if (sp) { before.setEndBefore(sp); after.setStartAfter(sp); }
          const bt = before.toString().replace(/\u200B/g, ""), at = sp ? after.toString().replace(/\u200B/g, "") : "";
          if (bt) { const t = document.createElement("div"); t.className = "blk t"; t.dataset.id = uid(); t.textContent = bt; n.before(t); }
          if (at) { const t = document.createElement("div"); t.className = "blk t"; t.dataset.id = uid(); t.textContent = at; n.after(t); }
          n.innerHTML = D_INNER;
        }
      }
      else if (!n.firstChild) n.appendChild(document.createElement("br"));
    });
    if (!doc.children.length) doc.innerHTML = '<div class="blk t" data-id="' + uid() + '"><br></div>';
    markEmpty();
  }
  function syncFromDOM() {
    const doc = MDOC();
    if (!doc) return;
    normalizeDoc();
    S.memo.blocks = Array.from(doc.children).map((el) => {
      const type = blkType(el);
      const html = type === "d" ? "" : SAFE(el.innerHTML).replace(/<br>$/, "");
      return { id: el.dataset.id, type, html, done: type === "c" ? el.classList.contains("done") : undefined };
    }).filter((b, i, all) => !(all.length === 1 && b.type === "t" && !b.html));
    save();
  }
  let memoT = 0;
  pMemo.addEventListener("input", () => { markEmpty(); clearTimeout(memoT); memoT = setTimeout(syncFromDOM, 300); });

  const blkOf = (node) => { const el = node && (node.nodeType === 1 ? node : node.parentElement); return el && el.closest ? el.closest("#doc > .blk") : null; };
  // 고른 범위에 걸친 줄들
  function selBlocks() {
    const s = window.getSelection();
    if (!s || !s.rangeCount) return [];
    const r = s.getRangeAt(0);
    const doc = MDOC();
    if (!doc || !doc.contains(r.commonAncestorContainer)) return [];
    const a = blkOf(r.startContainer) || (r.startContainer === doc ? doc.children[r.startOffset] || doc.lastElementChild : null);
    const b = blkOf(r.endContainer) || (r.endContainer === doc ? doc.children[Math.max(0, r.endOffset - 1)] : null);
    if (!a) return [];
    const out = [];
    for (let el = a; el; el = el.nextElementSibling) { out.push(el); if (el === b || !b) break; }
    return out;
  }
  function caretTo(el, atEnd) {
    if (el && el.classList && el.classList.contains("d")) return caretD(el, atEnd);
    const doc = MDOC();
    if (document.activeElement !== doc) doc.focus({ preventScroll: true });
    const r = document.createRange();
    r.selectNodeContents(el);
    r.collapse(!atEnd);
    if (atEnd && el.lastChild && el.lastChild.nodeName === "BR") { r.setStartBefore(el.lastChild); r.collapse(true); }
    const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  function newBlk(type, after) {
    const el = document.createElement("div");
    el.className = "blk " + type; el.dataset.id = uid();
    el.innerHTML = type === "d" ? D_INNER : "<br>";
    if (after) after.after(el); else MDOC().appendChild(el);
    return el;
  }
  // 커서 자리에서 줄 나누기 (엔터)
  function splitAtCaret() {
    const s = window.getSelection();
    if (!s.rangeCount) return null;
    if (!s.isCollapsed) { document.execCommand("delete"); normalizeDoc(); }
    const r = s.getRangeAt(0);
    const blk = blkOf(r.startContainer);
    if (!blk) return null;
    if (blkType(blk) === "d") {
      if (dLeft(blk, r)) { const nb = newBlk("t"); blk.before(nb); caretD(blk, false); return nb; } // 선 왼쪽: 위에 빈 줄, 커서는 그대로
      const nb = newBlk("t", blk); caretTo(nb, false); return nb; // 선 오른쪽: 아래 새 줄
    }
    const type = blkType(blk);
    // 빈 체크·구분점 줄에서 엔터 → 글 줄로
    if ((type === "c" || type === "b") && !blk.textContent) { blk.className = "blk t"; return blk; }
    const tail = document.createRange();
    tail.setStart(r.startContainer, r.startOffset);
    tail.setEnd(blk, blk.childNodes.length);
    const frag = tail.extractContents();
    const nb = newBlk(type, blk);
    if (frag.textContent || frag.querySelector && frag.querySelector("b,strong")) { nb.innerHTML = ""; nb.appendChild(frag); $$("br", nb).forEach((x, i, all) => { if (i === all.length - 1 && nb.lastChild === x && nb.textContent) x.remove(); }); }
    if (!blk.firstChild || (!blk.textContent && !blk.querySelector("br"))) blk.innerHTML = "<br>";
    if (!nb.textContent && !nb.querySelector("br")) nb.innerHTML = "<br>";
    caretTo(nb, false);
    return nb;
  }
  function atBlockStart(blk, r) {
    const pre = document.createRange();
    pre.selectNodeContents(blk);
    pre.setEnd(r.startContainer, r.startOffset);
    return pre.toString().length === 0;
  }
  function backspace() {
    const s = window.getSelection();
    if (!s.rangeCount || !s.isCollapsed) return false;
    const r = s.getRangeAt(0);
    const blk = blkOf(r.startContainer);
    if (blk && blkType(blk) === "d" && dLeft(blk, r)) {
      // 선 왼쪽에서 지우기 → 일반 글처럼 윗줄을 지움 (빈 줄이면 그 줄을, 글이 있으면 끝 글자를)
      const prev = blk.previousElementSibling;
      if (!prev) return true;
      if (blkType(prev) === "d") { caretD(prev, true); return true; }
      if (!prev.textContent) { prev.remove(); caretD(blk, false); return true; }
      caretTo(prev, true);
      document.execCommand("delete");
      return true;
    }
    if (blk && blkType(blk) === "d") {
      // 선 오른쪽에서 지우기 → 구분선만 지움
      const prev = blk.previousElementSibling, next = blk.nextElementSibling;
      blk.remove();
      if (prev && blkType(prev) !== "d") caretTo(prev, true);
      else if (prev) caretTo(prev, true);
      else if (next) caretTo(next, false);
      else caretTo(newBlk("t"), false);
      return true;
    }
    if (!blk || !atBlockStart(blk, r)) return false;
    const type = blkType(blk);
    if (type === "c" || type === "b") { blk.className = "blk t"; caretTo(blk, false); return true; } // 체크·구분점 먼저 해제
    const prev = blk.previousElementSibling;
    if (!prev) { if (!blk.firstChild) blk.innerHTML = "<br>"; caretTo(blk, false); return true; }
    if (blkType(prev) === "d") {
      // 구분선 바로 아래 빈 줄이면 그 줄을 지우고, 글이 있는 줄이면 커서만 구분선 오른쪽 끝으로 (구분선은 아직 안 지움)
      if (!blk.textContent) blk.remove();
      caretTo(prev, true);
      return true;
    }
    // 앞 줄과 합침
    const mark = prev.lastChild && prev.lastChild.nodeName === "BR" ? prev.lastChild : null;
    if (mark) mark.remove();
    const pos = document.createRange(); pos.selectNodeContents(prev); pos.collapse(false);
    const keep = document.createTextNode(""); prev.appendChild(keep);
    if (blk.textContent) while (blk.firstChild) prev.appendChild(blk.firstChild);
    blk.remove();
    if (!prev.firstChild || !prev.textContent && !prev.querySelector("br")) prev.appendChild(document.createElement("br"));
    const rr = document.createRange(); rr.setStart(keep, 0); rr.collapse(true); s.removeAllRanges(); s.addRange(rr);
    return true;
  }
  // 커서가 구분선 줄에 있을 때 글자를 치면, 먼저 바로 아래 새 줄로 커서를 옮김
  function leaveDivider() {
    const s = window.getSelection();
    if (!s.rangeCount || !s.isCollapsed) return false;
    const blk = blkOf(s.anchorNode);
    if (!blk || blkType(blk) !== "d") return false;
    if (dLeft(blk, s.getRangeAt(0))) { const pv = blk.previousElementSibling; let t = pv && blkType(pv) === "t" && !pv.textContent ? pv : null; if (!t) { t = newBlk("t"); blk.before(t); } caretTo(t, true); return true; }
    const nx = blk.nextElementSibling;
    caretTo(nx && blkType(nx) === "t" && !nx.textContent ? nx : newBlk("t", blk), false);
    return true;
  }
  pMemo.addEventListener("compositionstart", leaveDivider);
  pMemo.addEventListener("keydown", (e) => {
    if (e.key && e.key.length === 1 && !e.metaKey && !e.ctrlKey) leaveDivider();
  }, true);
  pMemo.addEventListener("beforeinput", (e) => {
    if (!e.target.closest || !e.target.closest("#doc")) return;
    if ((e.inputType === "insertText" || e.inputType === "insertReplacementText") && leaveDivider()) {
      e.preventDefault();
      if (e.data) document.execCommand("insertText", false, e.data);
      syncFromDOM();
      return;
    }
    if (e.inputType === "insertParagraph" || e.inputType === "insertLineBreak") {
      e.preventDefault(); splitAtCaret(); syncFromDOM(); updateTools();
    } else if (e.inputType === "deleteContentBackward") {
      if (backspace()) { e.preventDefault(); syncFromDOM(); updateTools(); }
    }
  });
  pMemo.addEventListener("keydown", (e) => {
    if (e.isComposing || !e.target.closest || !e.target.closest("#doc")) return;
    // beforeinput이 없는 브라우저용
    if (e.key === "Backspace") {
      const doc = MDOC();
      if (doc && doc.children.length === 1 && !doc.textContent) { e.preventDefault(); caretTo(doc.firstElementChild, false); return; }
      if (!("onbeforeinput" in document) && backspace()) { e.preventDefault(); syncFromDOM(); }
    }
  });
  // 지우기·드래그 후 구조 정리
  pMemo.addEventListener("input", () => {
    const doc = MDOC();
    if (!doc) return;
    if (!doc.children.length || Array.from(doc.childNodes).some((n) => n.nodeType !== 1 || n.tagName !== "DIV" || n.querySelector(":scope > div:not(.d)"))) {
      normalizeDoc();
      const s = window.getSelection();
      if (s.rangeCount && !blkOf(s.anchorNode)) caretTo(doc.lastElementChild && blkType(doc.lastElementChild) !== "d" ? doc.lastElementChild : newBlk("t", doc.lastElementChild), true);
    }
  });
  pMemo.addEventListener("paste", (e) => {
    if (!e.target.closest || !e.target.closest("#doc")) return;
    e.preventDefault();
    const text = ((e.clipboardData || window.clipboardData).getData("text/plain") || "").replace(/\r/g, "");
    const lines = text.split("\n");
    lines.forEach((ln, i) => { if (i) splitAtCaret(); if (ln) document.execCommand("insertText", false, ln); });
    syncFromDOM();
  });

  function tool(k) {
    const doc = MDOC();
    if (!doc) return;
    let bs = selBlocks();
    if (!bs.length) { caretTo(doc.lastElementChild && blkType(doc.lastElementChild) !== "d" ? doc.lastElementChild : newBlk("t"), true); bs = selBlocks(); }
    if (k === "bold") { document.execCommand("bold"); updateTools(); syncFromDOM(); return; }
    if (k === "divider") {
      const cur = bs[bs.length - 1];
      const sel = window.getSelection();
      const r0 = sel.rangeCount ? sel.getRangeAt(0).cloneRange() : null;
      // 커서가 줄 맨 앞(또는 빈 줄)이면 그 줄 위에, 아니면 그 줄 아래에 선만 넣음. 커서는 그대로
      const atStart = blkType(cur) !== "d" && (!cur.textContent || (r0 && r0.collapsed && blkOf(r0.startContainer) === cur && atBlockStart(cur, r0)));
      // 커서는 새 구분선 오른쪽 끝으로 (거기서 지우면 바로 구분선이 지워짐)
      let d;
      if (blkType(cur) !== "d" && !cur.textContent) { cur.className = "blk d"; cur.innerHTML = "<br>"; d = cur; } // 빈 줄은 그 자리가 구분선이 됨
      else if (atStart) { d = newBlk("d"); cur.before(d); }
      else d = newBlk("d", cur);
      caretTo(d, true);
      syncFromDOM(); updateTools();
      return;
    }
    const target = k === "check" ? "c" : "b";
    const lines = bs.filter((el) => blkType(el) !== "d");
    if (!lines.length) return;
    const allOn = lines.every((el) => blkType(el) === target);
    // 고른 줄 모두 켜기, 이미 모두 켜져 있으면 일반 글로 (굵게와 같은 방식)
    lines.forEach((el) => { el.className = "blk " + (allOn ? "t" : target); });
    syncFromDOM(); updateTools(); haptic();
  }
  function updateTools() {
    const tl = $("#tools");
    if (!tl) return;
    const bs = selBlocks().filter((el) => blkType(el) !== "d");
    let bold = false;
    try { bold = !!bs.length && document.queryCommandState("bold"); } catch (e) {}
    $('[data-tool="bold"]', tl).classList.toggle("on", bold);
    $('[data-tool="check"]', tl).classList.toggle("on", !!bs.length && bs.every((el) => blkType(el) === "c"));
    $('[data-tool="bullet"]', tl).classList.toggle("on", !!bs.length && bs.every((el) => blkType(el) === "b"));
  }
  document.addEventListener("selectionchange", () => {
    if (UI.tab !== 1) return;
    const doc = MDOC(), s = window.getSelection();
    if (doc && s && s.rangeCount && s.isCollapsed && s.anchorNode === doc) {
      if (!doc.children.length) normalizeDoc();
      const kid = doc.children[Math.min(s.anchorOffset, doc.children.length - 1)] || doc.lastElementChild;
      if (kid && blkType(kid) !== "d") caretTo(kid, s.anchorOffset >= doc.children.length);
      else if (kid) { const n = kid.nextElementSibling || newBlk("t", kid); caretTo(n, false); }
    }
    updateTools();
  });

  // 체크박스 자리(줄 왼쪽)를 누르면 체크
  const inCheckZone = (e, x) => { const blk = e.target.closest && e.target.closest("#doc > .blk.c"); if (!blk) return null; const r = blk.getBoundingClientRect(); return x < r.left + 49 ? blk : null; };
  function toggleCheck(blk) { blk.classList.toggle("done"); haptic(); syncFromDOM(); }
  // 키보드가 닫혀 있을 때 탭: 커서 넣을 자리를 먼저 키보드 위로 올려 두고 커서 → 화면 전체가 밀려 올라가지 않음 (아이폰 메모처럼)
  let mtap = null;
  pMemo.addEventListener("touchstart", (e) => {
    const t = e.touches[0];
    mtap = e.touches.length === 1 && e.target.closest && e.target.closest("#doc") ? { x: t.clientX, y: t.clientY, t: performance.now() } : null;
    const cz = inCheckZone(e, t.clientX);
    if (cz) { e.preventDefault(); mtap = null; toggleCheck(cz); }
  }, { passive: false });
  pMemo.addEventListener("touchmove", (e) => { if (mtap) { const t = e.touches[0]; if (Math.abs(t.clientX - mtap.x) > 10 || Math.abs(t.clientY - mtap.y) > 10) mtap = null; } }, { passive: true });
  pMemo.addEventListener("touchend", (e) => {
    const m = mtap; mtap = null;
    const doc = MDOC();
    if (!m || !doc || (document.activeElement === doc && kbOpen()) || performance.now() - m.t > 400) return;
    // 커서 넣을 줄: 구분선을 누르면 바로 아래 줄, 글 밖(빈 곳)을 누르면 가장 가까운 줄
    let pt = document.caretRangeFromPoint ? document.caretRangeFromPoint(m.x, m.y) : null;
    let target = null;
    const dEl = e.target.closest && e.target.closest(".blk.d");
    if (dEl || !pt || !blkOf(pt.startContainer) || blkType(blkOf(pt.startContainer)) === "d") {
      const pd = pt && blkOf(pt.startContainer);
      pt = null;
      if (dEl || (pd && blkType(pd) === "d")) target = dEl || pd;
      else { const kids = Array.from(doc.children); target = kids.find((x) => x.getBoundingClientRect().bottom > m.y) || kids[kids.length - 1] || newBlk("t"); }
    }
    e.preventDefault();
    const lineEl = target || (pt && blkOf(pt.startContainer));
    const lineBottom = lineEl && lineEl.isConnected ? lineEl.getBoundingClientRect().bottom : m.y + 20;
    const kbH = Math.min(Math.max(kbGuess, 250), window.innerHeight * 0.5);
    const need = lineBottom + 24 - (window.innerHeight - kbH);
    if (need > 0 && !kbOpen()) {
      const before = pMemo.scrollTop;
      pMemo.scrollTop += need;
      const d = pMemo.scrollTop - before;
      doc.focus({ preventScroll: true });
      if (d) { pMemo.style.transition = "none"; pMemo.style.transform = "translateY(" + d + "px)"; pMemo.getBoundingClientRect(); pMemo.style.transition = "transform .24s cubic-bezier(.2,.8,.2,1)"; pMemo.style.transform = ""; clearTimeout(pMemo._gl); pMemo._gl = setTimeout(() => { pMemo.style.transition = ""; }, 260); }
    } else doc.focus({ preventScroll: true });
    const s = window.getSelection();
    if (pt && doc.contains(pt.startContainer)) { s.removeAllRanges(); s.addRange(pt); }
    else if (target && blkType(target) === "d") { const rr = target.getBoundingClientRect(); caretD(target, m.x > rr.left + rr.width / 2); }
    else caretTo(target || doc.lastElementChild, true);
  }, { passive: false });
  // 키보드가 열린 상태에서 구분선을 눌러도 누른 쪽에 커서
  pMemo.addEventListener("click", (e) => {
    const d = e.target.closest && e.target.closest("#doc > .blk.d");
    if (!d) return;
    const rr = d.getBoundingClientRect();
    caretD(d, e.clientX > rr.left + rr.width / 2);
  });
  pMemo.addEventListener("mousedown", (e) => { const cz = inCheckZone(e, e.clientX); if (cz) { e.preventDefault(); toggleCheck(cz); } });
  // 편집 영역 밖 빈 곳을 누르면 마지막 줄 끝으로
  pMemo.addEventListener("click", (e) => {
    if (performance.now() < suppressClickUntil) return;
    if (e.target.closest("#doc") || e.target.closest("#tools")) return;
    const doc = MDOC();
    if (doc && e.clientY > doc.getBoundingClientRect().top) caretTo(doc.lastElementChild && blkType(doc.lastElementChild) !== "d" ? doc.lastElementChild : newBlk("t", doc.lastElementChild), true);
  });


  // ============ 오늘 자동 선택 · 날짜 바뀜 ============
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { saveNow(); if (Sync.pending) Sync.push(); return; }
    if (Sync.user) Sync.pull();
    else if (Sync.sb) Sync.sb.auth.getSession().then(({ data }) => { if (data && data.session) { Sync.user = data.session.user; updateGear(); Sync.pull(); } });
    // 다른 앱 보고 돌아왔을 땐 보던 달·날짜 그대로 (오늘 표시만 새로). 앱을 새로 열 때만 오늘로
    if (UI.lastDay !== todayKey()) { UI.lastDay = todayKey(); renderCal(); }
  });
  window.addEventListener("pageshow", (e) => { if (e.persisted) { goToday(); renderTodo(); } });

  // ---- 키보드: 보이는 영역에 화면을 맞춤 (스크롤을 억지로 되돌리지 않아 흔들리지 않음) ----
  let lastVVH = 0;
  function fitViewport() {
    const v = window.visualViewport;
    if (!v) return;
    if (v.offsetTop > 0 && (window.scrollY || document.documentElement.scrollTop)) { window.scrollTo(0, 0); clearTimeout(fitViewport._t); fitViewport._t = setTimeout(keepCaretVisible, 40); }
    const h = Math.round(v.height), top = Math.max(0, Math.round(v.offsetTop));
    if (fitViewport._k === h + ":" + top) return;
    fitViewport._k = h + ":" + top;
    const root = document.documentElement.style;
    root.setProperty("--vvh", h + "px");
    root.setProperty("--vvtop", top + "px");
    root.setProperty("--kb", Math.max(0, Math.round(window.innerHeight - h - top)) + "px");
    const kb = Math.max(0, Math.round(window.innerHeight - h - top));
    document.documentElement.classList.toggle("kbon", kb > 80); // 키보드가 열려 있으면 아래 버튼을 키보드 바로 위로
    if (kb > 150) { if (Math.abs(kb - kbGuess) > 4) { kbGuess = kb; try { localStorage.setItem("kbh", kb); } catch (e) {} } $$(".sheet[data-guess]").forEach((x) => { delete x.dataset.guess; x.style.bottom = ""; x.style.maxHeight = ""; }); }
    if (lastVVH && h < lastVVH - 80) setTimeout(keepCaretVisible, 60);
    lastVVH = h;
  }
  function keepCaretVisible() {
    const a = document.activeElement;
    if (!a || !a.closest) return;
    const isEd = a.classList && a.classList.contains("ed");
    if (!isEd && a.tagName !== "INPUT" && a.tagName !== "TEXTAREA") return;
    const page = a.closest(".page, .push");
    if (!page) return;
    let rect = null;
    if (isEd) {
      const s = window.getSelection();
      if (s && s.rangeCount) { const rs = s.getRangeAt(0).getClientRects(); if (rs.length) rect = rs[rs.length - 1]; }
    }
    if (!rect || (!rect.top && !rect.bottom)) {
      // 빈 줄(구분선 아래 새 줄 등)은 커서 위치가 안 잡히므로 그 줄 자체를 기준으로 (메모 전체를 기준으로 하면 화면이 한참 밀려 올라감)
      const s = window.getSelection();
      const n = s && s.rangeCount ? s.getRangeAt(0).startContainer : null;
      const el = n && (n.nodeType === 1 ? (n.childNodes[s.getRangeAt(0).startOffset] && n.childNodes[s.getRangeAt(0).startOffset].nodeType === 1 ? n.childNodes[s.getRangeAt(0).startOffset] : n) : n.parentElement);
      const line = el && el.closest ? el.closest("#doc > .blk, .blk, .rowwrap") : null;
      if (!line && isEd) return;
      rect = (line || a.closest(".rowwrap") || a).getBoundingClientRect();
    }
    const pr = page.getBoundingClientRect();
    const vv = window.visualViewport;
    const bottomGap = rect.bottom - ((vv ? vv.offsetTop + vv.height : pr.bottom) - 24); // 높이가 바뀌는 중이어도 최종 화면 기준
    if (bottomGap > 0) glideTo(page, page.scrollTop + bottomGap);
  }
  // 키보드가 열리고 닫히는 동안엔 매 프레임 화면 위치를 맞춰, 탭이 늦게 따라붙지 않게
  let vvLoopUntil = 0;
  function vvLoop() { fitViewport(); if (performance.now() < vvLoopUntil) requestAnimationFrame(vvLoop); }
  const kickVV = () => { const go = performance.now() >= vvLoopUntil; vvLoopUntil = performance.now() + 900; if (go) requestAnimationFrame(vvLoop); };
  document.addEventListener("focusin", kickVV);
  document.addEventListener("focusout", kickVV);
  if (window.visualViewport) {
    visualViewport.addEventListener("resize", fitViewport);
    visualViewport.addEventListener("scroll", fitViewport);
    fitViewport();
  }


  function scheduleMidnight() {
    const n = new Date();
    const next = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, 0, 0, 5);
    setTimeout(() => {
      const wasToday = UI.sel === UI.lastDay;
      UI.lastDay = todayKey();
      if (wasToday && !document.activeElement.matches("input,textarea,.ed")) { goToday(); renderTodo(); }
      else renderCal();
      scheduleMidnight();
    }, next - n);
  }
  window.addEventListener("pagehide", saveNow);

  // ============ 시작 ============
  function unlock(saved) {
    if (!UI.locked) return;
    UI.locked = false;
    if (saved && Array.isArray(saved.cats) && !hasContent(S)) { S = normalize(saved); saveNow(); }
    UI.cat = S.cats[0].id;
    renderTodo();
    renderMemo();
  }
  // 화면에서만 숨김 (저장된 기록은 그대로, 다시 로그인하면 보임)
  function wipeView() {
    S = DEFAULT();
    UI.cat = S.cats[0].id;
    renderTodo();
    renderMemo();
  }
  // 로그아웃하면 이 폰에 남은 기록도 지움 (계정에 그대로 있고, 다시 로그인하면 돌아옴)
  function wipeLocal() {
    S = DEFAULT();
    saveNow();
    UI.cat = S.cats[0].id;
    renderTodo();
    renderMemo();
  }

  // 이 폰에 저장된 로그인 정보가 있는지 바로 확인 (라이브러리를 기다리지 않아 첫 화면이 빠름)
  function storedSession(uidWant) {
    try {
      const v = JSON.parse(localStorage.getItem("todo-auth") || "null");
      const ss = v && (v.currentSession || v);
      return !!(ss && ss.refresh_token && ss.user && (!uidWant || ss.user.id === uidWant));
    } catch (e) { return false; }
  }

  (async function init() {
    const syncP = Sync.load(); // 로그인 라이브러리는 저장소 여는 동안 같이 불러옴
    await DB.open();
    const saved = await DB.get("state");
    const meta = (await DB.get("sync")) || {};
    // 계정으로 쓰던 기록이면 로그인이 확인될 때까지 화면에 보여주지 않음 (저장된 로그인이 있으면 바로 보여줌)
    const assumed = !!meta.user && storedSession(meta.user);
    const locked = !!(meta.user || meta.email) && Sync.ready && !assumed;
    UI.locked = locked;
    if (saved && Array.isArray(saved.cats)) { if (!locked) { S = normalize(saved); saveNow(); } }
    else saveNow();
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    goToday();
    UI.lastDay = todayKey();
    UI.cat = S.cats[0].id;
    renderTodo();
    renderMemo();
    setTab(0, true);
    scheduleMidnight();
    Sync.lastAt = meta.lastAt || 0;
    Sync.email = meta.email || "";
    const onboarded = await DB.get("onboarded");
    syncP.then((ok) => {
      updateGear();
      if (assumed && ok && !Sync.user) { UI.locked = true; wipeView(); openAccount(true, true); return; } // 로그인이 실제론 만료됨
      if (ok && Sync.user) {
        // 로그인 확인됨: 이 폰 기록을 보여주고 계정과 맞춤
        if (locked) unlock(saved);
        Sync.pull();
      } else if (locked) openAccount(true, true); // 로그인 전엔 시작 화면만
      else if (ok && !onboarded && !meta.email && !pushEl) openAccount(true); // 처음 열었을 때 한 번
    });
    if ("serviceWorker" in navigator && location.protocol === "https:") {
      const hadCtrl = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.register("sw.js").catch(() => {});
      // 새 버전을 받으면 한 번 새로 고침 (입력 중이면 앱을 내렸다가 다시 열 때)
      let reloaded = false;
      const reloadSoon = () => {
        if (reloaded) return;
        const busy = document.activeElement && document.activeElement.matches && document.activeElement.matches("input,textarea,.ed");
        if (busy && !document.hidden) { document.addEventListener("visibilitychange", reloadSoon, { once: true }); return; }
        reloaded = true; saveNow(); location.reload();
      };
      if (hadCtrl) navigator.serviceWorker.addEventListener("controllerchange", reloadSoon);
    }
  })();

  // 테스트·검수용
  window.__app = { S: () => S, UI, Sync, openAccount, openSettings, renderTodo, renderMemo, setTab, openCatSheet, openItemMenu, openReorder, openHabitSetup, load(s) { S = normalize(s); renderTodo(); renderMemo(); } };
})();
