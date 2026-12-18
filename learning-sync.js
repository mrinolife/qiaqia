/* Private Usagi companion bridge. The public course never sends data unless
   Rachel explicitly chooses Connect progress to Usagi. */
(function () {
  "use strict";
  const privateMode = document.documentElement.dataset.usagiUser || "";
  window.QQ_PRIVATE_MODE = Boolean(privateMode);
  const API = "/api/learning";
  const PUBLIC_ORIGIN = "https://mrinolife.github.io";
  const USAGI_ORIGIN = "https://fvs-watch.tail065eca.ts.net:8443";
  const handshakeNonce = new URLSearchParams(location.search).get("nonce") || "";
  let summary = null;
  let csrf = "";
  const scope = privateMode || "public";
  const key = name => `qq-learning-${scope}-${name}`;
  function uuid() {
    if (crypto.randomUUID) return crypto.randomUUID();
    const bytes = new Uint8Array(16); crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 15) | 64; bytes[8] = (bytes[8] & 63) | 128;
    return [...bytes].map((n, i) => (i === 4 || i === 6 || i === 8 || i === 10 ? "-" : "") + n.toString(16).padStart(2, "0")).join("");
  }
  const device = sessionStorage.getItem(key("device")) || uuid();
  sessionStorage.setItem(key("device"), device);
  let revision = Number(sessionStorage.getItem(key("revision")) || 0);
  let timer = null;

  function clean(snapshot) {
    const stars = {}, wrong = {}, srs = {};
    Object.entries(snapshot?.stars || {}).forEach(([id, value]) => {
      if (/^[\p{L}\p{N}_.:-]{1,100}$/u.test(id) && Number.isFinite(Number(value))) stars[id] = Math.max(0, Math.min(3, Number(value)));
    });
    Object.entries(snapshot?.wrong || {}).forEach(([id, value]) => {
      if (/^[\p{L}\p{N}_.:-]{1,100}$/u.test(id) && Number.isFinite(Number(value))) wrong[id] = Math.max(0, Math.min(999, Number(value)));
    });
    Object.entries(snapshot?.srs || {}).forEach(([id, value]) => {
      if (/^[\p{L}\p{N}_.:-]{1,100}$/u.test(id) && value && typeof value === "object") srs[id] = { box: Math.max(0, Math.min(20, Number(value.box) || 0)), due: Math.max(0, Number(value.due) || 0), reviewed_at: Math.max(0, Number(value.reviewed_at) || 0) };
    });
    return { stars, wrong, srs };
  }
  function mergeInto(state, progress) {
    const p = clean(progress);
    const incomingWrongUpdated = progress?.wrong_updated || {};
    state.stars ||= {};
    state.wrong ||= {};
    state.srs ||= {};
    Object.entries(p.stars).forEach(([id, value]) => { state.stars[id] = Math.max(Number(state.stars[id]) || 0, value); });
    state.wrong_updated ||= {};
    Object.entries(p.wrong).forEach(([id, value]) => {
      const incomingAt = Number(incomingWrongUpdated[id]) || 0;
      const localAt = Number(state.wrong_updated[id]) || 0;
      if (!(id in state.wrong) || incomingAt > localAt) { state.wrong[id] = value; state.wrong_updated[id] = incomingAt; }
    });
    Object.entries(p.srs).forEach(([id, value]) => {
      const old = state.srs[id];
      if (!old || value.reviewed_at > (Number(old.reviewed_at) || 0)) state.srs[id] = value;
    });
  }
  function current(state) {
    const progress = clean({ stars: state.stars, srs: state.srs, wrong: state.wrong });
    const wrong_updated = {};
    Object.keys(progress.wrong).forEach(id => {
      const stamp = Number(state.wrong_updated?.[id]) || 0;
      if (stamp) wrong_updated[id] = stamp;
    });
    return { ...progress, wrong_updated };
  }
  let inFlight = false, dirty = false, retryMs = 1500, importNonce = null;
  let pendingTransfer = null;
  function publishSummary(data) {
    summary = data;
    window.dispatchEvent(new Event("qq-learning-summary"));
  }
  function accessEnded() {
    csrf = "";
    publishSummary({ error: "access_ended" });
  }
  async function refresh(state) {
    if (!privateMode) return null;
    try {
      const response = await fetch(API + "?profile_id=" + encodeURIComponent(privateMode), { credentials: "same-origin", cache: "no-store" });
      if (response.status === 401 || response.status === 409) { accessEnded(); return null; }
      if (!response.ok) return null;
      const data = await response.json();
      if (String(data.user_id) !== privateMode) { accessEnded(); return null; }
      csrf = data.csrf;
      mergeInto(state, data.progress);
      if (window.QQ_SAVE) window.QQ_SAVE(false);
      publishSummary(data);
      return data;
    } catch { return null; }
  }
  function queue(state, delay = 500) {
    if (!privateMode || summary?.error === "access_ended") return;
    dirty = true;
    clearTimeout(timer);
    if (!inFlight) timer = setTimeout(() => flush(state), delay);
  }
  async function flush(state) {
    if (inFlight || !dirty || !navigator.onLine || summary?.error === "access_ended") return;
    inFlight = true;
    dirty = false;
    try {
      if (!csrf && !await refresh(state)) throw new Error("sync unavailable");
      revision += 1;
      sessionStorage.setItem(key("revision"), String(revision));
      const body = JSON.stringify({ profile_id: Number(privateMode), device, revision, ...current(state) });
      const request = () => fetch(API + "/qia", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json", "X-CSRF-Token": csrf }, body });
      let response = await request();
      if (response.status === 403) {
        if (!await refresh(state)) throw new Error("sync unavailable");
        response = await request();
      }
      if (response.status === 401 || response.status === 409) { accessEnded(); return; }
      if (!response.ok) throw new Error("sync unavailable");
      const data = await response.json();
      if (String(data.user_id) !== privateMode) { accessEnded(); return; }
      mergeInto(state, data.progress);
      if (window.QQ_SAVE) window.QQ_SAVE(false);
      publishSummary(data);
      if (importNonce && window.opener) {
        window.opener.postMessage({ type: "QQ_PROGRESS_IMPORTED", nonce: importNonce, pending: false }, PUBLIC_ORIGIN);
        importNonce = null;
        if (typeof toast === "function") toast("Đã kết nối tiến độ với Usagi");
      }
      retryMs = 1500;
    } catch {
      dirty = true;
      retryMs = Math.min(retryMs * 2, 30000);
    } finally {
      inFlight = false;
      if (dirty) queue(state, retryMs);
    }
  }
  function connect() {
    if (privateMode) return;
    if (pendingTransfer) { clearTimeout(pendingTransfer.timeout); pendingTransfer = null; }
    const nonce = uuid();
    const progress = current(window.QQ_STATE || {});
    const expected = window.open(USAGI_ORIGIN + "/practice-connect?nonce=" + encodeURIComponent(nonce), "usagi-learning");
    if (!expected) { window.alert("Please allow the Usagi learning window, then try again."); return; }
    const timeout = setTimeout(() => { pendingTransfer = null; if (typeof toast === "function") toast("Open your private Usagi notebook first, then connect again."); }, 20000);
    pendingTransfer = { expected, nonce, progress, timeout, sent: false };
  }
  window.addEventListener("message", event => {
    if (privateMode) {
      if (event.origin !== PUBLIC_ORIGIN || event.source !== window.opener || event.data?.type !== "QQ_PROGRESS" || event.data.nonce !== handshakeNonce || importNonce) return;
      const state = window.QQ_STATE;
      if (!state || summary?.error === "access_ended") return;
      importNonce = event.data.nonce;
      mergeInto(state, event.data.progress);
      if (typeof isExamCourse === "function" && isExamCourse() && typeof mapLegacyProgressToExam === "function") mapLegacyProgressToExam(D.vocab.concat(window.YAHA_HSK2 || [], MAINLAND_VOCAB));
      if (window.QQ_SAVE) window.QQ_SAVE();
      queue(state);
      window.opener.postMessage({ type: "QQ_PROGRESS_IMPORTED", nonce: importNonce, pending: true }, PUBLIC_ORIGIN);
      history.replaceState(null, "", location.pathname);
      return;
    }
    const transfer = pendingTransfer;
    if (!transfer || event.origin !== USAGI_ORIGIN || event.source !== transfer.expected || event.data?.nonce !== transfer.nonce) return;
    if (event.data.type === "QIA_USAGI_READY" && !transfer.sent) {
      transfer.sent = true;
      transfer.expected.postMessage({ type: "QQ_PROGRESS", nonce: transfer.nonce, progress: transfer.progress }, USAGI_ORIGIN);
    } else if (event.data.type === "QQ_PROGRESS_IMPORTED") {
      if (!event.data.pending) {
        clearTimeout(transfer.timeout); pendingTransfer = null;
        if (typeof toast === "function") toast("Progress connected to Usagi!");
      } else if (typeof toast === "function") toast("Progress received. Syncing to Usagi…");
    }
  });
  function announceReady() {
    if (privateMode && window.opener && handshakeNonce && window.QQ_STATE) window.opener.postMessage({ type: "QIA_USAGI_READY", nonce: handshakeNonce }, PUBLIC_ORIGIN);
  }
  if (privateMode) {
    const wait = setInterval(() => { if (window.QQ_STATE) { clearInterval(wait); announceReady(); } }, 50);
    window.addEventListener("online", () => window.QQ_STATE && queue(window.QQ_STATE));
    document.addEventListener("visibilitychange", () => { if (!document.hidden && window.QQ_STATE) { refresh(window.QQ_STATE); queue(window.QQ_STATE); } });
    window.addEventListener("focus", () => window.QQ_STATE && refresh(window.QQ_STATE));
  }
  window.QQLearning = { refresh, queue, connect, get summary() { return summary; }, mergeInto, clean };
})();
