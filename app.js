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
    chevR: SV(8, 14, '<path d="M1.5 1.5L6.5 7l-5 5.5" ' + ST + ' stroke-width="1.8"/>'),
    checkOn: '<svg width="36" height="44" viewBox="0 0 36 44" fill="none" aria-hidden="true"><rect x="6" y="6" width="24" height="32" rx="8" fill="currentColor"/><path d="M23.33 18L16 25.33L12.67 22" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--bg)"/></svg>',
    check20: SV(20, 20, '<path d="M15.5 6.5L8.5 13.5L5 10" ' + ST + ' stroke-width="2"/>'),
    grip: SV(20, 20, '<path d="M4 7.5h12M4 12.5h12" ' + ST + ' stroke-width="1.8"/>'),
    minus: '<span class="minus">' + SV(12, 12, '<path d="M2.5 6h7" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>') + "</span>",
    plus: SV(12, 12, '<path d="M6 1.5v9M1.5 6h9" ' + ST + ' stroke-width="1.8"/>'),
    minus12: SV(12, 12, '<path d="M1.5 6h9" ' + ST + ' stroke-width="1.8"/>'),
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
  };
  // 메모 도구 (같은 굵기·크기로 정돈)
  const TOOLS = {
    bold: SV(20, 20, '<path d="M6 3.5h5a3.25 3.25 0 0 1 0 6.5H6zM6 10h6a3.25 3.25 0 0 1 0 6.5H6z" ' + ST + ' stroke-width="2"/>'),
    check: SV(20, 20, '<rect x="3" y="3" width="14" height="14" rx="4" ' + ST + ' stroke-width="1.7"/><path d="M13 7.5L8.8 11.7 7 9.9" ' + ST + ' stroke-width="1.7"/>'),
    bullet: SV(20, 20, '<circle cx="4.5" cy="5.5" r="1.3" fill="currentColor"/><circle cx="4.5" cy="10" r="1.3" fill="currentColor"/><circle cx="4.5" cy="14.5" r="1.3" fill="currentColor"/><path d="M8.5 5.5h8M8.5 10h8M8.5 14.5h8" ' + ST + ' stroke-width="1.7"/>'),
    divider: SV(20, 20, '<path d="M3 10h14" ' + ST + ' stroke-width="1.7"/>'),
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
      { id: "todo", name: "할일", type: "check", fixed: true },
      { id: uid(), name: "습관", type: "habit" },
      { id: uid(), name: "식단", type: "record" },
      { id: uid(), name: "몸무게", type: "number" },
    ],
    data: {},
    rate: {},
    habit: {},
    memo: { blocks: [] },
    flags: { habitCat: true, order1: true },
  });

  let S = DEFAULT();
  const UI = { cat: "todo", sel: todayKey(), y: 0, m: 0, tab: 0 };
  let saveT = 0;
  function save() { S.updatedAt = Date.now(); clearTimeout(saveT); saveT = setTimeout(() => DB.set("state", S), 250); Sync.schedule(); }
  function saveNow() { clearTimeout(saveT); DB.set("state", S); }

  const cat = () => S.cats.find((c) => c.id === UI.cat) || S.cats[0];
  const bucket = (cid) => (S.data[cid] = S.data[cid] || {});
  const items = (cid, k) => { const b = bucket(cid); return Array.isArray(b[k]) ? b[k] : []; };
  function setItems(cid, k, arr) { const b = bucket(cid); if (arr.length) b[k] = arr; else delete b[k]; save(); }
  const rates = (cid) => (S.rate[cid] = S.rate[cid] || {});

  // ---- 습관 ----
  const habitsOf = (cid, y, m) => ((S.habit[cid] || {})[ymKey(y, m)] || []);
  const isDue = (h, d) => d >= (h.start || 1) && (d - (h.start || 1)) % Math.max(1, h.every || 1) === 0;
  function dayHabits(cid, k) {
    const dt = parseKey(k);
    const done = items(cid, k);
    return habitsOf(cid, dt.getFullYear(), dt.getMonth()).filter((h) => isDue(h, dt.getDate()) || done.indexOf(h.id) >= 0).map((h) => ({ h, done: done.indexOf(h.id) >= 0 }));
  }
  const everyLabel = (n) => (n <= 1 ? "매일" : n + "일마다");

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
      const arr = Array.isArray(b) ? b : [];
      has = arr.length > 0;
      if (has) {
        const show = arr.length >= 4 ? arr.slice(0, 2) : arr;
        inner = '<div class="pv">' + show.map((it) => '<div class="ln' + (it.d ? "" : " undone") + '"><svg width="4" height="10" viewBox="0 0 4 10" fill="none" aria-hidden="true"><path d="M1 2L1 9" stroke="currentColor" stroke-width="1.2"' + (it.d ? "" : ' opacity="0.4"') + '/></svg><i>' + esc(it.t) + "</i></div>").join("") + (arr.length >= 4 ? '<div class="more">+' + (arr.length - 2) + "</div>" : "") + "</div>";
      }
    } else if (c.type === "number") {
      has = b !== undefined && b !== null && b !== "";
      if (has) { inner = '<div class="val">' + esc(b) + "</div>"; cls = " numc"; }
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
    for (let i = 0; i < lead; i++) cells.push('<div class="day blank"></div>');
    for (let d = 1; d <= days; d++) {
      const k = UI.y + "-" + pad2(UI.m + 1) + "-" + pad2(d);
      cells.push(cellHTML(c, k, d, k === UI.sel, k === tk));
    }
    while (cells.length % 7) cells.push('<div class="day blank"></div>');
    let html = "";
    for (let i = 0; i < cells.length; i += 7) html += '<div class="wk">' + cells.slice(i, i + 7).join("") + "</div>";
    box.innerHTML = html;
  }

  const delbg = '<div class="delbg"><button class="delbtn" data-act="askdel" aria-label="삭제">' + IC.trash + "</button></div>";
  function rowHTML(c, it) {
    let lead = "";
    if (c.type === "check") lead = '<button class="cb" data-act="toggle" aria-label="완료">' + (it.d ? IC.checkOn : '<div class="box"></div>') + "</button>";
    else if (c.type === "record") lead = '<button class="mdd" data-mdd aria-haspopup="listbox"><span>' + esc(it.meal || "끼니") + "</span>" + IC.chev + "</button>";
    return '<div class="rowwrap" data-id="' + it.id + '">' + delbg + '<div class="row' + (c.type === "check" ? "" : " nocheck") + '">' + lead + '<div class="txt" data-act="edit">' + esc(it.t) + "</div></div></div>";
  }

  function drawList() {
    const c = cat();
    const list = $("#list");
    if (!list) return;
    list.classList.remove("rec");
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
      list.innerHTML = '<div class="rowwrap" data-id="__num" data-act="numedit">' + delbg + '<div class="row nocheck">' +
        '<div class="txt' + (has ? "" : " ph") + '">' + (has ? esc(v) : "탭하여 입력") + "</div>" + (diff ? '<span class="diff">' + diff + "</span>" : "") + "</div></div>";
      return;
    }
    if (c.type === "habit") { drawHabitList(c, list); return; }
    const arr = items(c.id, UI.sel);
    if (c.type === "record") {
      const r = rates(c.id)[UI.sel];
      const meal = curMeal(arr);
      list.classList.add("rec");
      list.innerHTML = arr.map((it) => rowHTML(c, it)).join("") +
        '<div class="rowwrap add dadd" data-act="dadd"><div class="row nocheck"><button class="mdd" data-mdd aria-haspopup="listbox"><span>' + meal + "</span>" + IC.chev + '</button><div class="txt ph">탭하여 입력</div></div>' +
        "</div>" +
        '<div class="rateline"><b>' + (UI.sel === todayKey() ? "오늘" : "이날") + ' 식단은</b><div class="rate-b">' +
        RATES.map((x) => '<button data-act="rate" data-r="' + x[0] + '" class="' + (r === x[0] ? "on" : "") + '" aria-pressed="' + (r === x[0]) + '" aria-label="' + x[1] + '">' + IC[x[0]](16) + "</button>").join("") + "</div></div>";
      return;
    }
    list.innerHTML = arr.map((it) => rowHTML(c, it)).join("") +
      '<div class="rowwrap add" data-act="add"><div class="row"><div class="cb"><div class="box"></div></div><div class="txt ph">탭하여 입력</div></div></div>';
  }

  function drawHabitList(c, list) {
    const dt = parseKey(UI.sel);
    const y = dt.getFullYear(), m = dt.getMonth();
    const hs = habitsOf(c.id, y, m);
    if (!hs.length) {
      const pm = new Date(y, m - 1, 1);
      const prev = habitsOf(c.id, pm.getFullYear(), pm.getMonth());
      list.innerHTML = '<div class="empty"><p>이번 달 습관을 등록해 주세요</p>' +
        (prev.length ? '<button class="sbtn" data-act="hcopy">' + (pm.getMonth() + 1) + "월 습관 그대로 쓰기</button>" : "") +
        '<button class="sbtn' + (prev.length ? " soft" : "") + '" data-act="hsetup">등록하기</button></div>';
      return;
    }
    const rows = dayHabits(c.id, UI.sel);
    list.innerHTML = rows.map((x) => '<div class="rowwrap habit" data-hid="' + x.h.id + '"><div class="row"><button class="cb" data-act="htoggle" aria-label="완료">' + (x.done ? IC.checkOn : '<div class="box"></div>') + '</button><div class="txt" data-act="htoggle">' + esc(x.h.t) + '</div><span class="side">' + everyLabel(x.h.every) + "</span></div></div>").join("") +
      (rows.length ? "" : '<div class="row nocheck"><div class="txt ph">이날은 할 습관이 없어요</div></div>') +
      '<div class="hedit"><button class="pill" data-act="hsetup">이번 달 습관 편집</button></div>';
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
    txt.replaceWith(inp);
    const fit = () => { if (inp.tagName !== "TEXTAREA") return; inp.style.height = "0px"; inp.style.height = inp.scrollHeight + "px"; };
    fit();
    inp.addEventListener("input", fit);
    inp.focus();
    try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) {}
    let done = false;
    const finish = (keepGoing) => {
      if (done) return;
      done = true;
      onCommit(inp.value.replace(/\n/g, " ").trim(), keepGoing);
    };
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); finish(true); }
    });
    inp.addEventListener("blur", () => finish(false));
  }

  function focusAddRow() {
    const add = $("#list .rowwrap.add");
    if (!add) return;
    const c = cat();
    startInput(add, "", (val, keep) => {
      if (val) { setItems(c.id, UI.sel, items(c.id, UI.sel).concat([{ id: uid(), t: val, d: false }])); haptic(); }
      refresh();
    }, { placeholder: "탭하여 입력" });
  }
  // 다음 끼니 기본값: 적은 끼니(아침·점심·저녁) 다음 (없으면 아침, 저녁 뒤는 간식)
  function nextMeal(arr) {
    const idx = arr.map((it) => RANK[it.meal]).filter((i) => i !== undefined);
    if (!idx.length) return "아침";
    const mx = Math.max.apply(null, idx);
    return mx < 2 ? MEALS[mx + 1] : "간식";
  }
  const curMeal = (arr) => (UI.dmeal && UI.dmeal.k === UI.sel ? UI.dmeal.m : nextMeal(arr));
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
    const t = e.target.closest("[data-act],[data-day]");
    if (!t) return;
    const c = cat();
    if (t.dataset.day) { UI.sel = t.dataset.day; refresh(); return; }
    const act = t.dataset.act;
    const wrap = t.closest(".rowwrap");
    if (wrap && wrap.classList.contains("open") && act !== "askdel") { closeSwipe(); return; }
    if (act === "prev" || act === "next") {
      const d = new Date(UI.y, UI.m + (act === "prev" ? -1 : 1), 1);
      UI.y = d.getFullYear(); UI.m = d.getMonth();
      const day = Math.min(parseKey(UI.sel).getDate(), new Date(UI.y, UI.m + 1, 0).getDate());
      UI.sel = UI.y + "-" + pad2(UI.m + 1) + "-" + pad2(day);
      renderTodo();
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
      hm[ymKey(dt.getFullYear(), dt.getMonth())] = habitsOf(c.id, pm.getFullYear(), pm.getMonth()).map((h) => ({ id: uid(), t: h.t, every: h.every, start }));
      save(); refresh(); toast("지난달 습관을 가져왔어요");
    } else if (act === "rate") {
      const r = rates(c.id);
      if (r[UI.sel] === t.dataset.r) delete r[UI.sel]; else r[UI.sel] = t.dataset.r;
      save(); haptic(); refresh();
    } else if (act === "edit") {
      // 글자를 누르면: 할일은 완료/미완료, 식단은 반응 없음 (편집은 꾹 눌러서)
      if (c.type === "check") {
        setItems(c.id, UI.sel, items(c.id, UI.sel).map((it) => (it.id === wrap.dataset.id ? Object.assign({}, it, { d: !it.d }) : it)));
        haptic();
        refresh();
      }
    } else if (act === "numedit") {
      // 몸무게: 비어 있을 때만 눌러서 입력, 적힌 뒤엔 꾹 눌러 편집
      if (t.querySelector("input")) return;
      const cur = bucket(c.id)[UI.sel];
      if (cur == null || cur === "") editNumber(wrap);
    } else if (act === "askdel") askDelete(wrap);
  });

  function editItem(wrap) {
    const c = cat();
    const id = wrap.dataset.id;
    const it = items(c.id, UI.sel).find((x) => x.id === id);
    if (!it) return;
    startInput(wrap, it.t, (val) => {
      let arr = items(c.id, UI.sel);
      arr = val ? arr.map((x) => (x.id === id ? Object.assign({}, x, { t: val }) : x)) : arr.filter((x) => x.id !== id);
      setItems(c.id, UI.sel, arr);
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
    else { const it = items(c.id, UI.sel).find((x) => x.id === id); name = it ? it.t : ""; }
    confirmDel(name, josa(name) + " 삭제할까요?", () => {
      if (id === "__num") { delete bucket(c.id)[UI.sel]; save(); }
      else setItems(c.id, UI.sel, items(c.id, UI.sel).filter((x) => x.id !== id));
      refresh();
    }, () => closeSwipe());
  }

  function keepFocusTap(el, fn) {
    let touched = false;
    el.addEventListener("touchstart", (e) => { if (!e.target.closest("button")) return; e.preventDefault(); touched = true; fn(e); }, { passive: false });
    el.addEventListener("mousedown", (e) => { if (e.target.closest("button")) e.preventDefault(); });
    el.addEventListener("click", (e) => { if (touched) { touched = false; return; } if (e.target.closest("button")) fn(e); });
  }

  // ---- 팝업 ----
  function dialog(html, yesLabel, onYes, onNo, noLabel) {
    layer.innerHTML = '<div class="dim" id="dlgDim"></div><div class="dialog" role="alertdialog"><div class="dlg-msg"><p>' + html + '</p></div><div class="dlg-btns">' +
      (noLabel === null ? "" : '<button class="keep">' + (noLabel || "유지") + "</button>") + '<button class="go">' + yesLabel + "</button></div></div>";
    const close = () => { layer.innerHTML = ""; };
    const keep = $(".keep", layer);
    if (keep) keep.onclick = () => { close(); onNo && onNo(); };
    $("#dlgDim").onclick = () => { close(); onNo && onNo(); };
    $(".go", layer).onclick = () => { close(); onYes && onYes(); };
  }
  const confirmDel = (name, rest, onYes, onNo, yes) => dialog("<b>" + esc(name) + "</b>" + esc(rest), yes || "삭제", onYes, onNo);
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
  function closeSwipe() {
    $$(".rowwrap.open").forEach((w) => { w.classList.remove("open"); const r = w.querySelector(".row"); r.style.transform = ""; setTimeout(() => w.classList.remove("swiping"), 220); });
  }

  const pager = $("#pager");
  pager.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (layer.firstChild) return;
    suppressClickUntil = 0;
    const wrap = e.target.closest(".rowwrap:not(.add)");
    const inEditor = e.target.closest(".ed");
    gesture = { x: e.clientX, y: e.clientY, wrap, axis: null, dx: 0, inEditor, id: e.pointerId };
    if (wrap && UI.tab === 0 && !wrap.classList.contains("habit") && !e.target.closest("input,textarea")) {
      gesture.lp = setTimeout(() => { if (gesture && !gesture.axis) { gesture.done = true; suppressClickUntil = performance.now() + 500; haptic(); openItemMenu(wrap); } }, 450);
    }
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
        else g.mode = "tab";
        if (g.mode === "row") { closeOthers(g.wrap); g.wrap.classList.add("swiping"); g.base = g.wrap.classList.contains("open") ? -SW : 0; }
        if (g.mode === "tab") pages.classList.add("drag");
        // 옆으로 미는 동안 위아래 스크롤이 같이 움직이지 않게
        $$(".page").forEach((p) => p.classList.add("lock"));
      }
    }
    if (g.axis !== "x") return;
    g.dx = dx;
    if (g.mode === "row") {
      const x = Math.min(0, g.base + dx);
      g.wrap.querySelector(".row").style.transform = "translateX(" + x + "px)";
      const far = x < -pager.clientWidth * 0.45;
      if (far !== !!g.far) { g.far = far; if (far) haptic(); }
    } else if (g.mode === "tab") {
      let off = -UI.tab * pager.clientWidth + dx;
      off = Math.max(-pager.clientWidth - 40, Math.min(40, off));
      pages.style.transform = "translateX(" + off + "px)";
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
      if (x < -pager.clientWidth * 0.45) { row.style.transform = "translateX(-" + SW + "px)"; g.wrap.classList.add("open"); askDelete(g.wrap); }
      else if (x < -40) { row.style.transform = "translateX(-" + SW + "px)"; g.wrap.classList.add("open"); }
      else { row.style.transform = ""; g.wrap.classList.remove("open"); setTimeout(() => g.wrap.classList.remove("swiping"), 220); }
    } else if (g.mode === "tab") {
      pages.classList.remove("drag");
      const w = pager.clientWidth;
      let i = UI.tab;
      if (g.dx < -w * 0.18 && i === 0) i = 1;
      else if (g.dx > w * 0.18 && i === 1) i = 0;
      setTab(i);
    }
  }
  function closeOthers(keep) { $$(".rowwrap.open").forEach((w) => { if (w !== keep) { w.classList.remove("open", "swiping"); w.querySelector(".row").style.transform = ""; } }); }
  pager.addEventListener("pointerup", endGesture);
  pager.addEventListener("pointercancel", (e) => { if (gesture && gesture.mode === "tab") { pages.classList.remove("drag"); setTab(UI.tab); } if (gesture && gesture.mode === "row") gesture.dx = 0; endGesture(e); });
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
    const it = items(c.id, UI.sel).find((x) => x.id === id);
    if (!it) return;
    const acts = [{ label: "편집", fn: () => editItem(wrap) }];
    if (c.type === "check") acts.push({ label: "내일로 이동", fn: () => { const d = parseKey(UI.sel); d.setDate(d.getDate() + 1); moveItem(c, id, key(d)); } });
    if (c.type !== "record") acts.push({ label: "날짜 변경", date: { value: UI.sel, onChange: (v) => moveItem(c, id, v) } });
    if (items(c.id, UI.sel).length > 1) acts.push({ label: "순서 변경", fn: openReorder });
    acts.push({ label: "삭제", red: true, fn: () => confirmDel(it.t, josa(it.t) + " 삭제할까요?", () => { setItems(c.id, UI.sel, items(c.id, UI.sel).filter((x) => x.id !== id)); refresh(); }) });
    actionSheet(it.t, acts);
  }

  // ---- 순서 변경 ----
  function openReorder() {
    const c = cat();
    const arr = items(c.id, UI.sel).slice();
    const wraps = $$("#list .rowwrap[data-id]").filter((w) => w.dataset.id !== "__num");
    if (!wraps.length) { layer.innerHTML = ""; return; }
    const rects = wraps.map((w) => w.getBoundingClientRect());
    const top0 = rects[0].top + 2;
    const hs = rects.map((r) => r.height - 4);
    layer.innerHTML = '<div class="dim" id="rDim"></div>' + arr.map((it, i) => '<div class="lift moving" data-i="' + i + '" style="top:' + (rects[i].top + 2) + "px;height:" + hs[i] + 'px;touch-action:none"><div class="' + ($("#list").classList.contains("rec") ? "list rec" : "") + '">' + wraps[i].querySelector(".row").outerHTML + '</div><span class="grip">' + IC.grip + "</span></div>").join("");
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
    $("#rDim").onclick = () => { setItems(c.id, UI.sel, order.map((i) => arr[i])); layer.innerHTML = ""; refresh(); };
  }

  function toast(msg) {
    $$(".toast").forEach((x) => x.remove());
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 1800);
  }

  // ============ 분류 시트 (보기 → 편집 → 새 분류, 한 시트 안에서 바뀜) ============
  const TYPES = [
    { t: "check", name: "체크리스트", desc: "할일을 적고 하나씩 체크해요" },
    { t: "number", name: "숫자", desc: "몸무게처럼 하루에 숫자 하나를 적어요" },
    { t: "record", name: "식단", desc: "아침·점심·저녁·간식을 적고 평가해요" },
    { t: "habit", name: "습관", desc: "이번 달 습관을 정하면 간격대로 달력에 놓여요" },
  ];
  // 새 분류 고를 때 보여주는 달력 칸 미리보기 (1일 기준)
  function previewCell(t) {
    const bar = (o) => '<svg width="4" height="10" viewBox="0 0 4 10" fill="none" aria-hidden="true"><path d="M1 2L1 9" stroke="currentColor" stroke-width="1.2"' + (o ? ' opacity="0.4"' : "") + "/></svg>";
    let inner = "", cls = "", mark = "";
    if (t === "check") inner = '<div class="pv">' + [["운동", 0], ["장보기", 0], ["책 읽기", 1]].map((x) => '<div class="ln' + (x[1] ? " undone" : "") + '">' + bar(x[1]) + "<i>" + x[0] + "</i></div>").join("") + "</div>";
    if (t === "number") { inner = '<div class="val">51.2</div>'; cls = " numc"; }
    if (t === "record") { inner = '<div class="mtxt">아,점,저,간</div>'; mark = '<span class="mark">' + IC.good(9) + "</span>"; }
    if (t === "habit") inner = '<div class="dots"><b></b><b></b><b></b><b class="o"></b></div>';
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
        S.cats.map((c) => '<button class="sheet-r' + (c.id === UI.cat ? " on" : "") + '" data-c="' + c.id + '"><span class="sic">' + (TIC[c.type] || TIC.check) + '</span><span class="nm">' + esc(c.name) + "</span>" + (c.id === UI.cat ? IC.check20 : "") + "</button>").join("") + "</div>";
    } else if (mode === "edit") {
      html += '<div class="sheet-h"><b>분류 편집</b><button class="pill" id="sDone">완료</button></div><div class="sheet-l" id="elist">' +
        S.cats.map((c) => '<div class="sheet-r" data-c="' + c.id + '">' + (c.fixed ? '<span style="width:24px"></span>' : '<button data-del="' + c.id + '" aria-label="' + esc(c.name) + ' 삭제">' + IC.minus + "</button>") +
          '<span class="sic">' + (TIC[c.type] || TIC.check) + '</span><input class="nm" data-rn="' + c.id + '" value="' + esc(c.name) + '" maxlength="20" aria-label="분류 이름" enterkeyhint="done"><span class="grip" aria-label="순서 바꾸기">' + IC.grip + "</span></div>").join("") +
        '<button class="sheet-r addr" id="addCat"><span class="plusc">' + IC.plus + "</span><span class=\"nm\">새 분류 추가</span></button></div>";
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
      $("#addCat").onclick = () => openCatSheet("add");
      $$("[data-rn]", layer).forEach((inp) => {
        inp.addEventListener("change", () => { const c = S.cats.find((x) => x.id === inp.dataset.rn); const v = inp.value.trim(); if (c && v) { c.name = v; save(); } else inp.value = c ? c.name : ""; });
        inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) inp.blur(); });
      });
      $$("[data-del]", layer).forEach((b) => (b.onclick = () => {
        const c = S.cats.find((x) => x.id === b.dataset.del);
        const rec = S.data[c.id] || {};
        const n = Object.keys(rec).reduce((sum, k) => sum + (Array.isArray(rec[k]) ? rec[k].length : rec[k] !== "" && rec[k] != null ? 1 : 0), 0);
        confirmDel(c.name, n ? " 기록 " + n + "개도 같이 지울까요?" : " 분류를 지울까요?", () => {
          S.cats = S.cats.filter((x) => x.id !== c.id);
          delete S.data[c.id]; delete S.rate[c.id]; delete S.habit[c.id];
          if (UI.cat === c.id) UI.cat = S.cats[0].id;
          save(); saveNow();
          openCatSheet("edit");
        }, () => openCatSheet("edit"));
      }));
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
    $$(".bottombtn").forEach((b) => b.remove());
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
    $$(".bottombtn").forEach((b) => b.remove());
    el.remove();
  }
  const pnav = (title, back) => '<div class="pnav"><div class="bar"><button class="back" id="' + back + '" aria-label="뒤로">' + IC.back + "</button><b>" + title + '</b><span style="width:40px"></span></div></div>';
  function bottomBtn(label, onClick, offMsg) {
    const btn = document.createElement("button");
    btn.className = "bottombtn";
    btn.textContent = label;
    btn.onclick = () => { if (btn.classList.contains("off")) { if (offMsg) toast(typeof offMsg === "function" ? offMsg() : offMsg); return; } onClick(); };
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
    let draft = null; // 새 습관: 이름과 간격을 한 줄에서 같이 정함
    const done = () => {
      if (draft && draft.t.trim()) list().push({ id: uid(), t: draft.t.trim(), every: draft.every, start: 1 });
      draft = null;
      if (!list().length) delete hm[K];
      save(); layer.innerHTML = ""; refresh();
    };
    const preview = (every) => { if (every <= 1) return "매일"; const ds = []; for (let d = 1; d <= days && ds.length < 7; d += every) ds.push(d); return ds.join(" · ") + " …"; };
    const stepHTML = (every) => '<div class="step"><button data-hm aria-label="간격 줄이기"' + (every <= 1 ? " disabled" : "") + ">" + IC.minus12 + "</button><span>" + everyLabel(every) + '</span><button data-hp aria-label="간격 늘리기"' + (every >= 15 ? " disabled" : "") + ">" + IC.plus + "</button></div>";
    // 시트는 한 번만 그리고, 바뀌는 줄만 다시 그려서 움찔거리지 않게
    layer.innerHTML = '<div class="dim" id="hDim"></div><div class="sheet" role="dialog" aria-label="이번 달 습관"><div class="sheet-h"><b>이번 달 습관</b><button class="pill" id="hDone">완료</button></div><div class="sheet-l">' +
      '<p class="sdesc">습관을 등록하고 날짜를 정하면 달력에 자동으로 놓여요.</p><div id="hl"></div></div></div>';
    $("#hDim").onclick = done;
    $("#hDone").onclick = () => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); done(); };
    const box = $("#hl", layer);
    const paint = (focusDraft) => {
      box.innerHTML = list().map((h) => '<div class="hrow" data-h="' + h.id + '"><button data-hdel aria-label="' + esc(h.t) + ' 삭제">' + IC.minus + '</button><div class="tt"><b>' + esc(h.t) + "</b><span>" + preview(h.every) + "</span></div>" + stepHTML(h.every) + "</div>").join("") +
        (draft ? '<div class="hrow draft"><span class="plusc">' + IC.plus + '</span><div class="tt"><input id="hNew" placeholder="습관 이름" maxlength="30" enterkeyhint="done" value="' + esc(draft.t) + '"><span>' + preview(draft.every) + "</span></div>" + stepHTML(draft.every) + "</div>"
          : '<button class="sheet-r addr" id="hAdd"><span class="plusc">' + IC.plus + '</span><span class="nm">습관 추가</span></button>');
      $$(".hrow[data-h]", box).forEach((r) => {
        const h = list().find((x) => x.id === r.dataset.h);
        const upd = () => { $(".step span", r).textContent = everyLabel(h.every); $(".tt span", r).textContent = preview(h.every); $("[data-hm]", r).disabled = h.every <= 1; $("[data-hp]", r).disabled = h.every >= 15; save(); haptic(); };
        $("[data-hm]", r).onclick = () => { h.every = Math.max(1, h.every - 1); upd(); };
        $("[data-hp]", r).onclick = () => { h.every = Math.min(15, h.every + 1); upd(); };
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
      const add = $("#hAdd", box);
      if (add) add.onclick = () => { draft = { t: "", every: 1 }; paint(true); };
      const dr = $(".hrow.draft", box);
      if (dr) {
        const inp = $("#hNew", dr);
        const upd = () => { $(".step span", dr).textContent = everyLabel(draft.every); $(".tt span", dr).textContent = preview(draft.every); $("[data-hm]", dr).disabled = draft.every <= 1; $("[data-hp]", dr).disabled = draft.every >= 15; };
        // 간격 버튼을 눌러도 키보드가 내려가지 않게
        keepFocusTap($(".step", dr), (e) => {
          const b = e.target.closest("button");
          if (!b || b.disabled) return;
          draft.every = b.hasAttribute("data-hm") ? Math.max(1, draft.every - 1) : Math.min(15, draft.every + 1);
          upd();
        });
        let dead = false;
        const commit = (again) => {
          if (dead) return;
          dead = true;
          const v = inp.value.trim();
          if (v) { list().push({ id: uid(), t: v, every: draft.every, start: 1 }); save(); haptic(); }
          draft = again && v ? { t: "", every: 1 } : null;
          // 다른 버튼을 눌러 입력이 끝난 경우엔 그 누름이 먼저 처리되도록 조금 뒤에 다시 그림
          if (again) paint(!!v); else setTimeout(() => { if (box.isConnected) paint(); }, 150);
        };
        inp.addEventListener("input", () => (draft.t = inp.value));
        inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); commit(true); } });
        inp.addEventListener("blur", () => { if (draft && !dead) commit(false); });
        if (focusDraft) inp.focus();
      }
    };
    // 아직 습관이 없으면 바로 이름 칸에 커서 (습관 추가를 안 눌러도 됨)
    if (!list().length) { draft = { t: "", every: 1 }; paint(true); } else paint();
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
    const last = Sync.lastAt ? new Date(Sync.lastAt) : null;
    const acc = Sync.user ? '<button class="grow" data-s="acc"><span>' + esc(Sync.user.email || "계정") + '<span class="sub">' + (last ? "동기화됨 · " + (last.getMonth() + 1) + "/" + last.getDate() + " " + pad2(last.getHours()) + ":" + pad2(last.getMinutes()) : "동기화 준비 중") + "</span></span><span class=\"chev\">" + IC.chevR + "</span></button>"
      : '<button class="grow" data-s="acc"><span><b>로그인</b><span class="sub">로그인하면 앱을 지우거나 폰을 바꿔도 기록이 그대로예요</span></span><span class="chev">' + IC.chevR + "</span></button>";
    layer.innerHTML = '<div class="dim" id="gDim"></div><div class="sheet" role="dialog" aria-label="설정"><div class="sheet-h"><b>설정</b></div><div class="sheet-l">' +
      '<div class="glist">' + acc + "</div>" +
      '<div class="glist"><button class="grow" data-s="out">백업 내보내기<span class="chev">' + IC.chevR + '</span></button><button class="grow" data-s="in">백업 불러오기<span class="chev">' + IC.chevR + "</span></button></div>" +
      '<div class="glist"><button class="grow red" data-s="reset">' + String(UI.y).slice(-2) + "년 " + (UI.m + 1) + "월 " + esc(c.name) + " 내역 초기화</button></div></div></div>";
    const close = () => { layer.innerHTML = ""; };
    $("#gDim").onclick = close;
    $('[data-s="acc"]', layer).onclick = () => { close(); openAccount(); };
    $('[data-s="out"]', layer).onclick = () => { close(); exportBackup(); };
    $('[data-s="in"]', layer).onclick = () => { close(); bkFile.click(); };
    $('[data-s="reset"]', layer).onclick = () => { close(); askReset(); };
  }

  // 보고 있는 달의 지금 분류 내역 모두 지우기
  function askReset() {
    const c = cat();
    const pre = UI.y + "-" + pad2(UI.m + 1) + "-";
    const b = bucket(c.id);
    const keys = Object.keys(b).filter((k) => k.indexOf(pre) === 0);
    const rk = Object.keys(rates(c.id)).filter((k) => k.indexOf(pre) === 0);
    const n = keys.reduce((sum, k) => sum + (Array.isArray(b[k]) ? b[k].length : b[k] !== "" && b[k] != null ? 1 : 0), 0);
    if (!n && !rk.length) { toast(String(UI.y).slice(-2) + "년 " + (UI.m + 1) + "월에는 지울 " + c.name + " 내역이 없어요"); return; }
    dialog(String(UI.y).slice(-2) + "년 " + (UI.m + 1) + "월의 <b>" + esc(c.name) + " " + n + "개</b> 내역을 모두 삭제하시겠어요?", "삭제", () => {
      keys.forEach((k) => delete b[k]);
      rk.forEach((k) => delete rates(c.id)[k]);
      save();
      refresh();
    });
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
        const { data, error } = await this.sb.from("todo_state").select("data, updated_at").eq("user_id", this.user.id).maybeSingle();
        if (error) throw error;
        const meta = (await DB.get("sync")) || {};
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
  function openAccount(first) {
    const el = openPush('<div class="pnav"><div class="bar"><button class="back" id="acBack" aria-label="뒤로">' + IC.back + '</button><b id="acTitle"></b><span style="width:40px"></span></div></div><div id="acc"></div>');
    let mode = "start";
    let email = Sync.email || "";
    const box = $("#acc", el);
    const back = () => { if (mode === "email" && !Sync.user) { mode = "start"; draw(); } else { DB.set("onboarded", true); closePush(); } };
    pushBack = back;
    $("#acBack", el).onclick = back;
    let btn = null;
    const setBtn = (label, fn, offMsg) => { $$(".bottombtn").forEach((x) => x.remove()); btn = label ? bottomBtn(label, fn, offMsg) : null; return btn; };
    const draw = () => {
      $("#acTitle", el).textContent = Sync.user ? "계정" : mode === "email" ? "이메일로 시작" : "";
      if (Sync.user) {
        const last = Sync.lastAt ? new Date(Sync.lastAt) : null;
        box.innerHTML = '<div class="form"><div class="fsec"><div class="flabel">로그인한 계정</div><div class="finput"><span class="fval">' + esc(Sync.user.email || "") + "</span></div></div>" +
          '<div class="fsec"><div class="flabel">동기화</div><div class="note">' + (last ? "마지막 동기화 " + (last.getMonth() + 1) + "월 " + last.getDate() + "일 " + pad2(last.getHours()) + ":" + pad2(last.getMinutes()) : "아직 동기화 전이에요") + '</div><div class="note">입력할 때마다 자동으로 저장돼요. <button class="link" id="syncNow">지금 동기화</button></div></div></div>';
        $("#syncNow", el).onclick = async () => { await Sync.pull(); await Sync.push(); draw(); toast("동기화했어요"); };
        setBtn("로그아웃", () => dialog("<b>" + esc(Sync.user.email || "") + "</b>에서 로그아웃할까요?<br>이 폰의 기록은 그대로 남아요.", "로그아웃", async () => { await Sync.logout(); mode = "start"; draw(); }));
        return;
      }
      if (mode === "start") {
        box.innerHTML = '<div class="onb"><img class="onb-ic" src="icons/icon-180.png" alt=""><b>Vita</b><p>로그인하면 기록이 계정에 저장돼요.<br>앱을 지우거나 폰을 바꿔도 그대로예요.</p></div>' +
          '<div class="onb-btns"><button class="sbtn" id="goEmail">' + SV(20, 20, '<rect x="2.5" y="4.5" width="15" height="11" rx="2.5" ' + ST + ' stroke-width="1.6"/><path d="M3.5 6l6.5 4.8L16.5 6" ' + ST + ' stroke-width="1.6"/>') + '이메일로 시작</button><button class="link" id="goGuest">게스트로 시작</button></div>';
        setBtn(null);
        $("#goEmail", el).onclick = () => { if (!Sync.ready) { toast("지금은 로그인을 쓸 수 없어요"); return; } mode = "email"; draw(); };
        $("#goGuest", el).onclick = () => { DB.set("onboarded", true); closePush(); if (first) toast("이 폰에만 저장돼요. 설정에서 언제든 로그인할 수 있어요"); };
        return;
      }
      box.innerHTML = '<div class="form"><div class="intro">처음이면 이 이메일로 새로 만들고, 이미 있으면 바로 로그인돼요.</div>' +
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
        try { await Sync.login(email, pw); DB.set("onboarded", true); toast("로그인했어요"); draw(); return; }
        catch (e) {
          const msg = String((e && e.message) || "");
          if (/confirm/i.test(msg)) { idle(); info("메일함에서 확인 링크를 먼저 눌러 주세요. 누른 뒤 다시 계속을 누르면 돼요."); return; }
          if (/fetch|network/i.test(msg)) { idle(); toast("인터넷 연결을 확인해 주세요"); return; }
        }
        // 로그인이 안 되면: 새 계정인지, 비밀번호가 틀린 건지 확인
        try {
          const r = await Sync.signup(email, pw);
          idle();
          if (r === "in") { DB.set("onboarded", true); toast("반가워요! 계정을 만들었어요"); draw(); }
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
    s.updatedAt = d.updatedAt || 0;
    return s;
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

  function renderMemo() {
    pMemo.innerHTML = '<div class="tools" id="tools">' +
      ["bold", "check", "bullet", "divider"].map((k) => '<button data-tool="' + k + '" aria-label="' + { bold: "굵게", check: "체크리스트", bullet: "구분점", divider: "구분선" }[k] + '">' + TOOLS[k] + "</button>").join("") +
      '</div><div class="doc" id="doc"></div>';
    drawDoc();
    keepFocusTap($("#tools"), (e) => { const b = e.target.closest("[data-tool]"); if (b) tool(b.dataset.tool); });
  }
  function blkHTML(b, prevType) {
    const tb = (x) => x === "t" || x === "b";
    const chg = !prevType || prevType === b.type || (tb(prevType) && tb(b.type)) ? "" : prevType === "t" && b.type === "c" ? " g8" : " g16";
    if (b.type === "d") return '<div class="blk d' + chg + '" data-id="' + b.id + '"><hr></div>';
    const ed = '<div class="ed" contenteditable="true" data-ph="' + (b.ph || "") + '">' + SAFE(b.html || "") + "</div>";
    if (b.type === "c") return '<div class="blk c' + chg + (b.done ? " done" : "") + '" data-id="' + b.id + '"><button class="cb" data-mtoggle aria-label="완료">' + (b.done ? IC.checkOn : '<div class="box"></div>') + "</button>" + ed + "</div>";
    return '<div class="blk ' + b.type + chg + '" data-id="' + b.id + '">' + ed + "</div>";
  }
  function drawDoc() {
    const doc = $("#doc");
    const bl = S.memo.blocks;
    const st = pMemo.scrollTop;
    doc.innerHTML = bl.length ? bl.map((b, i) => blkHTML(b, i ? bl[i - 1].type : null)).join("") : '<div class="blk t" data-id="__ph"><div class="ed" contenteditable="true" data-ph="탭하여 입력"></div></div>';
    if (pMemo.scrollTop !== st) pMemo.scrollTop = st;
  }
  function syncFromDOM() {
    const doc = $("#doc");
    if (!doc) return;
    S.memo.blocks = $$(".blk", doc).map((el) => {
      let id = el.dataset.id;
      if (id === "__ph") { id = uid(); el.dataset.id = id; }
      const old = S.memo.blocks.find((x) => x.id === id) || {};
      const type = el.classList.contains("c") ? "c" : el.classList.contains("b") ? "b" : el.classList.contains("d") ? "d" : "t";
      const ed = el.querySelector(".ed");
      const html = ed ? SAFE(ed.innerHTML).replace(/<br>$/, "") : "";
      return { id, type, html, done: type === "c" ? !!old.done : undefined };
    }).filter((b, i, all) => !(all.length === 1 && b.type === "t" && !b.html));
    save();
  }
  let memoT = 0;
  pMemo.addEventListener("input", () => { clearTimeout(memoT); memoT = setTimeout(syncFromDOM, 300); });

  function caretBlock() {
    const s = window.getSelection();
    if (!s || !s.rangeCount) return null;
    const n = s.anchorNode;
    const el = n && (n.nodeType === 1 ? n : n.parentElement);
    return el && el.closest ? el.closest("#doc .blk") : null;
  }
  function placeCaret(ed, atEnd) {
    ed.focus({ preventScroll: true });
    const r = document.createRange();
    r.selectNodeContents(ed);
    r.collapse(!atEnd);
    const s = window.getSelection();
    s.removeAllRanges();
    s.addRange(r);
  }
  function newBlock(type, html, after) {
    syncFromDOM();
    const b = { id: uid(), type, html: html || "", done: type === "c" ? false : undefined };
    const bl = S.memo.blocks;
    const i = after ? bl.findIndex((x) => x.id === after) : bl.length - 1;
    bl.splice(i + 1, 0, b);
    drawDoc();
    return b;
  }
  function focusBlock(id, atEnd) {
    const el = $('#doc .blk[data-id="' + id + '"] .ed');
    if (el) placeCaret(el, atEnd);
  }

  function tool(k) {
    let blk = caretBlock();
    if (blk && blk.dataset.id === "__ph") { syncFromDOM(); if (!S.memo.blocks.length) { const b = newBlock("t", ""); blk = $('#doc .blk[data-id="' + b.id + '"]'); } }
    if (k === "bold") {
      if (!blk) { const b = lastOrNew("t"); focusBlock(b.id, true); }
      document.execCommand("bold");
      updateTools();
      syncFromDOM();
      return;
    }
    if (k === "divider") {
      syncFromDOM();
      const after = blk ? blk.dataset.id : null;
      const d = newBlock("d", "", after || (S.memo.blocks.length ? S.memo.blocks[S.memo.blocks.length - 1].id : null));
      const t = newBlock("t", "", d.id);
      focusBlock(t.id, true);
      save();
      return;
    }
    const target = k === "check" ? "c" : "b";
    syncFromDOM();
    if (!blk || !S.memo.blocks.find((x) => x.id === blk.dataset.id)) { const b = newBlock(target, ""); focusBlock(b.id, true); return; }
    const b = S.memo.blocks.find((x) => x.id === blk.dataset.id);
    if (!b || b.type === "d") return;
    b.type = b.type === target ? "t" : target;
    if (b.type === "c") b.done = false;
    drawDoc();
    focusBlock(b.id, true);
    save();
  }
  function lastOrNew(type) {
    const bl = S.memo.blocks;
    const last = bl[bl.length - 1];
    if (last && last.type !== "d") return last;
    return newBlock(type, "");
  }
  function updateTools() {
    const on = (() => { try { return document.queryCommandState("bold") && !!caretBlock(); } catch (e) { return false; } })();
    const bb = $('#tools [data-tool="bold"]');
    if (bb) bb.classList.toggle("on", on);
  }
  document.addEventListener("selectionchange", () => { if (UI.tab === 1) updateTools(); });

  pMemo.addEventListener("beforeinput", (e) => {
    const blk = e.target.closest && e.target.closest(".blk");
    if (!blk) return;
    const ed = blk.querySelector(".ed");
    if (e.inputType === "insertParagraph" || (e.inputType === "insertLineBreak" && blk.classList.contains("c"))) {
      e.preventDefault();
      syncFromDOM();
      const cur = S.memo.blocks.find((x) => x.id === blk.dataset.id);
      if (!cur) return;
      const empty = !ed.textContent.trim();
      if (empty && (cur.type === "c" || cur.type === "b")) { cur.type = "t"; drawDoc(); focusBlock(cur.id, true); save(); return; }
      const s = window.getSelection();
      let tail = "";
      if (s.rangeCount) {
        const r = s.getRangeAt(0);
        const after = document.createRange();
        after.selectNodeContents(ed);
        after.setStart(r.endContainer, r.endOffset);
        const frag = after.extractContents();
        const tmp = document.createElement("div");
        tmp.appendChild(frag);
        tail = tmp.innerHTML;
      }
      syncFromDOM();
      const nb = newBlock(cur.type === "t" ? "t" : cur.type, tail, cur.id);
      focusBlock(nb.id, false);
      save();
    } else if (e.inputType === "deleteContentBackward") {
      if (backAtStart(blk)) e.preventDefault();
    }
  });
  pMemo.addEventListener("keydown", (e) => {
    if (e.key !== "Backspace" || e.isComposing) return;
    const blk = e.target.closest && e.target.closest(".blk");
    if (blk && backAtStart(blk)) e.preventDefault();
  });
  function backAtStart(blk) {
    const ed = blk.querySelector(".ed");
    if (!ed) return false;
    const s = window.getSelection();
    if (!s.rangeCount || !s.isCollapsed) return false;
    const r = s.getRangeAt(0);
    if (!ed.contains(r.startContainer) && r.startContainer !== ed) return false;
    const pre = document.createRange();
    pre.selectNodeContents(ed);
    pre.setEnd(r.startContainer, r.startOffset);
    if (pre.toString().length > 0) return false;
    syncFromDOM();
    const bl = S.memo.blocks;
    const i = bl.findIndex((x) => x.id === blk.dataset.id);
    if (i < 0) return true;
    const cur = bl[i];
    if (cur.type === "c" || cur.type === "b") { cur.type = "t"; delete cur.done; drawDoc(); focusBlock(cur.id, false); save(); return true; }
    if (i === 0) return true;
    const prev = bl[i - 1];
    if (prev.type === "d") { bl.splice(i - 1, 1); drawDoc(); focusBlock(cur.id, false); save(); return true; }
    const keepLen = (prev.html || "").length;
    prev.html = (prev.html || "") + (cur.html || "");
    bl.splice(i, 1);
    drawDoc();
    const ped = $('#doc .blk[data-id="' + prev.id + '"] .ed');
    placeCaret(ped, true);
    try {
      const tmp = document.createElement("div"); tmp.innerHTML = prev.html.slice(0, keepLen);
      const len = tmp.textContent.length;
      const walker = document.createTreeWalker(ped, NodeFilter.SHOW_TEXT);
      let acc = 0, node;
      while ((node = walker.nextNode())) {
        if (acc + node.length >= len) { const rr = document.createRange(); rr.setStart(node, len - acc); rr.collapse(true); const ss = window.getSelection(); ss.removeAllRanges(); ss.addRange(rr); break; }
        acc += node.length;
      }
    } catch (err) {}
    save();
    return true;
  }
  pMemo.addEventListener("paste", (e) => {
    if (!e.target.closest(".ed")) return;
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData("text/plain");
    document.execCommand("insertText", false, text);
  });
  pMemo.addEventListener("click", (e) => {
    if (performance.now() < suppressClickUntil) return;
    const tg = e.target.closest("[data-mtoggle]");
    if (tg) {
      syncFromDOM();
      const el = tg.closest(".blk");
      const b = S.memo.blocks.find((x) => x.id === el.dataset.id);
      if (!b) return;
      b.done = !b.done;
      tg.innerHTML = b.done ? IC.checkOn : '<div class="box"></div>';
      el.classList.toggle("done", b.done);
      haptic();
      save();
      return;
    }
    // 빈 곳을 누르면 마지막 줄로 (없으면 새 줄)
    if (e.target.closest(".ed") || e.target.closest("#tools")) return;
    if (e.target.closest(".blk.d")) return;
    const bl = S.memo.blocks;
    const last = bl[bl.length - 1];
    const docRect = $("#doc").getBoundingClientRect();
    const lastEl = $("#doc .blk:last-child");
    const belowLast = !lastEl || e.clientY > lastEl.getBoundingClientRect().bottom;
    if (e.clientY < docRect.top - 4) return;
    if (!bl.length) { const ph = $('#doc .blk[data-id="__ph"] .ed'); if (ph) placeCaret(ph, true); return; }
    if (!last || last.type === "d" || (belowLast && last.type !== "t" && (last.html || "").trim())) {
      const nb = newBlock("t", "");
      focusBlock(nb.id, true);
    } else if (belowLast) focusBlock(last.id, true);
  });

  // ============ 오늘 자동 선택 · 날짜 바뀜 ============
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { saveNow(); if (Sync.pending) Sync.push(); return; }
    if (Sync.user) Sync.pull();
    else if (Sync.sb) Sync.sb.auth.getSession().then(({ data }) => { if (data && data.session) { Sync.user = data.session.user; updateGear(); Sync.pull(); } });
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    goToday();
    UI.lastDay = todayKey();
    layer.innerHTML = "";
    renderTodo();
  });
  window.addEventListener("pageshow", (e) => { if (e.persisted) { goToday(); renderTodo(); } });

  // ---- 키보드: 보이는 영역에 화면을 맞춤 (스크롤을 억지로 되돌리지 않아 흔들리지 않음) ----
  let lastVVH = 0;
  function fitViewport() {
    const v = window.visualViewport;
    if (!v) return;
    const h = Math.round(v.height), top = Math.max(0, Math.round(v.offsetTop));
    const root = document.documentElement.style;
    root.setProperty("--vvh", h + "px");
    root.setProperty("--vvtop", top + "px");
    root.setProperty("--kb", Math.max(0, Math.round(window.innerHeight - h - top)) + "px");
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
    if (!rect || (!rect.top && !rect.bottom)) rect = (a.closest(".blk") || a.closest(".rowwrap") || a).getBoundingClientRect();
    const pr = page.getBoundingClientRect();
    const bottomGap = rect.bottom - (pr.bottom - 24);
    if (bottomGap > 0) page.scrollTop += bottomGap;
  }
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
  (async function init() {
    await DB.open();
    const saved = await DB.get("state");
    if (saved && Array.isArray(saved.cats)) { S = normalize(saved); saveNow(); }
    else saveNow();
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    goToday();
    UI.lastDay = todayKey();
    UI.cat = S.cats[0].id;
    renderTodo();
    renderMemo();
    setTab(0, true);
    scheduleMidnight();
    const meta = (await DB.get("sync")) || {};
    Sync.lastAt = meta.lastAt || 0;
    Sync.email = meta.email || "";
    const onboarded = await DB.get("onboarded");
    Sync.load().then((ok) => {
      updateGear();
      if (ok && Sync.user) Sync.pull();
      else if (ok && meta.user) toast("로그인이 풀렸어요. 설정에서 다시 로그인해 주세요");
      else if (ok && !onboarded && !meta.email && !pushEl) openAccount(true); // 처음 열었을 때 한 번
    });
    if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  })();

  // 테스트·검수용
  window.__app = { S: () => S, UI, Sync, openAccount, openSettings, renderTodo, renderMemo, setTab, openCatSheet, openItemMenu, openReorder, openHabitSetup, load(s) { S = normalize(s); renderTodo(); renderMemo(); } };
})();
