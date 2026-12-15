/* صوتيات — مشغل صوت بسيط مع تحميل أوفلاين */
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const SECTIONS = APP_DATA.sections;
  const LS_TAB = "sw.tab", LS_DL = "sw.dl", LS_LAST = "sw.last", LS_POS = "sw.pos.";

  const state = {
    section: localStorage.getItem(LS_TAB) || SECTIONS[0].key,
    ep: null,
    sec: null,
    dl: safeJSON(localStorage.getItem(LS_DL)) || {},
    blobUrl: null,
    blobEpId: null,
    dragging: false,
    busy: {}, // epId -> {got,total}
  };

  function safeJSON(s) { try { return JSON.parse(s); } catch (e) { return null; } }

  /* ---------- أرقام عربية وتنسيق ---------- */
  const AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(v) { return String(v).replace(/[0-9]/g, (d) => AR[+d]); }
  function fmtSize(b) {
    if (!b) return "٠";
    if (b >= 1e9) return ar((b / 1e9).toFixed(2)).replace(".", "٫") + " جيجا";
    if (b >= 1e6) return ar(Math.round(b / 1e6)) + " ميجا";
    return ar(Math.round(b / 1e3)) + " كيلو";
  }
  function fmtDur(s) {
    s = Math.max(0, Math.round(s || 0));
    const h = Math.floor(s / 3600), m = Math.round((s % 3600) / 60);
    if (h) return ar(h) + " س " + ar(m) + " د";
    return ar(m) + " د";
  }
  function fmtTime(s) {
    s = Math.max(0, Math.floor(s || 0));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
    const p = (n) => (n < 10 ? "0" + n : "" + n);
    return ar(h ? h + ":" + p(m) + ":" + p(ss) : m + ":" + p(ss));
  }

  /* ---------- تخزين الصوت (Cache API) ---------- */
  const AUDIO_CACHE = "sawtiyat-audio-v1";
  function aCache() { return caches.open(AUDIO_CACHE); }
  async function storeHas(url) {
    try { const c = await aCache(); return !!(await c.match(url)); } catch (e) { return false; }
  }
  async function storeGet(url) {
    try { const c = await aCache(); return await c.match(url); } catch (e) { return null; }
  }
  async function storePut(url, blob) {
    const c = await aCache();
    await c.put(url, new Response(blob, { headers: { "content-type": "audio/mpeg", "content-length": String(blob.size) } }));
  }
  async function storeDel(url) {
    const c = await aCache();
    await c.delete(url);
  }
  async function storeUrls() {
    try { const c = await aCache(); const reqs = await c.keys(); return reqs.map((r) => r.url); } catch (e) { return []; }
  }
  function saveDl() { localStorage.setItem(LS_DL, JSON.stringify(state.dl)); }

  function dlCount() { return Object.keys(state.dl).length; }
  function dlBytes() { return Object.keys(state.dl).reduce((a, k) => a + (state.dl[k].size || 0), 0); }

  /* ---------- تأكيد ---------- */
  let confirmCb = null;
  function ask(title, body, okLabel, cb) {
    $("#sheetTitle").textContent = title;
    $("#sheetBody").textContent = body;
    $("#sheetOk").textContent = okLabel || "أيوه";
    $("#sheet").hidden = false;
    confirmCb = cb;
  }
  $("#sheetCancel").addEventListener("click", () => { $("#sheet").hidden = true; confirmCb = null; });
  $("#sheetOk").addEventListener("click", () => {
    const cb = confirmCb; $("#sheet").hidden = true; confirmCb = null;
    if (cb) cb();
  });

  /* ---------- عرض ---------- */
  function secByKey(k) { return SECTIONS.find((s) => s.key === k) || SECTIONS[0]; }

  function renderTabs() {
    document.querySelectorAll(".tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === state.section);
      b.setAttribute("aria-selected", b.dataset.tab === state.section ? "true" : "false");
    });
  }

  function renderSeries() {
    const s = secByKey(state.section);
    const doneHere = s.episodes.filter((e) => state.dl[e.id]).length;
    $("#seriesCard").innerHTML =
      '<div class="sheikh">' + esc(s.sheikh) + "</div>" +
      '<div class="meta">' + esc(s.series) + " · " + ar(s.episodes.length) + " حلقة · " + fmtSize(s.totalSize) +
      (doneHere ? " · متحمّل منها " + ar(doneHere) : "") + "</div>" +
      '<div class="src">المصدر: ' + esc(s.itemTitle) + ' — <a href="' + esc(s.sourceUrl) + '" target="_blank" rel="noopener">صفحة المصدر على archive.org</a></div>' +
      '<div class="lic">الترخيص المكتوب على صفحة المصدر: ' + esc(s.license) +
      ' — <a href="' + esc(s.licenseUrl) + '" target="_blank" rel="noopener">نص الترخيص</a></div>';
  }

  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

  function renderList() {
    const s = secByKey(state.section);
    const online = navigator.onLine;
    const ul = $("#epList");
    ul.innerHTML = "";
    s.episodes.forEach((ep) => {
      const li = document.createElement("li");
      const saved = state.dl[ep.id];
      const busy = state.busy[ep.id];
      li.className = "ep" + (state.ep && state.ep.id === ep.id ? " playing" : "") +
        (!saved && !online ? " offline-only" : "");
      li.dataset.id = ep.id;

      const main = document.createElement("button");
      main.className = "ep-main";
      main.innerHTML =
        '<span class="ep-num">' + ar(ep.n) + "</span>" +
        '<span class="ep-body"><span class="ep-title">' + esc(ep.title) + "</span>" +
        '<span class="ep-meta">' + fmtDur(ep.dur) + " · " + fmtSize(ep.size) +
        (saved ? ' · <span class="done">محفوظة على الموبايل</span>' : (online ? "" : " · محتاجة نت")) +
        "</span></span>";
      main.addEventListener("click", () => playEp(ep.id, true));

      const dl = document.createElement("button");
      dl.className = "ep-dl" + (saved ? " done" : busy ? " busy" : "");
      if (busy) {
        dl.innerHTML = '<span>جاري التحميل</span><span class="dl-size">' + ar(Math.round((busy.got / busy.total) * 100)) + "٪</span>";
      } else if (saved) {
        dl.innerHTML = "<span>محفوظة ✓</span>";
        dl.title = "امسح الحلقة من الموبايل";
        dl.addEventListener("click", () => removeEp(ep));
      } else {
        dl.innerHTML = '<span>نزّل</span><span class="dl-size">' + fmtSize(ep.size) + "</span>";
        dl.addEventListener("click", () => startDownload(ep));
      }
      li.appendChild(main);
      li.appendChild(dl);
      ul.appendChild(li);
    });
    $("#listCount").textContent = ar(s.episodes.length) + " حلقة";
    const done = s.episodes.filter((e) => state.dl[e.id]).length;
    $("#dlSection").textContent = done === s.episodes.length ? "القسم كله متحمّل ✓" : "نزّل القسم كله";
    $("#dlSection").disabled = done === s.episodes.length;
    $("#tailNote").textContent = "الصوتيات من archive.org وكل رابط متحقَّق منه قبل ما يتحط هنا. الأسماء والترخيص مكتوبين فوق.";
  }

  function renderStorage() {
    const n = dlCount(), b = dlBytes();
    if (!n) {
      $("#storageText").textContent = "مفيش حلقات متحمّلة";
      $("#clearAll").hidden = true;
    } else {
      $("#storageText").textContent = "محمّل على الموبايل: " + ar(n) + " حلقة · " + fmtSize(b);
      $("#clearAll").hidden = false;
    }
  }

  function renderNet() {
    const online = navigator.onLine;
    $("#netBadge").hidden = online;
    renderList();
  }

  /* ---------- المشغل ---------- */
  const audio = $("#audio");
  let lastSave = 0;

  function epById(id) {
    for (const s of SECTIONS) {
      const e = s.episodes.find((x) => x.id === id);
      if (e) return { ep: e, sec: s };
    }
    return null;
  }
  function savedPos(id) {
    const p = safeJSON(localStorage.getItem(LS_POS + id));
    return p && typeof p.t === "number" ? p : null;
  }

  function updateNow() {
    const ep = state.ep;
    if (!ep) return;
    const saved = state.dl[ep.id];
    $("#nowTitle").textContent = ep.title;
    $("#nowSub").textContent = state.sec.sheikh + " · " + state.sec.series + (saved ? " · من الموبايل" : " · من النت");
  }

  async function playEp(id, autoplay) {
    const found = epById(id);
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
      if (!navigator.onLine) {
        note("الحلقة دي مش متحمّلة، والنت مقفول. نزّلها الأول وانت على النت.");
        renderList();
        return;
      }
      src = ep.url;
    }
    $("#playerNote").hidden = true;
    audio.src = src;
    audio.load();
    renderList();

    const pos = savedPos(id);
    const onMeta = () => {
      if (pos && pos.t > 3 && (!audio.duration || pos.t < audio.duration - 5)) {
        try { audio.currentTime = pos.t; } catch (e) {}
      }
      if (autoplay) audio.play().catch(() => note("دوس ▶ للتشغيل."));
    };
    audio.addEventListener("loadedmetadata", onMeta, { once: true });
  }

  function note(msg) {
    const el = $("#playerNote");
    el.textContent = msg;
    el.hidden = false;
  }

  function togglePlay() {
    if (!state.ep) {
      const first = secByKey(state.section).episodes[0];
      if (first) playEp(first.id, true);
      return;
    }
    if (audio.paused) {
      if (!audio.src) { playEp(state.ep.id, true); return; }
      audio.play().catch(() => note("مش قادر يشغّل الحلقة دي."));
    } else {
      audio.pause();
    }
  }

  function step(dir) {
    if (!state.ep) return;
    const list = state.sec.episodes;
    const i = list.findIndex((e) => e.id === state.ep.id);
    const j = i + dir;
    if (j >= 0 && j < list.length) playEp(list[j].id, true);
  }

  audio.addEventListener("play", () => { $("#play").textContent = "⏸"; });
  audio.addEventListener("pause", () => { $("#play").textContent = "▶"; });
  audio.addEventListener("timeupdate", () => {
    if (!state.ep) return;
    if (!state.dragging) {
      const d = audio.duration || state.ep.dur || 0;
      const pct = d ? (audio.currentTime / d) * 100 : 0;
      $("#seek").value = Math.round(pct * 10);
      setSeekVisual(pct);
      $("#tCur").textContent = fmtTime(audio.currentTime);
      $("#tDur").textContent = fmtTime(d);
    }
    const now = Date.now();
    if (now - lastSave > 2000) {
      lastSave = now;
      localStorage.setItem(LS_POS + state.ep.id, JSON.stringify({ t: audio.currentTime, d: audio.duration || 0, at: now }));
    }
  });
  audio.addEventListener("loadedmetadata", () => {
    $("#tDur").textContent = fmtTime(audio.duration);
  });
  audio.addEventListener("ended", () => {
    if (state.ep) localStorage.removeItem(LS_POS + state.ep.id);
    step(1);
  });
  audio.addEventListener("error", () => {
    if (state.ep) note("الحلقة مش راضية تشتغل. جرّب تمسحها وتنزّلها تاني.");
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && state.ep && audio.currentTime) {
      localStorage.setItem(LS_POS + state.ep.id, JSON.stringify({ t: audio.currentTime, d: audio.duration || 0, at: Date.now() }));
    }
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
    if (state.dl[ep.id]) return;
    if (state.busy[ep.id]) return;
    state.busy[ep.id] = { got: 0, total: ep.size || 1 };
    renderList();
    try {
      const resp = await fetch(ep.url, { mode: "cors" });
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      const total = +(resp.headers.get("content-length") || 0) || ep.size;
      state.busy[ep.id].total = total;
      const chunks = [];
      let got = 0;
      if (resp.body && resp.body.getReader) {
        const reader = resp.body.getReader();
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          got += value.length;
          state.busy[ep.id].got = got;
          if (got % 1048576 < 65536) renderList();
        }
      } else {
        const buf = new Uint8Array(await (await resp.blob()).arrayBuffer());
        chunks.push(buf);
        got = buf.length;
      }
      const blob = new Blob(chunks, { type: "audio/mpeg" });
      await storePut(ep.url, blob);
      state.dl[ep.id] = { size: blob.size, ts: Date.now() };
      saveDl();
    } catch (e) {
      note("التحميل وقف: " + (e && e.message ? e.message : "خطأ في الشبكة") + ". جرّب تاني وانت على نت.");
    } finally {
      delete state.busy[ep.id];
      renderList(); renderStorage(); renderSeries();
    }
  }

  function startDownload(ep) {
    if (!navigator.onLine) { note("التحميل محتاج نت."); return; }
    downloadEp(ep);
  }

  function removeEp(ep) {
    ask("مسح الحلقة", "هتمسح «" + ep.title + "» (" + fmtSize(ep.size) + ") من الموبايل؟ تقدر تنزّلها تاني في أي وقت.", "امسح", async () => {
      await storeDel(ep.url);
      delete state.dl[ep.id];
      saveDl();
      if (state.ep && state.ep.id === ep.id && state.blobEpId === ep.id) {
        if (state.blobUrl) URL.revokeObjectURL(state.blobUrl);
        state.blobUrl = null; state.blobEpId = null;
      }
      renderList(); renderStorage(); renderSeries();
    });
  }

  $("#dlSection").addEventListener("click", () => {
    const s = secByKey(state.section);
    const missing = s.episodes.filter((e) => !state.dl[e.id]);
    if (!missing.length) return;
    const bytes = missing.reduce((a, e) => a + e.size, 0);
    if (!navigator.onLine) { note("التحميل محتاج نت."); return; }
    ask("تنزيل القسم", "هنزّل " + ar(missing.length) + " حلقة بحجم " + fmtSize(bytes) + " تقريبًا. تحب نكمّل؟", "نزّل", async () => {
      for (const ep of missing) await downloadEp(ep);
    });
  });

  $("#clearAll").addEventListener("click", () => {
    ask("مسح كل التحميلات", "هتمسح " + ar(dlCount()) + " حلقة (" + fmtSize(dlBytes()) + ") من الموبايل. الصوتيات نفسها تفضل على المصدر.", "امسح الكل", async () => {
      const c = await aCache();
      const reqs = await c.keys();
      for (const r of reqs) await c.delete(r);
      state.dl = {}; saveDl();
      if (state.blobUrl) { URL.revokeObjectURL(state.blobUrl); state.blobUrl = null; state.blobEpId = null; }
      renderList(); renderStorage(); renderSeries();
    });
  });

  /* ---------- تابات ---------- */
  $("#tabs").addEventListener("click", (e) => {
    const b = e.target.closest(".tab");
    if (!b) return;
    state.section = b.dataset.tab;
    localStorage.setItem(LS_TAB, state.section);
    renderTabs(); renderSeries(); renderList();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("online", renderNet);
  window.addEventListener("offline", renderNet);

  /* ---------- تشغيل ---------- */
  async function boot() {
    // نظّف فهرس التحميلات من أي حلقة مش موجودة فعلاً في التخزين
    try {
      // التخزين هو مصدر الحقيقة: بنعيد بناء فهرس التحميلات من الكاش نفسه
      const urls = await storeUrls();
      const found = {};
      SECTIONS.forEach((s) => s.episodes.forEach((e) => { if (urls.indexOf(e.url) >= 0) found[e.id] = { size: e.size, ts: Date.now() }; }));
      if (Object.keys(found).length || urls.length === 0) {
        state.dl = found; saveDl();
      }
    } catch (e) {}

    renderTabs(); renderSeries(); renderList(); renderStorage(); renderNet();

    // رجّع آخر حلقة كانت شغالة، واقفة، عند نفس المكان
    const last = localStorage.getItem(LS_LAST);
    if (last && epById(last)) {
      await playEp(last, false);
      const p = savedPos(last);
      if (p) note("واقف عند " + fmtTime(p.t) + " — دوس ▶ نكمّل");
      else note("دوس ▶ نكمّل");
    }
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
  }

  window.__app = { state: state, playEp: playEp, downloadEp: downloadEp, audio: audio, sections: SECTIONS };
  boot();
})();
