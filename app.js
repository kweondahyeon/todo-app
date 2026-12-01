/* TO DO 웹앱 */
(function () {
  "use strict";

  // ============ 아이콘 (Figma에서 내보낸 SVG 그대로) ============
  const IC = {
    left: '<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect width="28" height="28" rx="14" fill="white"/><rect x="0.5" y="0.5" width="27" height="27" rx="13.5" stroke="black" stroke-opacity="0.08"/><path d="M15.5 10L11.5 14L15.5 18" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" stroke="black"/></svg>',
    right: '<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect width="28" height="28" rx="14" fill="white"/><rect x="0.5" y="0.5" width="27" height="27" rx="13.5" stroke="black" stroke-opacity="0.08"/><path d="M12.5 10L16.5 14L12.5 18" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" stroke="black"/></svg>',
    chev: '<svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M8.8999 0.899902L4.8999 4.8999L0.899902 0.899902" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" stroke="#1E1E1E"/></svg>',
    checkOn: '<svg width="36" height="44" viewBox="0 0 36 44" fill="none"><path d="M6 14C6 9.58172 9.58172 6 14 6H22C26.4183 6 30 9.58172 30 14V30C30 34.4183 26.4183 38 22 38H14C9.58172 38 6 34.4183 6 30V14Z" fill="black"/><path d="M23.3332 18L15.9998 25.3333L12.6665 22" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="white"/></svg>',
    check24: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M17.3334 8L10.0001 15.3333L6.66675 12" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="black"/></svg>',
    grip: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><g opacity="0.4"><path d="M5 9H19M5 15H19" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="black"/></g></svg>',
    minus: '<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect width="28" height="28" rx="14" fill="#FF0000"/><path d="M8.16675 14H19.8334" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round" stroke="white"/></svg>',
    plus: '<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect width="28" height="28" rx="14" fill="black"/><path d="M14.0001 8.16663V14M14.0001 14V19.8333M14.0001 14H8.16675M14.0001 14H19.8334" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round" stroke="white"/></svg>',
    radioOn: '<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect width="28" height="28" rx="14" fill="black"/><path d="M8.16675 14.4167L11.9167 18.1667L19.8334 10.25" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round" stroke="white"/></svg>',
    bar: (c, o) => '<svg width="4" height="10" viewBox="0 0 4 10" fill="none"><path' + (o ? ' opacity="' + o + '"' : "") + ' d="M1 2L1 9" stroke-width="1.2" stroke="' + c + '"/></svg>',
    tool: (inner, on) => '<svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="18" fill="' + (on ? "black" : "white") + '"/>' + (on ? "" : '<rect x="0.5" y="0.5" width="35" height="35" rx="17.5" stroke="black" stroke-opacity="0.08"/>') + inner.replace(/black/g, on ? "white" : "black") + "</svg>",
  };
  const TOOLS = {
    bold: '<path d="M13 18H19C19.9283 18 20.8185 17.6313 21.4749 16.9749C22.1313 16.3185 22.5 15.4283 22.5 14.5C22.5 13.5717 22.1313 12.6815 21.4749 12.0251C20.8185 11.3687 19.9283 11 19 11H13V18ZM13 18H20C20.9283 18 21.8185 18.3687 22.4749 19.0251C23.1313 19.6815 23.5 20.5717 23.5 21.5C23.5 22.4283 23.1313 23.3185 22.4749 23.9749C21.8185 24.6313 20.9283 25 20 25H13V18Z" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" stroke="black"/>',
    check: '<path d="M23.3334 14L16.0001 21.3333L12.6667 18" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="black"/>',
    bullet: '<rect x="16.5" y="11.5" width="3" height="3" rx="1.5" fill="black"/><rect x="16.5" y="16.5" width="3" height="3" rx="1.5" fill="black"/><rect x="16.5" y="21.5" width="3" height="3" rx="1.5" fill="black"/>',
    divider: '<path d="M8 18H28" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" stroke="black" stroke-opacity="0.12"/>',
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
  // 받침 유무로 을/를
  const josa = (w) => { const c = (w || "").trim().slice(-1).charCodeAt(0); if (c >= 0xac00 && c <= 0xd7a3) return (c - 0xac00) % 28 ? "을" : "를"; return "을"; };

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
    v: 1,
    cats: [
      { id: "todo", name: "할 일", type: "check", fixed: true },
      { id: uid(), name: "몸무게", type: "number" },
      { id: uid(), name: "식단", type: "record" },
    ],
    data: {},
    memo: { blocks: [] },
  });

  let S = DEFAULT(); // 저장되는 상태
  const UI = { cat: "todo", sel: todayKey(), y: 0, m: 0, tab: 0, hiddenAt: 0 };
  let saveT = 0;
  function save() { S.updatedAt = Date.now(); clearTimeout(saveT); saveT = setTimeout(() => DB.set("state", S), 250); Sync.schedule(); }
  function saveNow() { clearTimeout(saveT); DB.set("state", S); }

  const cat = () => S.cats.find((c) => c.id === UI.cat) || S.cats[0];
  const bucket = (cid) => (S.data[cid] = S.data[cid] || {});
  const items = (cid, k) => { const b = bucket(cid); return Array.isArray(b[k]) ? b[k] : []; };
  function setItems(cid, k, arr) { const b = bucket(cid); if (arr.length) b[k] = arr; else delete b[k]; save(); }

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
    '<div class="nav"><div class="contents"><div class="seg" role="tablist"><button role="tab" class="todo" data-tab="0">TO DO</button><button role="tab" class="memo" data-tab="1">MEMO</button></div></div></div>' +
    '<div id="layer"></div>';
  const pTodo = $("#pTodo"), pMemo = $("#pMemo"), pages = $("#pages"), layer = $("#layer");

  function setTab(i, instant) {
    UI.tab = i;
    pages.style.transform = "translateX(" + -50 * i + "%)";
    $$(".seg button").forEach((b, j) => b.classList.toggle("on", j === i));
    if (document.activeElement && document.activeElement.blur && !instant) document.activeElement.blur();
  }
  $$(".seg button").forEach((b) => b.addEventListener("click", () => setTab(+b.dataset.tab)));

  // ============ TO DO 화면 ============
  function renderTodo() {
    const c = cat();
    const yy = String(UI.y).slice(-2);
    pTodo.innerHTML =
      '<div class="ctrl"><div class="ctrl-l"><span class="ym">' + yy + "年 " + (UI.m + 1) + '月</span><div class="arrows"><button class="ib28" data-act="prev" aria-label="이전 달">' + IC.left + '</button><button class="ib28" data-act="next" aria-label="다음 달">' + IC.right + "</button></div></div>" +
      '<button class="chip" data-act="cats"><span>' + esc(c.name) + "</span>" + IC.chev + "</button></div>" +
      '<div class="dates"><div class="dh"><span>일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span>토</span></div><div class="cal" id="cal"></div></div>' +
      '<div class="list" id="list"></div>';
    renderCal();
    renderList();
  }

  function cellHTML(c, k, d, selected, today) {
    const b = bucket(c.id)[k];
    let has = false, inner = "", cls = "";
    if (c.type === "record") {
      const arr = Array.isArray(b) ? b : [];
      has = arr.length > 0;
      if (has) inner = '<div class="dots">' + arr.slice(0, 10).map((it) => '<b' + (it.meal === "간식" ? ' class="o"' : "") + "></b>").join("") + "</div>";
    } else if (c.type === "check") {
      const arr = Array.isArray(b) ? b : [];
      has = arr.length > 0;
      if (has) {
        const show = arr.length >= 4 ? arr.slice(0, 2) : arr;
        inner = '<div class="pv">' + show.map((it) => {
          const done = c.type === "record" ? true : !!it.d;
          const bar = selected ? IC.bar("white", done ? 0 : 0.4) : IC.bar("black", done ? 0 : 0.4);
          return '<div class="ln">' + bar + "<i>" + esc(it.t) + "</i></div>";
        }).join("") + (arr.length >= 4 ? '<div class="more">+' + (arr.length - 2) + "</div>" : "") + "</div>";
      }
    } else if (c.type === "number") {
      has = b !== undefined && b !== null && b !== "";
      if (has) { inner = '<div class="val">' + esc(b) + "</div>"; cls = " numc"; }
    }
    return '<button class="day' + (has ? " has" : "") + (selected ? " sel" : "") + cls + '" data-day="' + k + '"><div class="num' + (today && !selected ? " today" : "") + '"><span>' + d + "</span></div>" + inner + "</button>";
  }

  function renderCal() {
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
    for (let i = 0; i < cells.length; i += 7) {
      // Figma처럼 마지막 주의 빈 칸은 테두리 없이
      html += '<div class="wk">' + cells.slice(i, i + 7).join("").replace(/day blank/g, "day blank") + "</div>";
    }
    $("#cal").innerHTML = html;
  }

  function rowHTML(c, it, idx) {
    const check = c.type === "check";
    const lead = check ? '<button class="cb" data-act="toggle" aria-label="완료">' + (it.d ? IC.checkOn : '<div class="box"></div>') + "</button>" : it.meal ? '<span class="meal">' + esc(it.meal) + "</span>" : "";
    return '<div class="rowwrap" data-id="' + it.id + '"><div class="delbg"><button class="delbtn" data-act="askdel"><span>삭제</span></button></div>' +
      '<div class="row' + (check ? "" : " nocheck") + '">' + lead + '<div class="txt" data-act="edit">' + esc(it.t) + "</div></div></div>";
  }

  function renderList() {
    const c = cat();
    const list = $("#list");
    if (!list) return;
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
      list.innerHTML = '<div class="rowwrap" data-id="__num" data-act="numedit"><div class="delbg"><button class="delbtn" data-act="askdel"><span>삭제</span></button></div><div class="row nocheck">' +
        '<div class="txt' + (has ? "" : " ph") + '">' + (has ? esc(v) : "탭하여 입력") + "</div>" + (diff ? '<span class="diff">' + diff + "</span>" : "") + "</div></div>";
      return;
    }
    const arr = items(c.id, UI.sel);
    const ph = c.type === "check" ? "탭하여 입력" : "탭하여 입력";
    list.innerHTML = arr.map((it, i) => rowHTML(c, it, i)).join("") +
      '<div class="rowwrap add" data-act="add"><div class="row' + (c.type === "check" ? "" : " nocheck") + '">' + (c.type === "check" ? '<div class="cb"><div class="box"></div></div>' : "") +
      '<div class="txt ph">' + ph + "</div></div></div>";
  }

  // ---- 입력 ----
  function startInput(rowEl, initial, onCommit, opts) {
    opts = opts || {};
    const txt = rowEl.querySelector(".txt");
    const inp = document.createElement("input");
    inp.type = "text";
    if (opts.decimal) inp.inputMode = "decimal";
    inp.enterKeyHint = opts.next ? "next" : "done";
    inp.value = initial || "";
    inp.placeholder = opts.placeholder || "";
    txt.replaceWith(inp);
    inp.focus();
    let done = false;
    const finish = (keepGoing) => {
      if (done) return;
      done = true;
      onCommit(inp.value.trim(), keepGoing);
    };
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); finish(true); }
    });
    inp.addEventListener("blur", () => finish(false));
  }

  const MEALS = ["아침", "점심", "저녁", "간식"];
  function focusAddRow() {
    const add = $("#list .rowwrap.add");
    if (!add) return;
    const c = cat();
    if (c.type === "record") {
      // 그날 적힌 끼니 중 가장 늦은 것의 다음 끼니 (없으면 아침, 간식 뒤는 간식)
      const done = items(c.id, UI.sel).map((it) => MEALS.indexOf(it.meal)).filter((i) => i >= 0);
      UI.meal = done.length ? MEALS[Math.min(Math.max.apply(null, done) + 1, 3)] : "아침";
      const chips = document.createElement("div");
      chips.className = "meals";
      chips.setAttribute("role", "radiogroup");
      chips.innerHTML = MEALS.map((m) => '<button role="radio" data-meal="' + m + '"' + (m === UI.meal ? ' class="on" aria-checked="true"' : "") + ">" + m + "</button>").join("");
      add.before(chips);
      const lab = document.createElement("span");
      lab.className = "meal";
      lab.textContent = UI.meal;
      add.querySelector(".row").prepend(lab);
      add.querySelector(".row").classList.add("rec");
      const pick = (b) => {
        if (!b) return;
        UI.meal = b.dataset.meal;
        $$("button", chips).forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b ? "true" : "false"); });
        lab.textContent = UI.meal;
      };
      keepFocusTap(chips, (e) => pick(e.target.closest("[data-meal]")));
    }
    startInput(add, "", (val, keep) => {
      if (val) {
        const arr = items(c.id, UI.sel).slice();
        arr.push(c.type === "record" ? { id: uid(), t: val, meal: UI.meal } : { id: uid(), t: val, d: false });
        setItems(c.id, UI.sel, arr);
      }
      renderCal();
      renderList();
      if (val && keep) { focusAddRow(); const a = $("#list .rowwrap.add"); a && a.scrollIntoView({ block: "nearest" }); }
    }, { placeholder: c.type === "check" ? "탭하여 입력" : "탭하여 입력", next: true });
  }

  pTodo.addEventListener("click", (e) => {
    if (performance.now() < suppressClickUntil) return;
    const t = e.target.closest("[data-act],[data-day]");
    if (!t) return;
    const c = cat();
    if (t.dataset.day) {
      UI.sel = t.dataset.day;
      renderCal();
      renderList();
      return;
    }
    const act = t.dataset.act;
    const wrap = t.closest(".rowwrap");
    if (wrap && wrap.classList.contains("open") && act !== "askdel") { closeSwipe(); return; }
    if (act === "prev" || act === "next") {
      const d = new Date(UI.y, UI.m + (act === "prev" ? -1 : 1), 1);
      UI.y = d.getFullYear(); UI.m = d.getMonth();
      // 같은 날짜로 (없는 날이면 그 달 마지막 날)
      const day = Math.min(parseKey(UI.sel).getDate(), new Date(UI.y, UI.m + 1, 0).getDate());
      UI.sel = UI.y + "-" + pad2(UI.m + 1) + "-" + pad2(day);
      renderTodo();
    } else if (act === "cats") openCatSheet();
    else if (act === "add") { if (!t.querySelector("input")) focusAddRow(); }
    else if (act === "toggle") {
      const arr = items(c.id, UI.sel).map((it) => (it.id === wrap.dataset.id ? Object.assign({}, it, { d: !it.d }) : it));
      setItems(c.id, UI.sel, arr);
      renderCal();
      renderList();
    } else if (act === "edit") {
      const id = wrap.dataset.id;
      const it = items(c.id, UI.sel).find((x) => x.id === id);
      if (!it) return;
      startInput(wrap, it.t, (val) => {
        let arr = items(c.id, UI.sel);
        arr = val ? arr.map((x) => (x.id === id ? Object.assign({}, x, { t: val }) : x)) : arr.filter((x) => x.id !== id);
        setItems(c.id, UI.sel, arr);
        renderCal();
        renderList();
      });
    } else if (act === "numedit") {
      if (t.querySelector("input")) return;
      const cur = bucket(c.id)[UI.sel];
      startInput(wrap, cur == null ? "" : String(cur), (val) => {
        const b = bucket(c.id);
        const n = val.replace(/,/g, ".");
        if (n) b[UI.sel] = n; else delete b[UI.sel];
        save();
        renderCal();
        renderList();
      }, { decimal: true, placeholder: "탭하여 입력" });
    } else if (act === "askdel") askDelete(wrap);
  });

  function askDelete(wrap) {
      const c = cat();
      const id = wrap.dataset.id;
      let name;
      if (id === "__num") name = String(bucket(c.id)[UI.sel]);
      else { const it = items(c.id, UI.sel).find((x) => x.id === id); name = it ? it.t : ""; }
      confirmDel(name, josa(name) + " 삭제할까요?", false, () => {
        if (id === "__num") { delete bucket(c.id)[UI.sel]; save(); }
        else setItems(c.id, UI.sel, items(c.id, UI.sel).filter((x) => x.id !== id));
        renderCal();
        renderList();
      }, () => closeSwipe());
  }

  function keepFocusTap(el, fn) {
    let touched = false;
    el.addEventListener("touchstart", (e) => { if (!e.target.closest("button")) return; e.preventDefault(); touched = true; fn(e); }, { passive: false });
    el.addEventListener("mousedown", (e) => { if (e.target.closest("button")) e.preventDefault(); });
    el.addEventListener("click", (e) => { if (touched) { touched = false; return; } if (e.target.closest("button")) fn(e); });
  }

  // ---- 확인 팝업 ----
  function confirmDel(name, rest, gap, onYes, onNo, yesLabel) {
    layer.innerHTML = '<div class="dim" id="dlgDim"></div><div class="dialog" role="alertdialog"><div class="dlg-msg' + (gap ? " gap4" : "") + '"><b>' + esc(name) + "</b><span>" + esc(rest) + '</span></div><div class="dlg-btns"><button class="keep">유지</button><button class="go">' + (yesLabel || "삭제") + "</button></div></div>";
    const close = () => { layer.innerHTML = ""; };
    $(".keep", layer).onclick = () => { close(); onNo && onNo(); };
    $("#dlgDim").onclick = () => { close(); onNo && onNo(); };
    $(".go", layer).onclick = () => { close(); onYes(); };
  }

  // ---- 밀어서 삭제 · 길게 누르기 · 탭 스와이프 ----
  let gesture = null;
  let suppressClickUntil = 0;
  function closeSwipe() {
    $$(".rowwrap.open").forEach((w) => { w.classList.remove("open"); const r = w.querySelector(".row"); r.style.transform = ""; setTimeout(() => w.classList.remove("swiping"), 250); });
  }

  const pager = $("#pager");
  pager.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (layer.firstChild) return;
    suppressClickUntil = 0; // 새로 누른 건 막지 않음
    const wrap = e.target.closest(".rowwrap:not(.add)");
    const inEditor = e.target.closest(".ed");
    gesture = { x: e.clientX, y: e.clientY, wrap, axis: null, dx: 0, inEditor, id: e.pointerId };
    if (e.target.closest(".ym") && UI.tab === 0) {
      gesture.lp = setTimeout(() => { if (gesture && !gesture.axis) { gesture.done = true; suppressClickUntil = performance.now() + 500; openBackupMenu(); } }, 600);
    } else if (wrap && UI.tab === 0 && !e.target.closest("input")) {
      gesture.lp = setTimeout(() => { if (gesture && !gesture.axis) { gesture.done = true; suppressClickUntil = performance.now() + 500; openItemMenu(wrap); } }, 500);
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
        if (g.wrap && UI.tab === 0 && (dx < 0 || g.wrap.classList.contains("open"))) g.mode = "row";
        else if (g.inEditor && window.getSelection && String(window.getSelection()).length) g.mode = null;
        else g.mode = "tab";
        if (g.mode === "row") { closeOthers(g.wrap); g.wrap.classList.add("swiping"); g.base = g.wrap.classList.contains("open") ? -78 : 0; }
        if (g.mode === "tab") pages.classList.add("drag");
      }
    }
    if (g.axis !== "x") return;
    g.dx = dx;
    if (g.mode === "row") {
      const x = Math.min(0, g.base + dx);
      g.wrap.querySelector(".row").style.transform = "translateX(" + x + "px)";
    } else if (g.mode === "tab") {
      let off = -UI.tab * pager.clientWidth + dx;
      off = Math.max(-pager.clientWidth - 40, Math.min(40, off));
      pages.style.transform = "translateX(" + off + "px)";
    }
  });
  function endGesture(e) {
    const g = gesture;
    if (!g || (e && e.pointerId !== g.id)) return;
    clearTimeout(g.lp);
    gesture = null;
    if (g.done) return;
    if (g.axis === "x") suppressClickUntil = performance.now() + 300;
    if (g.mode === "row") {
      const x = g.base + g.dx;
      const row = g.wrap.querySelector(".row");
      if (x < -pager.clientWidth * 0.45) { row.style.transform = "translateX(-78px)"; g.wrap.classList.add("open"); askDelete(g.wrap); }
      else if (x < -40) { row.style.transform = "translateX(-78px)"; g.wrap.classList.add("open"); }
      else { row.style.transform = ""; g.wrap.classList.remove("open"); setTimeout(() => g.wrap.classList.remove("swiping"), 250); }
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
  pager.addEventListener("pointercancel", (e) => { if (gesture && gesture.mode === "tab") { pages.classList.remove("drag"); setTab(UI.tab); } if (gesture && gesture.mode === "row") { gesture.dx = 0; } endGesture(e); });
  pager.addEventListener("contextmenu", (e) => { if (e.target.closest(".rowwrap")) e.preventDefault(); });

  // ---- 길게 누르기 메뉴 ----
  function openItemMenu(wrap) {
    const c = cat();
    const id = wrap.dataset.id;
    if (id === "__num") return;
    const r = wrap.getBoundingClientRect();
    const top = r.top + 2;
    const it = items(c.id, UI.sel).find((x) => x.id === id);
    if (!it) return;
    const acts = [];
    if (c.type === "check") acts.push(["move", "내일로 이동"]);
    acts.push(["order", "순서 변경"], ["del", "삭제"]);
    const below = top + 54 + 48 < window.innerHeight - 20;
    const actTop = below ? top + 54 : top - 62;
    layer.innerHTML = '<div class="dim" id="mDim"></div><div class="lift" style="top:' + top + 'px">' + wrap.querySelector(".row").outerHTML + "</div>" +
      '<div class="acts" style="top:' + actTop + "px;--n:" + acts.length + '">' + acts.map((a) => '<button data-m="' + a[0] + '">' + a[1] + "</button>").join("") + "</div>";
    const lift = $(".lift .row", layer);
    lift.style.transform = "";
    const close = () => { layer.innerHTML = ""; };
    $("#mDim").onclick = close;
    $$(".acts button", layer).forEach((b) => b.addEventListener("click", () => {
      const m = b.dataset.m;
      if (m === "move") {
        const d = parseKey(UI.sel); d.setDate(d.getDate() + 1);
        const nk = key(d);
        setItems(c.id, UI.sel, items(c.id, UI.sel).filter((x) => x.id !== id));
        setItems(c.id, nk, items(c.id, nk).concat([it]));
        close(); renderCal(); renderList();
        toast("내일로 옮겼어요");
      } else if (m === "order") {
        openReorder();
      } else if (m === "del") {
        close();
        confirmDel(it.t, josa(it.t) + " 삭제할까요?", false, () => { setItems(c.id, UI.sel, items(c.id, UI.sel).filter((x) => x.id !== id)); renderCal(); renderList(); });
      }
    }));
  }

  // ---- 순서 변경 ----
  function openReorder() {
    const c = cat();
    let arr = items(c.id, UI.sel).slice();
    const wraps = $$("#list .rowwrap:not(.add)");
    if (!wraps.length) { layer.innerHTML = ""; return; }
    const tops = wraps.map((w) => w.getBoundingClientRect().top + 2);
    layer.innerHTML = '<div class="dim" id="rDim"></div>' + arr.map((it, i) => '<div class="lift moving" data-i="' + i + '" style="top:' + tops[i] + 'px;touch-action:none">' + wraps[i].querySelector(".row").outerHTML + '<span class="grip">' + IC.grip + "</span></div>").join("");
    $$(".lift .row", layer).forEach((r) => (r.style.transform = ""));
    const cards = $$(".lift", layer);
    let order = arr.map((_, i) => i);
    const place = () => order.forEach((ci, pos) => { if (!cards[ci].classList.contains("dragging")) cards[ci].style.top = tops[pos] + "px"; });
    cards.forEach((card, ci) => {
      card.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        card.setPointerCapture(e.pointerId);
        card.classList.add("dragging");
        card.classList.remove("moving");
        const y0 = e.clientY, start = parseFloat(card.style.top);
        const mv = (ev) => {
          const y = start + ev.clientY - y0;
          card.style.top = y + "px";
          const center = y + 20;
          let pos = 0;
          for (let p = 0; p < tops.length; p++) if (center > tops[p] + 20 - 22) pos = p;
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
    $("#rDim").onclick = () => {
      setItems(c.id, UI.sel, order.map((i) => arr[i]));
      layer.innerHTML = "";
      renderCal();
      renderList();
    };
  }

  function toast(msg) {
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 1600);
  }

  // ============ 분류 시트 ============
  function openCatSheet() {
    layer.innerHTML = '<div class="dim" id="sDim"></div><div class="sheet" role="dialog" aria-label="분류"><div class="sheet-h"><b>분류</b><button id="sEdit">편집</button></div><div class="sheet-l">' +
      S.cats.map((c) => '<button class="sheet-r' + (c.id === UI.cat ? " on" : "") + '" data-c="' + c.id + '"><span>' + esc(c.name) + "</span>" + (c.id === UI.cat ? IC.check24 : "") + "</button>").join("") + "</div></div>";
    const chip = $(".chip");
    chip && chip.classList.add("open");
    const close = () => { layer.innerHTML = ""; chip && chip.classList.remove("open"); };
    $("#sDim").onclick = close;
    $("#sEdit").onclick = () => { close(); openCatEdit(); };
    $$(".sheet-r", layer).forEach((b) => (b.onclick = () => { UI.cat = b.dataset.c; close(); renderTodo(); }));
  }

  // ============ 분류 편집 ============
  let pushEl = null;
  function openPush(html) {
    if (pushEl) pushEl.remove();
    $$(".bottombtn").forEach((b) => b.remove());
    pushEl = document.createElement("div");
    pushEl.className = "push";
    pushEl.innerHTML = html;
    document.body.appendChild(pushEl);
    return pushEl;
  }
  function closePush() {
    if (!pushEl) return;
    const el = pushEl;
    pushEl = null;
    $$(".bottombtn").forEach((b) => b.remove());
    el.remove();
  }
  const pnav = (title, back) => '<div class="pnav"><div class="bar"><button class="ib28" id="' + back + '" aria-label="뒤로">' + IC.left + "</button><b>" + title + '</b><span style="width:28px"></span></div></div>';

  function openCatEdit() {
    const el = openPush(pnav("분류 편집", "peBack") + '<div class="elist" id="elist"></div>');
    const btn = document.createElement("button");
    btn.className = "bottombtn";
    btn.textContent = "완료";
    document.body.appendChild(btn);
    btn.onclick = () => { closePush(); renderTodo(); };
    $("#peBack", el).onclick = () => { closePush(); renderTodo(); };
    renderEditList();
  }
  function renderEditList() {
    const box = $("#elist");
    if (!box) return;
    box.innerHTML = S.cats.map((c) => '<div class="erow" data-c="' + c.id + '"><div class="l">' + (c.fixed ? '<span class="sp"></span><b>' + esc(c.name) + "</b>" : '<button data-del="' + c.id + '" aria-label="' + esc(c.name) + ' 삭제">' + IC.minus + "</button><span>" + esc(c.name) + "</span>") + '</div><span class="grip" aria-label="순서 바꾸기">' + IC.grip + "</span></div>").join("") +
      '<button class="erow addr" id="addCat" style="width:100%"><div class="l">' + IC.plus + "<span>새 분류 추가</span></div></button>";
    $$("[data-del]", box).forEach((b) => (b.onclick = () => {
      const c = S.cats.find((x) => x.id === b.dataset.del);
      const rec = S.data[c.id] || {};
      const n = Object.keys(rec).reduce((sum, k) => sum + (Array.isArray(rec[k]) ? rec[k].length : rec[k] !== "" && rec[k] != null ? 1 : 0), 0);
      confirmDel(c.name, n ? n + "개를 삭제할까요?" : "분류를 삭제할까요?", true, () => {
        S.cats = S.cats.filter((x) => x.id !== c.id);
        delete S.data[c.id];
        if (UI.cat === c.id) UI.cat = S.cats[0].id;
        save(); saveNow();
        renderEditList();
      });
    }));
    $("#addCat").onclick = openCatAdd;
    // 손잡이로 순서 바꾸기
    $$(".erow .grip", box).forEach((g) => {
      g.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        const row = g.closest(".erow");
        const rows = $$(".erow[data-c]", box);
        const h = 60;
        const startIdx = rows.indexOf(row);
        let idx = startIdx;
        g.setPointerCapture(e.pointerId);
        row.classList.add("dragging");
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
          renderEditList();
        };
        g.addEventListener("pointermove", mv);
        g.addEventListener("pointerup", up);
        g.addEventListener("pointercancel", up);
      });
    });
  }

  // ============ 새 분류 ============
  const TYPES = [
    { t: "check", name: "체크리스트", desc: "할 일과 달성 현황을 한 눈에 확인해요" },
    { t: "number", name: "숫자", desc: "날마다 숫자를 기록해요" },
    { t: "record", name: "기록", desc: "식단 등을 기입하며 개수로 확인해요" },
  ];
  function previewCell(t) {
    let inner = "", cls = "";
    if (t === "check") inner = '<div class="pv">' + [0, 0, 0.4].map((o) => '<div class="ln">' + IC.bar("black", o) + "<i>내용을 입력하세요</i></div>").join("") + "</div>";
    if (t === "number") { inner = '<div class="val">51.7</div>'; cls = " numc"; }
    if (t === "record") inner = '<div class="dots"><b></b><b></b><b></b></div>';
    return '<div class="day has' + cls + '"><div class="num"><span>1</span></div>' + inner + "</div>";
  }
  function openCatAdd() {
    let type = "check";
    const btn = document.createElement("button");
    const el = openPush(pnav("분류 편집", "paBack") +
      '<div class="form"><div class="fsec"><div class="flabel">분류명</div><label class="finput" id="fIn"><input id="cName" maxlength="20" placeholder="탭하여 입력" enterkeyhint="done"></label></div>' +
      '<div class="fsec"><div class="flabel">타입</div><div class="types" id="types"></div></div></div>');
    const drawTypes = () => {
      $("#types", el).innerHTML = TYPES.map((x) => '<button class="type" data-t="' + x.t + '"><div class="l">' + (x.t === type ? IC.radioOn : '<span class="radio"></span>') + '<div class="tt"><b>' + x.name + "</b><span>" + x.desc + "</span></div></div>" + previewCell(x.t) + "</button>").join("");
      $$(".type", el).forEach((b) => (b.onclick = () => { type = b.dataset.t; drawTypes(); }));
    };
    drawTypes();
    const inp = $("#cName", el);
    inp.addEventListener("focus", () => $("#fIn", el).classList.add("focus"));
    inp.addEventListener("blur", () => $("#fIn", el).classList.remove("focus"));
    inp.addEventListener("input", () => (btn.disabled = !inp.value.trim()));
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) inp.blur(); });
    btn.className = "bottombtn";
    btn.textContent = "완료";
    btn.disabled = true;
    document.body.appendChild(btn);
    btn.onclick = () => {
      const name = inp.value.trim();
      if (!name) return;
      const c = { id: uid(), name, type };
      S.cats.push(c);
      save(); saveNow();
      UI.cat = c.id;
      closePush();
      renderTodo();
    };
    $("#paBack", el).onclick = () => { closePush(); openCatEdit(); };
  }

  function openSetPassword() {
    const el = openPush(pnav("새 비밀번호", "spBack") + '<div class="form"><div class="fsec"><div class="flabel">새 비밀번호</div><label class="finput"><input id="spPw" type="password" autocomplete="new-password" placeholder="탭하여 입력"></label></div><div class="fsec"><div class="note">6자 이상으로 정해 주세요.</div></div></div>');
    $("#spBack", el).onclick = () => closePush();
    const btn = document.createElement("button");
    btn.className = "bottombtn"; btn.textContent = "완료"; btn.disabled = true;
    document.body.appendChild(btn);
    const ip = $("#spPw", el);
    ip.oninput = () => (btn.disabled = ip.value.length < 6);
    btn.onclick = async () => {
      btn.disabled = true;
      try { await Sync.setPassword(ip.value); closePush(); toast("비밀번호를 정했어요. 홈 화면 앱에서 로그인해 주세요"); history.replaceState(null, "", location.pathname); }
      catch (e) { btn.disabled = false; toast("저장하지 못했어요. 메일 링크를 다시 받아 주세요"); }
    };
  }

  // ============ 백업 (월 제목을 길게 누르면) ============
  const bkFile = document.createElement("input");
  bkFile.type = "file";
  bkFile.accept = "application/json,.json";
  bkFile.hidden = true;
  document.body.appendChild(bkFile);
  bkFile.onchange = () => { importBackup(bkFile.files[0]); bkFile.value = ""; };
  function openBackupMenu() {
    const r = $(".ctrl").getBoundingClientRect();
    layer.innerHTML = '<div class="dim" id="bDim"></div><div class="acts" style="top:' + (r.bottom + 12) + 'px;--n:2"><button data-b="acc">' + (Sync.user ? "동기화" : "로그인") + '</button><button data-b="reset">초기화</button><button data-b="out">백업 내보내기</button><button data-b="in">백업 불러오기</button></div>';
    const close = () => { layer.innerHTML = ""; };
    $("#bDim").onclick = close;
    $('[data-b="out"]', layer).onclick = () => { close(); exportBackup(); };
    $('[data-b="in"]', layer).onclick = () => { close(); bkFile.click(); };
    $('[data-b="acc"]', layer).onclick = () => { close(); openAccount(); };
    $('[data-b="reset"]', layer).onclick = () => { close(); askReset(); };
  }

  // 보고 있는 달의 지금 분류 내역 모두 지우기
  function askReset() {
    const c = cat();
    const pre = UI.y + "-" + pad2(UI.m + 1) + "-";
    const b = bucket(c.id);
    const keys = Object.keys(b).filter((k) => k.indexOf(pre) === 0);
    const n = keys.reduce((sum, k) => sum + (Array.isArray(b[k]) ? b[k].length : b[k] !== "" && b[k] != null ? 1 : 0), 0);
    if (!n) { toast(String(UI.y).slice(-2) + "년 " + (UI.m + 1) + "월에는 지울 " + c.name + " 내역이 없어요"); return; }
    layer.innerHTML = '<div class="dim" id="dlgDim"></div><div class="dialog" role="alertdialog"><div class="dlg-msg wrap"><p>' + String(UI.y).slice(-2) + "년 " + (UI.m + 1) + "월의 <b>" + esc(c.name) + " " + n + "개</b> 내역을 모두 삭제하시겠어요?</p></div>" +
      '<div class="dlg-btns"><button class="keep">유지</button><button class="go">삭제</button></div></div>';
    const close = () => { layer.innerHTML = ""; };
    $("#dlgDim").onclick = close;
    $(".keep", layer).onclick = close;
    $(".go", layer).onclick = () => {
      keys.forEach((k) => delete b[k]);
      save();
      close();
      renderCal();
      renderList();
    };
  }

  // ============ Supabase 로그인 · 동기화 ============
  // 폰 안 저장이 기본이고, 로그인하면 바뀔 때마다 계정에도 저장. 다른 폰에서 로그인하면 그대로 내려받음.
  const Sync = {
    cfg: window.TODO_CONFIG || {},
    sb: null, user: null, timer: 0, busy: false, pending: false, lastAt: 0,
    get ready() { return !!(this.cfg.supabaseUrl && this.cfg.supabaseAnonKey); },
    async load() {
      if (!this.ready || this.sb) return !!this.sb;
      if (!window.supabase) {
        await new Promise((res) => {
          const sc = document.createElement("script");
          sc.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js";
          sc.onload = res; sc.onerror = res;
          document.head.appendChild(sc);
        });
      }
      if (!window.supabase) return false;
      this.sb = window.supabase.createClient(this.cfg.supabaseUrl, this.cfg.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true, storageKey: "todo-auth" } });
      // 비밀번호 설정 메일의 링크로 들어오면 새 비밀번호 화면을 띄움
      this.sb.auth.onAuthStateChange((ev) => { if (ev === "PASSWORD_RECOVERY") setTimeout(openSetPassword, 0); });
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
    async push() {
      if (!this.user || this.busy) return;
      this.busy = true;
      try {
        const { error } = await this.sb.from("todo_state").upsert({ user_id: this.user.id, data: S, updated_at: new Date(S.updatedAt || Date.now()).toISOString() });
        if (error) throw error;
        this.pending = false;
        this.lastAt = Date.now();
        DB.set("sync", { lastAt: this.lastAt, user: this.user.id });
      } catch (e) {
        this.pending = true;
      } finally { this.busy = false; }
    },
    async pull(firstTime) {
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
          // 이 폰에 쓰던 기록과 계정 기록이 둘 다 있으면 고르게
          return chooseDialog("어느 기록을 쓸까요?", "계정에 저장된 기록", "이 폰 기록", () => this.adopt(remote), () => { S.updatedAt = Date.now(); this.push(); });
        }
        if (remoteAt > localAt) this.adopt(remote);
        else if (localAt > remoteAt || this.pending) await this.push();
        else DB.set("sync", { lastAt: Date.now(), user: this.user.id });
      } catch (e) { /* 인터넷이 안 되면 다음에 다시 */ }
    },
    adopt(remote) {
      S = normalize(remote);
      if (!S.cats.some((c) => c.id === UI.cat)) UI.cat = S.cats[0].id;
      saveNow();
      this.lastAt = Date.now();
      DB.set("sync", { lastAt: this.lastAt, user: this.user.id });
      if (!(document.activeElement && document.activeElement.matches && document.activeElement.matches("input,.ed"))) { renderTodo(); renderMemo(); }
    },
    here() { return location.origin + location.pathname; },
    async login(email, pw) {
      const { data, error } = await this.sb.auth.signInWithPassword({ email, password: pw });
      if (error) throw error;
      this.user = data.user;
      await this.pull(true);
    },
    async signup(email, pw) {
      const { data, error } = await this.sb.auth.signUp({ email, password: pw, options: { emailRedirectTo: this.here() } });
      if (error) throw error;
      if (data.session) { this.user = data.user; await this.pull(true); return "in"; }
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
      try { await this.sb.auth.signOut(); } catch (e) {}
      this.user = null;
      DB.set("sync", {});
    },
  };
  function hasContent(st) {
    if (!st) return false;
    const d = st.data || {};
    const any = Object.keys(d).some((c) => Object.keys(d[c] || {}).length);
    return any || !!(st.memo && st.memo.blocks && st.memo.blocks.length);
  }
  function chooseDialog(title, a, b, onA, onB) {
    layer.innerHTML = '<div class="dim"></div><div class="dialog" role="alertdialog"><div class="dlg-msg"><span>' + esc(title) + '</span></div><div class="dlg-btns col"><button class="go" data-x="a">' + esc(a) + '</button><button class="keep" data-x="b">' + esc(b) + "</button></div></div>";
    $('[data-x="a"]', layer).onclick = () => { layer.innerHTML = ""; onA(); };
    $('[data-x="b"]', layer).onclick = () => { layer.innerHTML = ""; onB(); };
  }
  window.addEventListener("online", () => { if (Sync.pending) Sync.push(); });

  function openAccount() {
    const el = openPush(pnav("계정", "acBack") + '<div class="form" id="acc"></div>');
    $("#acBack", el).onclick = () => closePush();
    const btn = document.createElement("button");
    btn.className = "bottombtn";
    document.body.appendChild(btn);
    let email = "";
    const draw = () => {
      const box = $("#acc", el);
      if (!Sync.ready) {
        box.innerHTML = '<div class="fsec"><div class="flabel">아직 연결 전이에요</div><div class="note">config.js에 Supabase 주소와 키를 넣으면 로그인할 수 있어요.</div></div>';
        btn.textContent = "닫기"; btn.disabled = false; btn.onclick = () => closePush();
        return;
      }
      if (Sync.user) {
        const last = Sync.lastAt ? new Date(Sync.lastAt) : null;
        box.innerHTML = '<div class="fsec"><div class="flabel">이메일</div><div class="finput"><span class="fval">' + esc(Sync.user.email || "") + "</span></div></div>" +
          '<div class="fsec"><div class="flabel">동기화</div><div class="note">' + (last ? "마지막 동기화 " + (last.getMonth() + 1) + "월 " + last.getDate() + "일 " + pad2(last.getHours()) + ":" + pad2(last.getMinutes()) : "아직 동기화 전이에요") + '</div><div class="note"><button class="link" id="syncNow">지금 동기화</button></div></div>';
        $("#syncNow", el).onclick = async () => { await Sync.pull(); await Sync.push(); draw(); toast("동기화했어요"); };
        btn.textContent = "로그아웃"; btn.disabled = false;
        btn.onclick = () => confirmDel(Sync.user.email || "", "에서 로그아웃할까요?", true, async () => { await Sync.logout(); draw(); }, null, "로그아웃");
        return;
      }
      box.innerHTML = '<div class="fsec"><div class="flabel">이메일</div><label class="finput"><input id="acEmail" type="email" inputmode="email" autocomplete="email" placeholder="탭하여 입력" value="' + esc(email) + '"></label></div>' +
        '<div class="fsec"><div class="flabel">비밀번호</div><label class="finput"><input id="acPw" type="password" autocomplete="current-password" placeholder="탭하여 입력"></label></div>' +
        '<div class="fsec"><div class="note">어느 폰에서 로그인해도 같은 기록이 보여요.</div><div class="note"><button class="link" id="acForgot">비밀번호가 없거나 잊었어요</button></div></div>';
      const ie = $("#acEmail", el), ip = $("#acPw", el);
      const valid = () => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(ie.value.trim()) && ip.value.length >= 6;
      btn.textContent = "로그인"; btn.disabled = !valid();
      ie.oninput = ip.oninput = () => { email = ie.value.trim(); btn.disabled = !valid(); };
      const busy = (t) => { btn.disabled = true; btn.textContent = t; };
      const idle = () => { btn.disabled = !valid(); btn.textContent = "로그인"; };
      $("#acForgot", el).onclick = async () => {
        email = ie.value.trim();
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { toast("이메일을 먼저 입력해 주세요"); ie.focus(); return; }
        try { await Sync.resetMail(email); info(email + " 로 메일을 보냈어요. 메일의 링크를 누르면 새 비밀번호를 정할 수 있어요. 정한 뒤 이 앱에서 로그인해 주세요."); }
        catch (e) { toast("보내지 못했어요. 잠시 뒤 다시 해 주세요"); }
      };
      btn.onclick = async () => {
        email = ie.value.trim();
        const pw = ip.value;
        busy("확인 중…");
        try { await Sync.login(email, pw); toast("로그인했어요"); draw(); return; }
        catch (e) {
          const msg = String((e && e.message) || "");
          idle();
          if (/confirm/i.test(msg)) { info("메일함에서 가입 확인 링크를 먼저 눌러 주세요. 누른 뒤 여기서 다시 로그인하면 돼요."); return; }
          chooseDialog("처음이면 가입하고, 비밀번호가 다르면 다시 입력해 주세요", "이 비밀번호로 가입", "다시 입력", async () => {
            busy("가입 중…");
            try {
              const r = await Sync.signup(email, pw);
              idle();
              if (r === "in") { toast("가입하고 로그인했어요"); draw(); }
              else if (r === "exists") info("이미 있는 계정이에요. 비밀번호가 기억 안 나면 '비밀번호가 없거나 잊었어요'를 눌러 주세요.");
              else info(email + " 로 확인 메일을 보냈어요. 메일의 링크를 누른 뒤 여기서 다시 로그인해 주세요.");
            } catch (e2) { idle(); toast(/password/i.test(String(e2.message)) ? "비밀번호를 6자 이상으로 정해 주세요" : "가입하지 못했어요. 잠시 뒤 다시 해 주세요"); }
          }, () => ip.focus());
        }
      };
    };
    const info = (t) => {
      layer.innerHTML = '<div class="dim" id="dlgDim"></div><div class="dialog" role="alertdialog"><div class="dlg-msg wrap"><p>' + esc(t) + '</p></div><div class="dlg-btns"><button class="go">확인</button></div></div>';
      const close = () => { layer.innerHTML = ""; };
      $("#dlgDim").onclick = close; $(".go", layer).onclick = close;
    };
    draw();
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
      confirmDel("지금 기록", "을 백업으로 바꿀까요?", false, () => {
        S = normalize(data);
        UI.cat = S.cats[0].id;
        save(); saveNow();
        renderTodo();
        renderMemo();
        toast("불러왔어요");
      }, null, "바꾸기");
    };
    r.readAsText(file);
  }
  function normalize(d) {
    const s = DEFAULT();
    s.cats = d.cats.length ? d.cats : s.cats;
    if (!s.cats.some((c) => c.fixed)) s.cats[0].fixed = true;
    s.data = d.data || {};
    s.memo = d.memo && Array.isArray(d.memo.blocks) ? d.memo : { blocks: [] };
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
      ["bold", "check", "bullet", "divider"].map((k) => '<button data-tool="' + k + '" aria-label="' + { bold: "굵게", check: "체크리스트", bullet: "구분점", divider: "구분선" }[k] + '">' + IC.tool(TOOLS[k], false) + "</button>").join("") +
      '</div><div class="doc" id="doc"></div>';
    drawDoc();
    keepFocusTap($("#tools"), (e) => { const b = e.target.closest("[data-tool]"); if (b) tool(b.dataset.tool); });
  }
  function blkHTML(b, prevType) {
    // Figma 간격: 글 → 체크리스트 8, 그 밖에 종류가 바뀌면 16, 같은 종류끼리는 0
    const tb = (x) => x === "t" || x === "b";
    const chg = !prevType || prevType === b.type || (tb(prevType) && tb(b.type)) ? "" : prevType === "t" && b.type === "c" ? " g8" : " g16";
    if (b.type === "d") return '<div class="blk d' + chg + '" data-id="' + b.id + '"><hr></div>';
    const ed = '<div class="ed" contenteditable="true" data-ph="' + (b.ph || "") + '">' + SAFE(b.html || "") + "</div>";
    if (b.type === "c") return '<div class="blk c' + chg + '" data-id="' + b.id + '"><button class="cb" data-mtoggle aria-label="완료">' + (b.done ? IC.checkOn : '<div class="box"></div>') + "</button>" + ed + "</div>";
    return '<div class="blk ' + b.type + chg + '" data-id="' + b.id + '">' + ed + "</div>";
  }
  function drawDoc() {
    const doc = $("#doc");
    const bl = S.memo.blocks;
    doc.innerHTML = bl.map((b, i) => blkHTML(b, i ? bl[i - 1].type : null)).join("");
  }
  function syncFromDOM() {
    const doc = $("#doc");
    if (!doc) return;
    S.memo.blocks = $$(".blk", doc).map((el) => {
      const id = el.dataset.id;
      const old = S.memo.blocks.find((x) => x.id === id) || {};
      const type = el.classList.contains("c") ? "c" : el.classList.contains("b") ? "b" : el.classList.contains("d") ? "d" : "t";
      const ed = el.querySelector(".ed");
      const html = ed ? SAFE(ed.innerHTML).replace(/<br>$/, "") : "";
      return { id, type, html, done: type === "c" ? !!old.done : undefined };
    });
    save();
  }
  let memoT = 0;
  pMemo.addEventListener("input", () => { clearTimeout(memoT); memoT = setTimeout(syncFromDOM, 300); });

  function caretBlock() {
    const s = window.getSelection();
    if (!s || !s.rangeCount) return null;
    const n = s.anchorNode;
    const el = n && (n.nodeType === 1 ? n : n.parentElement);
    return el ? el.closest(".blk") : null;
  }
  function placeCaret(ed, atEnd) {
    ed.focus();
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
    // 체크리스트 · 구분점: 지금 줄을 바꾸거나, 같은 종류면 일반 글로 되돌림
    const target = k === "check" ? "c" : "b";
    syncFromDOM();
    if (!blk) { const b = newBlock(target, ""); focusBlock(b.id, true); return; }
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
    if (bb && bb.dataset.on !== String(on)) { bb.dataset.on = String(on); bb.innerHTML = IC.tool(TOOLS.bold, on); }
  }
  document.addEventListener("selectionchange", () => { if (UI.tab === 1) updateTools(); });

  pMemo.addEventListener("beforeinput", (e) => {
    const blk = e.target.closest && e.target.closest(".blk");
    if (!blk) return;
    const b = S.memo.blocks.find((x) => x.id === blk.dataset.id);
    const ed = blk.querySelector(".ed");
    if (e.inputType === "insertParagraph" || (e.inputType === "insertLineBreak" && blk.classList.contains("c"))) {
      e.preventDefault();
      syncFromDOM();
      const cur = S.memo.blocks.find((x) => x.id === blk.dataset.id);
      const empty = !ed.textContent.trim();
      if (empty && (cur.type === "c" || cur.type === "b")) { cur.type = "t"; drawDoc(); focusBlock(cur.id, true); save(); return; }
      // 커서 뒤 내용을 다음 줄로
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
  // iOS 사파리는 빈 줄에서 beforeinput을 안 보내는 경우가 있어 keydown에서도 처리
  pMemo.addEventListener("keydown", (e) => {
    if (e.key !== "Backspace" || e.isComposing) return;
    const blk = e.target.closest && e.target.closest(".blk");
    if (blk && backAtStart(blk)) e.preventDefault();
  });
  // 줄 맨 앞에서 지우기: 체크리스트·구분점 → 일반 글, 빈 일반 글 → 윗줄과 합치기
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
    {
      const b = { id: blk.dataset.id };
      syncFromDOM();
      const bl = S.memo.blocks;
      const i = bl.findIndex((x) => x.id === b.id);
      const cur = bl[i];
      if (cur.type === "c" || cur.type === "b") { cur.type = "t"; delete cur.done; drawDoc(); focusBlock(cur.id, false); save(); return true; }
      if (i === 0) return true;
      let prev = bl[i - 1];
      if (prev.type === "d") { bl.splice(i - 1, 1); drawDoc(); focusBlock(cur.id, false); save(); return true; }
      const keepLen = prev.html.length;
      prev.html = (prev.html || "") + (cur.html || "");
      bl.splice(i, 1);
      drawDoc();
      const ped = $('#doc .blk[data-id="' + prev.id + '"] .ed');
      // 이전 줄의 원래 끝에 커서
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
      const b = S.memo.blocks.find((x) => x.id === tg.closest(".blk").dataset.id);
      b.done = !b.done;
      tg.innerHTML = b.done ? IC.checkOn : '<div class="box"></div>';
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
    if (!last || last.type === "d" || (belowLast && last.type !== "t" && (last.html || "").trim())) {
      const nb = newBlock("t", "");
      focusBlock(nb.id, true);
    } else if (belowLast) focusBlock(last.id, true);
  });

  // ============ 오늘 자동 선택 · 날짜 바뀜 ============
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { UI.hiddenAt = Date.now(); saveNow(); if (Sync.pending) Sync.push(); return; }
    if (Sync.user) Sync.pull();
    // 다시 열면 오늘 날짜로 (잠깐 다녀온 경우는 그대로, 날짜가 바뀌었으면 항상)
    {
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      goToday();
      UI.lastDay = todayKey();
      layer.innerHTML = "";
      renderTodo();
    }
  });
  window.addEventListener("pageshow", (e) => { if (e.persisted) { goToday(); renderTodo(); } });
  // 키보드가 올라오면 보이는 영역 높이에 화면을 맞춤 → 메모가 길어도 끝까지 위아래로 스크롤됨
  function fitViewport() {
    const v = window.visualViewport;
    if (!v) return;
    const h = Math.round(v.height);
    document.documentElement.style.setProperty("--vvh", h + "px");
    if (window.scrollY || document.documentElement.scrollTop || v.offsetTop) window.scrollTo(0, 0);
    // 키보드가 막 올라왔을 때만 입력 줄로 맞춤 (스크롤 중에 끌어당기지 않게)
    if (h < lastVVH - 80) keepCaretVisible();
    lastVVH = h;
  }
  let lastVVH = window.visualViewport ? Math.round(visualViewport.height) : 0;
  function keepCaretVisible() {
    const a = document.activeElement;
    if (!a || !a.closest) return;
    const isEd = a.classList && a.classList.contains("ed");
    if (!isEd && a.tagName !== "INPUT" && a.tagName !== "TEXTAREA") return;
    const page = a.closest(".page");
    if (!page) return;
    let rect = null;
    if (isEd) {
      const s = window.getSelection();
      if (s && s.rangeCount) { const rs = s.getRangeAt(0).getClientRects(); if (rs.length) rect = rs[rs.length - 1]; }
    }
    if (!rect || (!rect.top && !rect.bottom)) rect = (a.closest(".blk") || a.closest(".rowwrap") || a).getBoundingClientRect();
    const pr = page.getBoundingClientRect();
    const navB = $(".nav") ? $(".nav").getBoundingClientRect().bottom : pr.top;
    const bottomGap = rect.bottom - (pr.bottom - 24);
    const topGap = rect.top - (navB + 12);
    if (bottomGap > 0) page.scrollTop += bottomGap;
    else if (topGap < 0) page.scrollTop += topGap;
  }
  if (window.visualViewport) {
    visualViewport.addEventListener("resize", fitViewport);
    visualViewport.addEventListener("scroll", () => { if (visualViewport.offsetTop) window.scrollTo(0, 0); });
    fitViewport();
  }
  pMemo.addEventListener("input", () => requestAnimationFrame(keepCaretVisible));
  pMemo.addEventListener("focusin", () => setTimeout(keepCaretVisible, 350));
  pTodo.addEventListener("focusin", () => setTimeout(keepCaretVisible, 350));

  // 홈 화면 아이콘: 폰에 있는 실제 글꼴(타이틀 年·月과 같은 글꼴)로 日을 그려서 씀
  function makeTouchIcon() {
    try {
      const N = 180, c = document.createElement("canvas");
      c.width = c.height = N;
      const g = c.getContext("2d");
      const bg = g.createRadialGradient(N / 2, 0, 0, N / 2, 0, N * 1.15);
      bg.addColorStop(0, "#2a2a2c"); bg.addColorStop(0.45, "#121213"); bg.addColorStop(1, "#000");
      g.fillStyle = bg; g.fillRect(0, 0, N, N);
      g.fillStyle = "rgba(255,255,255,.10)"; g.fillRect(0, 0, N, 0.6);
      g.font = '700 ' + Math.round(N * 0.586) + 'px -apple-system, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
      g.textAlign = "center"; g.textBaseline = "middle";
      const m = g.measureText("日");
      const asc = m.actualBoundingBoxAscent || N * 0.25, desc = m.actualBoundingBoxDescent || N * 0.25;
      const y = N / 2 + (asc - desc) / 2 + 1; // 정중앙에서 1px 아래
      const tg = g.createLinearGradient(0, y - asc, 0, y + desc);
      tg.addColorStop(0.15, "#ffffff"); tg.addColorStop(0.6, "#e6e6e6"); tg.addColorStop(0.95, "#c9c9c9");
      g.shadowColor = "rgba(0,0,0,.55)"; g.shadowBlur = 3.2; g.shadowOffsetY = 1.8;
      g.fillStyle = tg; g.fillText("日", N / 2, y);
      const link = document.querySelector('link[rel="apple-touch-icon"]');
      if (link) link.href = c.toDataURL("image/png");
    } catch (e) {}
  }
  makeTouchIcon();

  function scheduleMidnight() {
    const n = new Date();
    const next = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, 0, 0, 5);
    setTimeout(() => {
      const wasToday = UI.sel === UI.lastDay;
      UI.lastDay = todayKey();
      if (wasToday && !document.activeElement.matches("input,.ed")) { goToday(); renderTodo(); }
      else renderCal();
      scheduleMidnight();
    }, next - n);
  }
  window.addEventListener("pagehide", saveNow);

  // ============ 시작 ============
  (async function init() {
    await DB.open();
    const saved = await DB.get("state");
    if (saved && Array.isArray(saved.cats)) S = normalize(saved);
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
    Sync.load().then((ok) => { if (ok && Sync.user) Sync.pull(); });
    if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  })();

  // 테스트·검수용 (화면 상태 재현)
  window.__app = { S: () => S, UI, Sync, openAccount, openBackupMenu, renderTodo, renderMemo, setTab, openCatSheet, openCatEdit, openCatAdd, openItemMenu, openReorder, confirmDel, load(s) { S = normalize(s); renderTodo(); renderMemo(); } };
})();
