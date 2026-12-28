/* صوتيات — مكتبة الشيوخ + بحث في أرشيف الإنترنت */
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const SECTIONS = APP_DATA.sections;
  const LS_TAB = "sw.tab2", LS_DL = "sw.dl", LS_DLMETA = "sw.dlmeta", LS_LAST = "sw.last",
        LS_POS = "sw.pos.", LS_OPEN = "sw.open", LS_Q = "sw.q";

  const AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(v) { return String(v).replace(/[0-9]/g, (d) => AR[+d]); }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function safeJSON(s) { try { return JSON.parse(s); } catch (e) { return null; } }
  function fmtSize(b) {
    if (!b) return "٠";
    if (b >= 1e9) return ar((b / 1e9).toFixed(2)).replace(".", "٫") + " جيجا";
    if (b >= 1e6) return ar(Math.round(b / 1e6)) + " ميجا";
    return ar(Math.round(b / 1e3)) + " كيلو";
  }
  function fmtDur(s) {
    s = Math.max(0, Math.round(s || 0));
    const h = Math.floor(s / 3600), m = Math.round((s % 3600) / 60);
    return h ? ar(h) + " س " + ar(m) + " د" : ar(m) + " د";
  }
  function fmtTime(s) {
    s = Math.max(0, Math.floor(s || 0));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
    const p = (n) => (n < 10 ? "0" + n : "" + n);
    return ar(h ? h + ":" + p(m) + ":" + p(ss) : m + ":" + p(ss));
  }
  function parseLen(l) {
    if (l == null) return 0;
    if (typeof l === "number") return l;
    const s = String(l).trim();
    if (s.indexOf(":") > -1) { const p = s.split(":").map(Number); return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1]; }
    const n = parseFloat(s); return isFinite(n) ? n : 0;
  }

  /* ---------- الشيوخ (مجلد لكل شيخ) ---------- */
  const LS_CUSTOM = "sw.custom";
  function getCustom() { return safeJSON(localStorage.getItem(LS_CUSTOM)) || []; }
  function saveCustom(list) { localStorage.setItem(LS_CUSTOM, JSON.stringify(list)); }
  const EPINDEX = new Map();
  function buildSheikhs() {
    const arr = [];
    SECTIONS.forEach((s) => {
      let g = arr.find((x) => x.name === s.sheikh);
      if (!g) { g = { key: "sh" + arr.length, name: s.sheikh, series: [] }; arr.push(g); }
      g.series.push(s);
    });
    getCustom().forEach((c) => arr.push({ key: c.key, name: c.name, series: c.series, custom: true }));
    arr.forEach((g) => g.series.forEach((s) => s.episodes.forEach((e) => EPINDEX.set(e.id, { ep: e, sec: s }))));
    return arr;
  }
  let SHEIKHS = buildSheikhs();

  const state = {
    tab: localStorage.getItem(LS_TAB) || SHEIKHS[0].key,
    open: safeJSON(localStorage.getItem(LS_OPEN)) || {},
    ep: null, sec: null,
    dl: safeJSON(localStorage.getItem(LS_DL)) || {},
    dlMeta: safeJSON(localStorage.getItem(LS_DLMETA)) || {},
    blobUrl: null, blobEpId: null, dragging: false, busy: {},
    search: { q: "", loading: false, error: "", groups: null, mode: "free", topic: "" },
  };

  /* ---------- تخزين الصوت (Cache API) ---------- */
  const AUDIO_CACHE = "sawtiyat-audio-v1";
  function aCache() { return caches.open(AUDIO_CACHE); }
  async function storeGet(url) { try { const c = await aCache(); return await c.match(url); } catch (e) { return null; } }
  async function storePut(url, blob) {
    const c = await aCache();
    await c.put(url, new Response(blob, { headers: { "content-type": "audio/mpeg", "content-length": String(blob.size) } }));
  }
  async function storeDel(url) { const c = await aCache(); await c.delete(url); }
  async function storeUrls() { try { const c = await aCache(); return (await c.keys()).map((r) => r.url); } catch (e) { return []; } }
  function saveDl() { localStorage.setItem(LS_DL, JSON.stringify(state.dl)); }
  function saveDlMeta() { localStorage.setItem(LS_DLMETA, JSON.stringify(state.dlMeta)); }
  function dlCount() { return Object.keys(state.dl).length; }
  function dlBytes() { return Object.keys(state.dl).reduce((a, k) => a + (state.dl[k].size || 0), 0); }

  /* ---------- تأكيد ---------- */
  let confirmCb = null;
  function ask(title, body, okLabel, cb, inputValue) {
    $("#sheetTitle").textContent = title;
    $("#sheetBody").textContent = body;
    $("#sheetOk").textContent = okLabel || "أيوه";
    const inp = $("#sheetInput");
    if (inputValue === undefined || inputValue === null) { inp.hidden = true; inp.value = ""; }
    else { inp.hidden = false; inp.value = inputValue; }
    $("#sheet").hidden = false; confirmCb = cb;
  }
  $("#sheetCancel").addEventListener("click", () => { $("#sheet").hidden = true; confirmCb = null; });
  $("#sheetOk").addEventListener("click", () => {
    const cb = confirmCb, val = $("#sheetInput").hidden ? null : $("#sheetInput").value.trim();
    $("#sheet").hidden = true; confirmCb = null;
    if (cb) cb(val);
  });

  /* ---------- التابات ---------- */
  function renderTabs() {
    const nav = $("#tabs");
    nav.innerHTML = "";
    SHEIKHS.forEach((g) => {
      const b = document.createElement("button");
      b.className = "tab" + (state.tab === g.key ? " active" : "");
      b.dataset.tab = g.key; b.textContent = g.name.replace("الشيخ ", "").replace("د. ", "");
      nav.appendChild(b);
    });
    const s = document.createElement("button");
    s.className = "tab" + (state.tab === "search" ? " active" : "");
    s.dataset.tab = "search"; s.textContent = "بحث";
    nav.appendChild(s);
  }
  $("#tabs").addEventListener("click", (e) => {
    const b = e.target.closest(".tab"); if (!b) return;
    state.tab = b.dataset.tab;
    localStorage.setItem(LS_TAB, state.tab);
    renderTabs(); renderMain();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- عرض المكتبة ---------- */
  function seriesKey(s) { return s.key; }

  function renderMain() {
    const isSearch = state.tab === "search";
    $("#library").hidden = isSearch;
    $("#searchPane").hidden = !isSearch;
    if (isSearch) { renderSearchPane(); return; }
    const g = SHEIKHS.find((x) => x.key === state.tab) || SHEIKHS[0];
    const total = g.series.reduce((a, s) => a + s.episodes.length, 0);
    const size = g.series.reduce((a, s) => a + (s.streamOnly ? 0 : s.totalSize), 0);
    const pods = g.series.filter((s) => s.streamOnly).length;
    $("#sheikhCard").innerHTML =
      '<div class="sheikh-head"><span class="sheikh-avatar">' + esc(g.name.replace(/^(د\.|الشيخ)\s*/, "").charAt(0)) + "</span>" +
      "<div><h2>" + esc(g.name) + "</h2><div class=\"meta\">" + ar(g.series.length) + " سلسلة · " + ar(total) + " حلقة · " + fmtSize(size) + (pods ? " · " + ar(pods) + " بودكاست من النت" : "") + "</div></div>" +
      (g.custom ? '<button id="delSheikh" class="link-btn" style="margin-inline-start:auto">امسح الشيخ</button>' : "") + "</div>";
    if (g.custom) $("#delSheikh").addEventListener("click", () => deleteSheikh(g));
    const wrap = $("#seriesWrap");
    wrap.innerHTML = "";
    g.series.forEach((s, i) => {
      const isOpen = state.open[seriesKey(s)] !== undefined ? state.open[seriesKey(s)] : i === 0;
      wrap.appendChild(seriesCard(s, isOpen));
    });
  }

  function seriesCard(s, isOpen) {
    const card = document.createElement("section");
    card.className = "series-card" + (s.streamOnly ? " stream" : "");
    const stream = !!s.streamOnly;
    const done = s.episodes.filter((e) => state.dl[e.id]).length;
    const top = document.createElement("div");
    top.className = "series-top";
    top.innerHTML =
      '<div class="txt"><div class="name">' + esc(s.series) + (stream ? ' <span class="net-tag">من النت</span>' : "") + "</div>" +
      '<div class="meta">' + ar(s.episodes.length) + " حلقة · " + (stream ? (s.latest ? "آخر حلقة " + esc(s.latest) : "من النت") : fmtSize(s.totalSize)) + (done ? " · متحمّل " + ar(done) : "") + "</div>" +
      '<div class="src">المصدر: ' + esc(s.itemTitle) + ' — <a href="' + esc(s.sourceUrl) + '" target="_blank" rel="noopener">' + (stream ? "صفحة البودكاست" : "صفحة المصدر على archive.org") + "</a></div>" +
      (stream ? '<div class="lic">' + esc(s.note || "بيتشغّل من النت مباشرة — مفيش تحميل أوفلاين.") + "</div>" : '<div class="lic">الترخيص المكتوب على صفحة المصدر: ' + esc(s.license) + "</div>") + "</div>" +
      '<button class="toggle" aria-label="فتح/قفل السلسلة">' + (isOpen ? "▴" : "▾") + "</button>";
    top.querySelector(".toggle").addEventListener("click", () => {
      state.open[seriesKey(s)] = !isOpen;
      localStorage.setItem(LS_OPEN, JSON.stringify(state.open));
      renderMain();
    });
    card.appendChild(top);
    if (isOpen) {
      const body = document.createElement("div");
      body.className = "series-body";
      const acts = document.createElement("div");
      acts.className = "series-actions";
      if (stream) {
        acts.innerHTML = "<span>بيتشغّل من النت مباشرة</span><span>مفيش تحميل أوفلاين</span>";
      } else {
        acts.innerHTML = "<span>" + (done === s.episodes.length ? "السلسلة كلها متحمّلة ✓" : "متحمّل " + ar(done) + " من " + ar(s.episodes.length)) + "</span>";
        const dlAll = document.createElement("button");
        dlAll.className = "ghost-btn";
        dlAll.textContent = done === s.episodes.length ? "متكاملة" : "نزّل السلسلة";
        dlAll.disabled = done === s.episodes.length;
        dlAll.addEventListener("click", () => downloadSeries(s));
        acts.appendChild(dlAll);
      }
      body.appendChild(acts);
      const ul = document.createElement("ul");
      ul.className = "list";
      s.episodes.forEach((ep) => ul.appendChild(epRow(ep, s)));
      body.appendChild(ul);
      card.appendChild(body);
    }
    return card;
  }

  function epRow(ep, s) {
    const li = document.createElement("li");
    const stream = !!(s && s.streamOnly);
    const saved = state.dl[ep.id], busy = state.busy[ep.id];
    li.className = "ep" + (state.ep && state.ep.id === ep.id ? " playing" : "") + (!saved && !navigator.onLine ? " offline-only" : "");
    const main = document.createElement("button");
    main.className = "ep-main";
    main.innerHTML =
      '<span class="ep-num">' + ar(ep.n) + "</span>" +
      '<span class="ep-body"><span class="ep-title">' + esc(ep.title) + "</span>" +
      '<span class="ep-meta">' + fmtDur(ep.dur) + " · " + fmtSize(ep.size) +
      (stream ? (navigator.onLine ? "" : ' · <span class="net-inline">محتاجة نت</span>') : (saved ? ' · <span class="done">محفوظة على الموبايل</span>' : (navigator.onLine ? "" : " · محتاجة نت"))) + "</span></span>";
    main.addEventListener("click", () => playEp(ep.id, true));
    li.appendChild(main);
    if (stream) {
      const badge = document.createElement("span");
      badge.className = "ep-net";
      badge.textContent = "▶";
      li.appendChild(badge);
      return li;
    }
    const dl = document.createElement("button");
    dl.className = "ep-dl" + (saved ? " done" : busy ? " busy" : "");
    if (busy) dl.innerHTML = '<span>جاري التحميل</span><span class="dl-size">' + ar(Math.round((busy.got / busy.total) * 100)) + "٪</span>";
    else if (saved) { dl.innerHTML = "<span>محفوظة ✓</span>"; dl.addEventListener("click", () => removeEp(ep)); }
    else { dl.innerHTML = '<span>نزّل</span><span class="dl-size">' + fmtSize(ep.size) + "</span>"; dl.addEventListener("click", () => startDownload(ep)); }
    li.appendChild(dl);
    return li;
  }

  function renderStorage() {
    const n = dlCount(), b = dlBytes();
    $("#storageText").textContent = n ? "محمّل على الموبايل: " + ar(n) + " حلقة · " + fmtSize(b) : "مفيش حلقات متحمّلة";
    $("#clearAll").hidden = !n;
  }
  function renderNet() { $("#netBadge").hidden = navigator.onLine; renderMain(); if (state.tab === "search") renderSearchPane(); }

  /* ---------- المشغل ---------- */
  const audio = $("#audio");
  let lastSave = 0;
  

  function savedPos(id) { const p = safeJSON(localStorage.getItem(LS_POS + id)); return p && typeof p.t === "number" ? p : null; }

  function updateNow() {
    if (!state.ep) return;
    const saved = state.dl[state.ep.id];
    $("#nowTitle").textContent = state.ep.title;
    $("#nowSub").textContent = state.sec.sheikh + " · " + state.sec.series + (saved ? " · من الموبايل" : " · من النت");
  }

  function note(msg) { const el = $("#playerNote"); el.textContent = msg; el.hidden = false; }

  async function playEp(id, autoplay) {
    const found = EPINDEX.get(id);
    if (!found) return;
    const { ep, sec } = found;
    state.ep = ep; state.sec = sec;
    localStorage.setItem(LS_LAST, id);
    updateNow();
    const stored = state.dl[id] ? await storeGet(ep.url) : null;
    let src;
    if (stored) {
      if (state.blobEpId !== id) {
        if (state.blobUrl) URL.revokeObjectURL(state.blobUrl);
        state.blobUrl = URL.createObjectURL(await stored.blob());
        state.blobEpId = id;
      }
      src = state.blobUrl;
    } else {
      if (state.blobUrl) { URL.revokeObjectURL(state.blobUrl); state.blobUrl = null; state.blobEpId = null; }
      if (!navigator.onLine) { note("الحلقة دي مش متحمّلة، والنت مقفول. نزّلها الأول وانت على النت."); renderMain(); return; }
      src = ep.url;
    }
    $("#playerNote").hidden = true;
    audio.src = src; audio.load();
    renderMain();
    if (state.tab === "search") markPlayingInSearch();
    const pos = savedPos(id);
    audio.addEventListener("loadedmetadata", () => {
      if (pos && pos.t > 3 && (!audio.duration || pos.t < audio.duration - 5)) { try { audio.currentTime = pos.t; } catch (e) {} }
      if (autoplay) audio.play().catch(() => note("دوس ▶ للتشغيل."));
    }, { once: true });
  }

  function togglePlay() {
    if (!state.ep) {
      const g = SHEIKHS.find((x) => x.key === state.tab);
      const first = g && g.series[0] && g.series[0].episodes[0];
      if (first) playEp(first.id, true);
      return;
    }
    if (audio.paused) { if (!audio.src) { playEp(state.ep.id, true); return; } audio.play().catch(() => note("مش قادر يشغّل الحلقة دي.")); }
    else audio.pause();
  }
  function step(dir) {
    if (!state.ep || !state.sec) return;
    const list = state.sec.episodes, i = list.findIndex((e) => e.id === state.ep.id), j = i + dir;
    if (j >= 0 && j < list.length) playEp(list[j].id, true);
  }

  audio.addEventListener("play", () => { $("#play").textContent = "⏸"; });
  audio.addEventListener("pause", () => { $("#play").textContent = "▶"; });
  audio.addEventListener("loadedmetadata", () => { $("#tDur").textContent = fmtTime(audio.duration); });
  audio.addEventListener("timeupdate", () => {
    if (!state.ep) return;
    const d = audio.duration || state.ep.dur || 0;
    if (!state.dragging) {
      const pct = d ? (audio.currentTime / d) * 100 : 0;
      $("#seek").value = Math.round(pct * 10); setSeekVisual(pct);
      $("#tCur").textContent = fmtTime(audio.currentTime);
      $("#tDur").textContent = fmtTime(d);
    }
    const now = Date.now();
    if (now - lastSave > 2000) { lastSave = now; localStorage.setItem(LS_POS + state.ep.id, JSON.stringify({ t: audio.currentTime, d: audio.duration || 0, at: now })); }
  });
  audio.addEventListener("ended", () => { if (state.ep) localStorage.removeItem(LS_POS + state.ep.id); step(1); });
  audio.addEventListener("error", () => { if (state.ep) note("الحلقة مش راضية تشتغل. جرّب تمسحها وتنزّلها تاني."); });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && state.ep && audio.currentTime)
      localStorage.setItem(LS_POS + state.ep.id, JSON.stringify({ t: audio.currentTime, d: audio.duration || 0, at: Date.now() }));
  });

  function setSeekVisual(pct) {
    pct = Math.max(0, Math.min(100, pct));
    $("#seekFill").style.width = pct + "%";
    $("#seekThumb").style.right = "calc(9px + " + (pct / 100) + " * (100% - 18px))";
  }
  const seek = $("#seek");
  seek.addEventListener("input", () => {
    state.dragging = true;
    const d = audio.duration || (state.ep && state.ep.dur) || 0;
    const pct = (seek.value / 1000) * 100;
    $("#tCur").textContent = fmtTime((seek.value / 1000) * d);
    setSeekVisual(pct);
  });
  seek.addEventListener("change", () => {
    const d = audio.duration || (state.ep && state.ep.dur) || 0;
    if (d) audio.currentTime = (seek.value / 1000) * d;
    state.dragging = false;
  });
  $("#play").addEventListener("click", togglePlay);
  $("#back15").addEventListener("click", () => { audio.currentTime = Math.max(0, audio.currentTime - 15); });
  $("#fwd15").addEventListener("click", () => { audio.currentTime = Math.min(audio.duration || 1e9, audio.currentTime + 15); });
  $("#prev").addEventListener("click", () => step(-1));
  $("#next").addEventListener("click", () => step(1));

  /* ---------- تحميل ---------- */
  async function downloadEp(ep) {
    if (state.dl[ep.id] || state.busy[ep.id]) return;
    state.busy[ep.id] = { got: 0, total: ep.size || 1 };
    renderMain();
    try {
      const resp = await fetch(ep.url, { mode: "cors" });
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      const total = +(resp.headers.get("content-length") || 0) || ep.size;
      state.busy[ep.id].total = total;
      const chunks = []; let got = 0;
      if (resp.body && resp.body.getReader) {
        const reader = resp.body.getReader();
        for (;;) { const { done, value } = await reader.read(); if (done) break; chunks.push(value); got += value.length; state.busy[ep.id].got = got; if (got % 1048576 < 65536) renderMain(); }
      } else { const buf = new Uint8Array(await (await resp.blob()).arrayBuffer()); chunks.push(buf); got = buf.length; }
      const blob = new Blob(chunks, { type: "audio/mpeg" });
      await storePut(ep.url, blob);
      state.dl[ep.id] = { size: blob.size, ts: Date.now() };
      state.dlMeta[ep.id] = { title: ep.title, url: ep.url, sheikh: state.sec ? state.sec.sheikh : "", series: state.sec ? state.sec.series : "" };
      saveDl(); saveDlMeta();
    } catch (e) {
      note("التحميل وقف: " + (e && e.message ? e.message : "خطأ في الشبكة") + ". جرّب تاني وانت على نت.");
    } finally { delete state.busy[ep.id]; renderMain(); renderStorage(); }
  }
  function startDownload(ep) { if (!navigator.onLine) { note("التحميل محتاج نت."); return; } downloadEp(ep); }
  function downloadSeries(s) {
    const missing = s.episodes.filter((e) => !state.dl[e.id]);
    if (!missing.length) return;
    const bytes = missing.reduce((a, e) => a + e.size, 0);
    if (!navigator.onLine) { note("التحميل محتاج نت."); return; }
    ask("تنزيل السلسلة", "هنزّل " + ar(missing.length) + " حلقة بحجم " + fmtSize(bytes) + " تقريبًا. تحب نكمّل؟", "نزّل", async () => {
      state.sec = s;
      for (const ep of missing) await downloadEp(ep);
    });
  }
  function removeEp(ep) {
    ask("مسح الحلقة", "هتمسح «" + ep.title + "» (" + fmtSize(ep.size) + ") من الموبايل؟", "امسح", async () => {
      await storeDel(ep.url);
      delete state.dl[ep.id]; delete state.dlMeta[ep.id];
      saveDl(); saveDlMeta();
      if (state.ep && state.ep.id === ep.id && state.blobEpId === ep.id) { if (state.blobUrl) URL.revokeObjectURL(state.blobUrl); state.blobUrl = null; state.blobEpId = null; }
      renderMain(); renderStorage();
    });
  }
  $("#clearAll").addEventListener("click", () => {
    ask("مسح كل التحميلات", "هتمسح " + ar(dlCount()) + " حلقة (" + fmtSize(dlBytes()) + ") من الموبايل.", "امسح الكل", async () => {
      const c = await aCache(); const reqs = await c.keys();
      for (const r of reqs) await c.delete(r);
      state.dl = {}; state.dlMeta = {}; saveDl(); saveDlMeta();
      if (state.blobUrl) { URL.revokeObjectURL(state.blobUrl); state.blobUrl = null; state.blobEpId = null; }
      renderMain(); renderStorage();
    });
  });

  /* ---------- البحث في أرشيف الإنترنت ---------- */
  const SUGGESTIONS = ["السيرة النبوية", "قصص الأنبياء", "عمر بن الخطاب", "خالد بن الوليد", "قصص الصحابة", "خطب الجمعة"];
  const API = "https://archive.org/advancedsearch.php";
  const hasArabic = (s) => /[\u0600-\u06FF]/.test(String(s || ""));

  function renderSearchPane() {
    const chips = $("#chips");
    if (!chips.dataset.done) {
      chips.innerHTML = "";
      SUGGESTIONS.forEach((s) => {
        const b = document.createElement("button");
        b.className = "chip"; b.type = "button"; b.textContent = s;
        b.addEventListener("click", () => { $("#searchInput").value = s; runSearch(s); });
        chips.appendChild(b);
      });
      chips.dataset.done = "1";
    }
    if (!$("#searchInput").value) $("#searchInput").value = state.search.q || localStorage.getItem(LS_Q) || "";
    renderSearchResults();
  }

  function setStatus(txt) {
    const el = $("#searchStatus");
    el.textContent = txt || "";
    el.hidden = !txt;
  }

  function normalizeAr(s) {
    return String(s == null ? "" : s)
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")
      .replace(/\u0649/g, "\u064A").replace(/\u0629/g, "\u0647")
      .replace(/[\u0624\u0626]/g, "\u0621").toLowerCase();
  }
  function qTokens(q) { return normalizeAr(q).split(/[^\p{L}\p{N}]+/u).filter((t) => t.length >= 3); }
  function arr(v) { return Array.isArray(v) ? v.join(" ") : (v || ""); }
  function scoreItem(d, toks) {
    const t = normalizeAr(arr(d.title)), s = normalizeAr(arr(d.subject)), c = normalizeAr(arr(d.creator));
    let sc = 0;
    toks.forEach((k) => { if (t.indexOf(k) > -1) sc += 3; if (s.indexOf(k) > -1) sc += 2; if (c.indexOf(k) > -1) sc += 3; });
    return sc;
  }
  async function apiSearch(qstr, rows) {
    const p = new URLSearchParams();
    p.set("q", qstr);
    ["identifier", "title", "creator", "licenseurl", "downloads", "item_size", "subject"].forEach((f) => p.append("fl[]", f));
    p.set("rows", String(rows || 60)); p.set("page", "1"); p.set("output", "json"); p.set("sort[]", "-downloads");
    const r = await fetch(API + "?" + p.toString(), { mode: "cors" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const j = await r.json();
    return (j.response && j.response.docs) || [];
  }

  async function runSearch(q) {
    q = (q || "").trim();
    if (!q) return;
    state.search.q = q; localStorage.setItem(LS_Q, q);
    state.search.loading = true; state.search.error = ""; state.search.groups = null;
    setStatus(state.search.mode === "sheikh" ? "بندوّر على حلقات الشيخ في أرشيف الإنترنت..." : "بندوّر في أرشيف الإنترنت...");
    renderSearchResults();
    try {
      const toks = qTokens(q);
      const clean = q.replace(/[:"\\()\[\]{}^~*?|!]/g, " ").replace(/\s+/g, " ").trim();
      let docs;
      if (state.search.mode === "sheikh") {
        const topic = state.search.topic || "";
        let query = 'mediatype:audio AND creator:("' + clean + '")';
        if (topic) query += ' AND (title:("' + topic + '") OR subject:("' + topic + '"))';
        docs = await apiSearch(query, 60);
        docs = docs.filter((d) => scoreItem(d, toks) > 0 && (d.item_size || 0) > 1e6);
      } else {
        const query = 'mediatype:audio AND (title:("' + clean + '") OR subject:("' + clean + '") OR creator:("' + clean + '"))';
        docs = await apiSearch(query, 60);
        docs = docs.filter((d) => hasArabic(d.title) && (d.item_size || 0) > 1e6);
      }
      docs = docs.map((d) => ({ d: d, sc: scoreItem(d, toks) })).filter((x) => x.sc > 0);
      docs.sort((x, y) => (y.sc - x.sc) || ((y.d.downloads || 0) - (x.d.downloads || 0)));
      const groups = new Map();
      docs.forEach((x) => {
        const d = x.d;
        let who = arr(d.creator).trim();
        if (!who || !hasArabic(who)) who = "نتايج تانية";
        if (!groups.has(who)) groups.set(who, []);
        groups.get(who).push(d);
      });
      state.search.groups = Array.from(groups.entries()).map(([who, items]) => ({ who, items }))
        .sort((x, y) => y.items.length - x.items.length);
      state.search.total = docs.length;
    } catch (e) {
      state.search.error = "البحث مش راضي يشتغل (" + (e && e.message ? e.message : "خطأ") + "). اتأكد من النت وجرّب تاني.";
    } finally {
      state.search.loading = false;
      setStatus(state.search.error || (state.search.groups && state.search.groups.length === 0 ? "مفيش نتايج للبحث ده. جرّب كلمات تانية." : ""));
      renderSearchResults();
    }
  }

  function renderSearchResults() {
    const box = $("#searchResults");
    box.innerHTML = "";
    if (state.search.loading) { box.innerHTML = '<p class="search-status">لحظة...</p>'; return; }
    if (!state.search.groups) return;
    const total = state.search.total || 0;
    if (total) {
      const head = document.createElement("p");
      head.className = "search-note";
      head.textContent = ar(total) + " نتيجة في " + ar(state.search.groups.length) + " مجموعة.";
      box.appendChild(head);
    }
    state.search.groups.forEach((g) => {
      const sec = document.createElement("div");
      sec.className = "res-group";
      const h = document.createElement("h3");
      h.textContent = g.who + " (" + ar(g.items.length) + ")";
      if (g.who !== "نتايج تانية") {
        const add = document.createElement("button");
        add.className = "link-btn add-sheikh";
        add.textContent = "ضيف «" + g.who.replace(/^(الشيخ|فضيلة الشيخ|د\.|الدكتور)\s*/, "") + "»";
        add.addEventListener("click", () => addSheikh(g.who, g.items));
        h.appendChild(add);
      }
      sec.appendChild(h);
      g.items.forEach((d) => sec.appendChild(resItem(d)));
      box.appendChild(sec);
    });
  }

  async function addSheikh(name, items) {
    const list = items.slice(0, 8);
    const suggested = (state.search.q || "").trim() || name;
    ask("زوّد شيخ", "هنعمل مجلد فيه " + ar(list.length) + " عنصر من أرشيف الإنترنت ونجيب ملفاته الصوتية. اسم المجلد زي ما تحبه:", "ضيف", async (folderName) => {
      const name = (folderName || suggested).trim() || suggested;
      setStatus("بنجهّز مجلد " + name + "...");
      const series = [];
      for (let i = 0; i < list.length; i++) {
        setStatus("بنجهّز " + ar(i + 1) + " من " + ar(list.length) + "...");
        const s = await buildSeriesFromItem(list[i], name);
        if (s) series.push(s);
      }
      if (!series.length) { setStatus("مفيش ملفات صوت صالحة في النتايج دي."); return; }
      const custom = getCustom();
      const key = "c" + Date.now().toString(36);
      custom.push({ key: key, name: name, series: series, addedAt: Date.now() });
      saveCustom(custom);
      SHEIKHS = buildSheikhs();
      state.tab = key; localStorage.setItem(LS_TAB, key);
      state.open[series[0].key] = true;
      localStorage.setItem(LS_OPEN, JSON.stringify(state.open));
      renderTabs(); renderMain();
      setStatus("");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, suggested);
  }

  async function buildSeriesFromItem(d, sheikhName) {
    try {
      const r = await fetch("https://archive.org/metadata/" + encodeURIComponent(d.identifier), { mode: "cors" });
      if (!r.ok) return null;
      const j = await r.json();
      const files = pickFiles(j.files || []);
      if (!files.length) return null;
      const title = d.title || d.identifier;
      const eps = files.slice(0, 60).map((f, i) => ({
        id: "c:" + d.identifier + ":" + f.name, n: i + 1,
        title: String(f.name).replace(/\.(mp3|ogg|m4a)$/i, "").replace(/[_]+/g, " ").replace(/\s+/g, " ").trim(),
        url: "https://archive.org/download/" + encodeURIComponent(d.identifier) + "/" + encodeURIComponent(f.name),
        size: +(f.size || 0), dur: parseLen(f.length),
      }));
      return {
        key: "it:" + d.identifier, series: title, sheikh: sheikhName,
        itemTitle: title, sourceUrl: "https://archive.org/details/" + encodeURIComponent(d.identifier),
        license: d.licenseurl ? "مذكور على صفحة المصدر" : "مفيش ترخيص مكتوب على العنصر",
        licenseUrl: d.licenseurl || "", episodes: eps, totalSize: eps.reduce((x, e) => x + e.size, 0),
      };
    } catch (e) { return null; }
  }

  function pickFiles(all) {
    const audio = all.filter((f) => /\.(mp3|ogg|m4a)$/i.test(f.name || ""));
    const pref = audio.filter((f) => /VBR MP3|64Kbps MP3/i.test(f.format || ""));
    const pool = pref.length ? pref : audio;
    const best = {};
    pool.forEach((f) => {
      const key = (f.name || "").replace(/\.(mp3|ogg|m4a)$/i, "").replace(/\s+/g, " ").trim();
      if (!best[key]) best[key] = f;
    });
    let files = Object.keys(best).map((k) => best[k]);
    files = files.filter((f) => { const L = parseLen(f.length); return L >= 60 && L <= 5 * 3600; });
    files.sort((x, y) => String(x.name).localeCompare(String(y.name), "ar"));
    return files;
  }

  function deleteSheikh(g) {
    ask("مسح الشيخ", "هتمسح مجلد «" + g.name + "» من التطبيق. الحلقات المحمّلة تفضل على الموبايل لحد ما تمسحها.", "امسح", () => {
      saveCustom(getCustom().filter((c) => c.key !== g.key));
      SHEIKHS = buildSheikhs();
      state.tab = SHEIKHS[0].key; localStorage.setItem(LS_TAB, state.tab);
      renderTabs(); renderMain(); renderStorage();
    });
  }

  function resItem(d) {
    const wrap = document.createElement("div");
    const row = document.createElement("div");
    row.className = "res-item";
    const lic = d.licenseurl ? "" : ' · <span class="warn">من غير ترخيص مكتوب</span>';
    row.innerHTML =
      '<button class="open"><div class="t">' + esc(d.title || d.identifier) + "</div>" +
      '<div class="m">' + fmtSize(d.item_size || 0) + " · " + ar(d.downloads || 0) + " تحميل" + lic + "</div></button>" +
      '<button class="go">افتح</button>';
    wrap.appendChild(row);
    row.querySelector(".open").addEventListener("click", () => openItem(d, wrap));
    row.querySelector(".go").addEventListener("click", () => openItem(d, wrap));
    return wrap;
  }

  async function openItem(d, wrap) {
    if (wrap.querySelector(".res-files")) { wrap.querySelector(".res-files").remove(); return; }
    const holder = document.createElement("div");
    holder.className = "res-files";
    holder.innerHTML = '<div class="more">بنجيب الملفات...</div>';
    wrap.appendChild(holder);
    try {
      const r = await fetch("https://archive.org/metadata/" + encodeURIComponent(d.identifier), { mode: "cors" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const j = await r.json();
      const files = pickFiles(j.files || []);
      if (!files.length) { holder.innerHTML = '<div class="more">مفيش ملفات صوت صالحة في العنصر ده.</div>'; return; }
      const shown = files.slice(0, 60);
      const who = Array.isArray(d.creator) ? d.creator.join("، ") : (d.creator || "نتايج تانية");
      const sec = { key: "search:" + d.identifier, sheikh: who, series: d.title || d.identifier, episodes: [] };
      holder.innerHTML = "";
      shown.forEach((f, i) => {
        const ep = {
          id: "s:" + d.identifier + ":" + f.name, n: i + 1,
          title: String(f.name).replace(/\.(mp3|ogg|m4a)$/i, "").replace(/[_]+/g, " ").replace(/\s+/g, " ").trim(),
          url: "https://archive.org/download/" + encodeURIComponent(d.identifier) + "/" + encodeURIComponent(f.name),
          size: +(f.size || 0), dur: parseLen(f.length),
        };
        sec.episodes.push(ep);
        EPINDEX.set(ep.id, { ep: ep, sec: sec });
        const rf = document.createElement("div");
        rf.className = "rf";
        rf.innerHTML = '<span class="n">' + ar(i + 1) + "</span><span class=\"tt\">" + esc(ep.title) + '</span><span class="mm">' + fmtDur(ep.dur) + "</span>";
        const pl = document.createElement("button");
        pl.className = "pl"; pl.textContent = "▶"; pl.setAttribute("aria-label", "شغّل");
        pl.addEventListener("click", () => { playEp(ep.id, true); markPlayingInSearch(); });
        rf.appendChild(pl);
        holder.appendChild(rf);
      });
      if (files.length > shown.length) {
        const more = document.createElement("div");
        more.className = "more";
        more.textContent = "بيظهر أول " + ar(shown.length) + " ملف من " + ar(files.length);
        holder.appendChild(more);
      }
      state.search.openItem = d.identifier;
    } catch (e) {
      holder.innerHTML = '<div class="more">مش قادر يجيب ملفات العنصر ده.</div>';
    }
  }

  function markPlayingInSearch() {
    document.querySelectorAll("#searchResults .rf").forEach((el) => el.classList.remove("playing"));
  }

  $("#searchForm").addEventListener("submit", (e) => { e.preventDefault(); runSearch($("#searchInput").value); });
  $("#addSheikhBtn").addEventListener("click", () => {
    state.search.mode = state.search.mode === "sheikh" ? "free" : "sheikh";
    const on = state.search.mode === "sheikh";
    $("#addSheikhBtn").textContent = on ? "✕ إلغاء وضع الشيخ" : "＋ زوّد شيخ";
    $("#topicSel").hidden = !on;
    $("#modeHint").hidden = !on;
    $("#searchInput").placeholder = on ? "اسم الشيخ (مثال: الشعراوي، الحويني...)" : "اكتب: السيرة النبوية، قصة يوسف، عمر بن الخطاب...";
    $("#searchInput").value = "";
    $("#searchResults").innerHTML = "";
    setStatus("");
    $("#searchInput").focus();
  });
  $("#topicSel").addEventListener("change", () => {
    state.search.topic = $("#topicSel").value;
    if ($("#searchInput").value.trim()) runSearch($("#searchInput").value);
  });

  /* ---------- تشغيل ---------- */
  async function boot() {
    try {
      const urls = await storeUrls();
      const found = {};
      const byUrl = {};
      SECTIONS.forEach((s) => s.episodes.forEach((e) => { byUrl[e.url] = e; }));
      urls.forEach((u) => {
        if (byUrl[u]) found[byUrl[u].id] = { size: byUrl[u].size, ts: Date.now() };
      });
      Object.keys(state.dlMeta).forEach((id) => {
        const m = state.dlMeta[id];
        if (urls.indexOf(m.url) >= 0) found[id] = { size: m.size || state.dl[id] && state.dl[id].size || 0, ts: Date.now() };
      });
      state.dl = found; saveDl();
    } catch (e) {}

    SHEIKHS = buildSheikhs();
    if (!SHEIKHS.find((x) => x.key === state.tab)) state.tab = SHEIKHS[0].key;
    renderTabs(); renderMain(); renderStorage(); renderNet();

    const last = localStorage.getItem(LS_LAST);
    if (last && EPINDEX.has(last)) {
      await playEp(last, false);
      const p = savedPos(last);
      note(p ? "واقف عند " + fmtTime(p.t) + " — دوس ▶ نكمّل" : "دوس ▶ نكمّل");
    }
    if (state.tab === "search" && state.search.q) runSearch(state.search.q);
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  window.__app = { state: state, playEp: playEp, downloadEp: downloadEp, runSearch: runSearch, audio: audio, sections: SECTIONS, sheikhs: SHEIKHS };
  boot();
})();
