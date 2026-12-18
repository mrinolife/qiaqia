/* YaHa 呀哈 — HSK1 + Taiwan-survival Chinese, chiikawa-style.
   All five skills: reading (cards/lessons), listening (audio quizzes, dialogues),
   speaking (mic check + shadowing), writing (stroke order), grammar (patterns + scrambles).
   Progress lives in localStorage. Content: data.js (HSK1 core) + taiwan.js (realism pack). */

"use strict";

/* ================= state ================= */
const QQ_BUILD = "b13-chibi-voices";
const PRIVATE_MODE = Boolean(document.documentElement.dataset.usagiUser);
const HSK3_FOCUSED = window.QQ_VIETNAMESE === true;
// The Usagi route is profile-scoped. Keep each signed-in numeric identity in a
// separate local record so a reused browser never exposes another learner's Qia
// progress after an account switch.
const PRIVATE_PROFILE_ID = String(document.documentElement.dataset.usagiUser || "").replace(/[^0-9]/g, "");
const PRIVATE_STORAGE_KEY = `qq-private-state::${PRIVATE_PROFILE_ID || "unknown"}`;
const LS_KEY = "qq_state_v1";
const PROFILES_KEY = "qq_profiles_v1";
const DEFAULT_TRIP = "2026-08-25";

/* real progress captured by actually playing unit 1's word + phrase lessons —
   not hand-authored — stopped right before the exam, matching where she really is. */
const RACHEL_SEED = {"doneLessons": {}, "srs": {"v42": {"box": 1, "due": 1783936774575}, "v105": {"box": 1, "due": 1783936775801}, "v106": {"box": 1, "due": 1783936777001}, "v107": {"box": 1, "due": 1783936778218}, "v108": {"box": 1, "due": 1783936790450}, "v109": {"box": 1, "due": 1783936791034}, "v110": {"box": 1, "due": 1783936791633}}, "xp": 48, "streak": {"last": "2026-07-12", "count": 1}, "tripDate": "2026-08-25", "stats": {"quiz": 51, "correct": 16, "spoken": 0, "written": 0}, "snacks": {}, "metFriends": {}, "activeDays": {"2026-07-12": 1}, "daily": {}, "name": "Rachel", "wrong": {"v107": 12, "v42": 2, "v105": 8, "v106": 1, "v108": 3, "v109": 8, "v110": 9}, "speakingOn": true, "dayXP": {"2026-07-12": 48}, "stars": {"u1-w0": 1, "u1-w1": 1, "u1-p0": 1}}
;
const JZN_SEED = { name: "jzn", fullAccess: true, hsk2Open: true };

function stateKey(name) { return LS_KEY + "::" + name; }
function loadProfiles() {
  if (PRIVATE_MODE) { const name = document.documentElement.dataset.usagiName || "Usagi"; return { names: [name], active: name }; }
  let idx;
  try { idx = JSON.parse(localStorage.getItem(PROFILES_KEY)); } catch { idx = null; }
  if (idx && idx.names && idx.names.length) return idx;
  // first run under the profile system — migrate whatever's really on this device
  // (if anything) into Rachel's profile so nothing already saved is ever lost
  const legacy = localStorage.getItem(LS_KEY);
  localStorage.setItem(stateKey("Rachel"), legacy || JSON.stringify(RACHEL_SEED));
  localStorage.setItem(stateKey("jzn"), JSON.stringify(Object.assign(blankState(), JZN_SEED)));
  idx = { names: ["Rachel", "jzn"], active: "Rachel" };
  localStorage.setItem(PROFILES_KEY, JSON.stringify(idx));
  return idx;
}
function activeProfileName() { return loadProfiles().active; }
function allProfileNames() { return loadProfiles().names; }
function switchProfile(name) {
  const idx = loadProfiles();
  idx.active = name;
  localStorage.setItem(PROFILES_KEY, JSON.stringify(idx));
  location.reload();
}

function loadState() {
  if (PRIVATE_MODE) {
    try {
      const loaded = Object.assign(blankState(), JSON.parse(localStorage.getItem(PRIVATE_STORAGE_KEY) || "{}"));
      if (HSK3_FOCUSED || !loaded.course) loaded.course = "hsk20";
      return loaded;
    }
    catch { return blankState(); }
  }
  try {
    const loaded = Object.assign(blankState(), JSON.parse(localStorage.getItem(stateKey(activeProfileName())) || "{}"));
    if (HSK3_FOCUSED || !loaded.course) loaded.course = window.YAHA_HSK20_UNITS?.length ? "hsk20" : "mainland";
    return loaded;
  }
  catch { return blankState(); }
}
function blankState() {
  return { doneLessons: {}, srs: {}, xp: 0, streak: { last: "", count: 0 }, tripDate: DEFAULT_TRIP,
           stats: { quiz: 0, correct: 0, spoken: 0, written: 0 }, snacks: {}, metFriends: {},
           activeDays: {}, daily: {}, name: "Rachel", wrong: {}, wrong_updated: {}, speakingOn: true, theme: "chiikawa", course: "hsk20" };
}
const S = loadState();
window.QQ_STATE = S;
window.QQ_SAVE = save;
const MAINLAND = window.YAHA_MAINLAND || [];
const MAINLAND_VOCAB = window.YAHA_MAINLAND_VOCAB || [];
const HSK20_VOCAB = window.YAHA_HSK20_VOCAB || [];
function isExamCourse() { return HSK20_VOCAB.length > 0 && S.course === "hsk20"; }
function isMainlandCourse() { return MAINLAND.length > 0 && S.course === "mainland"; }
function activeCourseVocab() { return isExamCourse() ? HSK20_VOCAB : isMainlandCourse() ? MAINLAND_VOCAB : (S.course === "legacy" ? D.vocab.concat(window.YAHA_HSK2 || []) : D.vocab); }
S.tripDate = "2026-08-25"; // set in stone — the date picker is gone, this can no longer drift
function save(sync = true) {
  if (HSK3_FOCUSED) S.course = "hsk20";
  S._v = (S._v || 0) + 1;
  localStorage.setItem(PRIVATE_MODE ? PRIVATE_STORAGE_KEY : stateKey(activeProfileName()), JSON.stringify(S));
  if (sync && window.QQLearning) window.QQLearning.queue(S);
}

/* resync guard: fixes progress "resetting" after backgrounding/resuming the app.
   S lives in memory for the whole page lifetime; iOS Safari (and any browser's
   bfcache) can resume a suspended tab WITHOUT re-running this script, leaving S
   stale. The next save() from that stale tab would silently overwrite anything
   saved elsewhere in the meantime. _v is a monotonic save counter — on resume we
   only adopt localStorage's copy if it's strictly newer, so neither side can ever
   clobber the other. */
function resyncFromStorage() {
  let fresh;
  try { fresh = JSON.parse(localStorage.getItem(PRIVATE_MODE ? PRIVATE_STORAGE_KEY : stateKey(activeProfileName())) || "{}"); } catch { return; }
  if ((fresh._v || 0) <= (S._v || 0)) return;
  for (const k of Object.keys(S)) delete S[k];
  Object.assign(S, blankState(), fresh);
  if (HSK3_FOCUSED) S.course = "hsk20";
  if (typeof go === "function") {
    const active = document.querySelector("#tabs .tab.active, #sideNav .tab.active");
    go(active ? active.dataset.tab : "home");
  }
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") resyncFromStorage(); });
window.addEventListener("pageshow", e => { if (e.persisted) resyncFromStorage(); });
window.addEventListener("focus", resyncFromStorage);
window.addEventListener("storage", e => { if (e.key === (PRIVATE_MODE ? PRIVATE_STORAGE_KEY : stateKey(activeProfileName()))) resyncFromStorage(); });
function today() { return new Date().toISOString().slice(0, 10); }
// The learner's trip anniversary counts calendar days in the current local timezone.
function tripStreakDays(startDate, now = new Date()) {
  const localDay = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.floor((localDay - Date.parse(startDate)) / 864e5) + 1);
}

/* streak milestone toasts — big named days get their own line, everything
   else in between still gets a bit of rotating flavor instead of silence */
const STREAK_MILESTONES = {
  3:  ["🔥 3 days in a row — a real habit forming!", "3-day streak! 呀哈, you're on fire!"],
  5:  ["🔥 5 days straight — 加油, keep the fire lit!"],
  7:  ["🔥🔥 one full week! 一周了! amazing consistency!", "7 days straight — a whole week of effort!"],
  14: ["🔥 two weeks straight! 两个星期了! unstoppable!"],
  21: ["🔥 21 days — they say that's how habits stick!"],
  30: ["🔥🔥🔥 30 days!! 一个月了! this is basically a lifestyle now!"],
  50: ["🔥 50-day streak! legendary dedication!"],
  100: ["🔥💯 100 DAYS!! 一百天!! certified 討伐-class hunter energy!"],
};
const STREAK_DAILY_LINES = [
  n => `🔥 ${n} days and counting!`,
  n => `🔥 streak alive — day ${n}!`,
  n => `🔥 day ${n}! 加油 keeps working!`,
  n => `🔥 ${n} in a row — nice and steady!`,
];
function streakToast(n) {
  if (n <= 1) return;
  const milestone = STREAK_MILESTONES[n];
  if (milestone) { toast(shuffle(milestone)[0]); confetti(); return; }
  toast(shuffle(STREAK_DAILY_LINES)[0](n));
}
function bumpStreak() {
  const t = today();
  S.activeDays = S.activeDays || {};
  S.activeDays[t] = 1;
  if (S.streak.last === t) { save(); return; }
  const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  S.streak.count = (S.streak.last === y) ? S.streak.count + 1 : 1;
  S.streak.last = t; save(); renderStreak();
  streakToast(S.streak.count);
}
/* hunter-license levels — 草むしり to 討伐, like the manga certifications */
const LEVELS = [
  [0, "草むしり見習い", "weed-pulling trainee"],
  [30, "草むしり検定5級", "weeding cert · level 5"],
  [80, "草むしり検定3級", "weeding cert · level 3"],
  [150, "草むしり検定1級", "weeding cert · level 1"],
  [250, "討伐見習い", "monster-hunt trainee"],
  [380, "討伐5級", "hunter · rank 5"],
  [550, "討伐3級", "hunter · rank 3"],
  [750, "討伐1級", "hunter · rank 1"],
  [1000, "スーパーアルバイター", "super part-timer"],
  [1300, "ヤハ級ハンター", "YAHA-class hunter"],
];
function levelInfo(xp) {
  let lv = 1;
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i][0]) lv = i + 1;
  const cur = LEVELS[lv - 1], next = LEVELS[lv] || null;
  const base = cur[0], top = next ? next[0] : cur[0] + 350;
  return { lv, title: cur[1], titleEn: cur[2], pct: Math.min(100, Math.round((xp - base) / (top - base) * 100)), need: next ? top - xp : 0 };
}
const DAY_GOAL = 20;
/* level-up + daily-goal toasts rotate through a few lines each so the same
   fixed string doesn't repeat every single time she crosses a threshold */
const LEVELUP_LINES = [
  li => `呀哈!! LEVEL UP!! LV${li.lv} · ${li.title}`,
  li => `叮!! new rank unlocked — LV${li.lv} ${li.title}!`,
  li => `🎉 LV${li.lv}!! ${li.title} — leveled up!`,
  li => `哇!! LV${li.lv} achieved — ${li.title}, official!`,
  li => `✨ rank up! LV${li.lv} · ${li.title} — the meadow's proud of you!`,
];
/* Doraemon-world variant — a Memory Bread (アンキパン) gag on the level-up line,
   swapped in via addXP() only when S.theme==="doraemon"; the plain-Chiikawa
   LEVELUP_LINES above are untouched and still used for the default theme. */
const LEVELUP_LINES_DORAEMON = [
  li => `🍞 memory bread, digested! LV${li.lv} · ${li.title}`,
  li => `🔔 叮!! LV${li.lv} ${li.title} — pocket-approved!`,
  li => `🎉 LV${li.lv}!! ${li.title} — gadget-tier unlocked!`,
  li => `🚪 LV${li.lv} achieved — ${li.title}, straight through the door!`,
];
const DAY_GOAL_LINES = [
  "🌟 today's goal, done! 今天的目标达成!",
  "🌟 daily goal cleared — go enjoy the rest of your day!",
  "🌟 that's today's XP goal! 加油完成!",
  "🌟 goal met for today — 做到了!",
];
function addXP(n) {
  const before = levelInfo(S.xp).lv;
  const dayBefore = (S.dayXP || {})[today()] || 0;
  S.xp += n;
  S.dayXP = S.dayXP || {};
  S.dayXP[today()] = (S.dayXP[today()] || 0) + n;
  save(); checkUnlocks();
  const li = levelInfo(S.xp);
  if (li.lv > before) {
    confetti();
    const lines = S.theme === "doraemon" ? LEVELUP_LINES_DORAEMON : LEVELUP_LINES;
    setTimeout(() => { toast(shuffle(lines)[0](li)); speakAs("呀哈", "usagi"); }, 600);
  } else if (dayBefore < DAY_GOAL && S.dayXP[today()] >= DAY_GOAL) {
    confetti();
    setTimeout(() => toast(shuffle(DAY_GOAL_LINES)[0]), 500);
  }
}
function todayXP() { return (S.dayXP || {})[today()] || 0; }

/* ================= data ================= */
const D = window.YAHA_DATA || { vocab: [], phrases: [], dialogues: [], tones: [] };
const T = window.YAHA_TAIWAN || { grammar: [], scenarios: [], dialogues: [], culture: [] };
const CHATS = window.YAHA_CHATS || [];
// Vietnamese is a learner-locale choice, not an account-name heuristic. The
// locale module sets QQ_VIETNAMESE before content; fallback preserves old routes.
const QQ_VI = typeof window.QQ_VIETNAMESE !== "undefined" ? window.QQ_VIETNAMESE === true : PRIVATE_MODE;
const ql = (en, vi) => QQ_VI ? (vi || en) : en;
D.vocab.forEach((v, i) => v.id = "v" + i);

/* lesson path: vocab chunks interleaved with grammar + travel scenario packs */
const LESSONS = buildLessons();
function buildLessons() {
  const out = [];
  const chunk = 8;
  const vocabChunks = [];
  for (let i = 0; i < D.vocab.length; i += chunk) vocabChunks.push(D.vocab.slice(i, i + chunk));
  const gr = T.grammar.slice(), sc = T.scenarios.slice();
  let gi = 0, si = 0;
  vocabChunks.forEach((words, i) => {
    out.push({ id: "L-v" + i, type: "vocab", title: "Words " + (i + 1), emoji: "🌱",
               sub: words.map(w => w.hanzi).slice(0, 4).join(" ") + "…", words });
    if (i % 3 === 1 && gi < gr.length) {
      const g = gr[gi++];
      out.push({ id: "L-g" + g.id, type: "grammar", title: g.title, emoji: "🧩", sub: g.pattern, grammar: g });
    }
    if (i % 3 === 2 && si < sc.length) {
      const s = sc[si++];
      out.push({ id: "L-s" + s.id, type: "scenario", title: s.title, emoji: s.emoji, sub: "travel pack", scenario: s });
    }
  });
  while (gi < gr.length) { const g = gr[gi++]; out.push({ id: "L-g" + g.id, type: "grammar", title: g.title, emoji: "🧩", sub: g.pattern, grammar: g }); }
  while (si < sc.length) { const s = sc[si++]; out.push({ id: "L-s" + s.id, type: "scenario", title: s.title, emoji: s.emoji, sub: "travel pack", scenario: s }); }
  return out;
}
function doneCount() { return LESSONS.filter(l => S.doneLessons[l.id]).length; }

/* Resolve an SRS card id to its word. HSK1 ids are "v<index>" into D.vocab
   (app.js) and HSK2 ids are "h<index>" into window.YAHA_HSK2 (path.js). Every
   lookup used to search D.vocab only, so `.filter(Boolean)` silently dropped
   every HSK2 card: HSK2 words went into the review deck and never came out. */
function vocabById(id) {
  if (typeof id === "string" && id.startsWith("cn-hsk20-")) return HSK20_VOCAB.find(v => v.id === id) || null;
  if (typeof id === "string" && id.startsWith("cn-")) return MAINLAND_VOCAB.find(v => v.id === id) || null;
  if (typeof id === "string" && id.charAt(0) === "h") {
    const H2 = window.YAHA_HSK2 || [];
    // path.js stamps these ids, but review can run before the path is built
    if (H2.length && !H2[0].id) H2.forEach((v, i) => { v.id = "h" + i; });
    return H2[+id.slice(1)] || null;
  }
  return D.vocab.find(v => v.id === id) || null;
}

function learnedWords() {
  // words she has actually met = everything the path engine put in the SRS deck
  return Object.keys(S.srs || {}).map(vocabById).filter(Boolean);
}
function quizPool() {
  const words = learnedWords().filter(w => activeCourseVocab().some(v => v.id === w.id));
  return words.length >= 8 ? words : activeCourseVocab().slice(0, 30);
}

/* weak-word tracking: misses raise a word's heat, hits cool it down */
function noteWrong(id) { S.wrong = S.wrong || {}; S.wrong_updated = S.wrong_updated || {}; S.wrong[id] = (S.wrong[id] || 0) + 2; S.wrong_updated[id] = Date.now(); save(); }
function noteRight(id) { S.wrong = S.wrong || {}; S.wrong_updated = S.wrong_updated || {}; if (S.wrong[id]) { S.wrong[id] = Math.max(0, S.wrong[id] - 1); S.wrong_updated[id] = Date.now(); save(); } }
function weakWords() {
  return Object.entries(S.wrong || {}).filter(([, n]) => n >= 2)
    .map(([id, n]) => ({ w: vocabById(id), n })).filter(x => x.w && activeCourseVocab().some(v => v.id === x.w.id))
    .sort((a, b) => b.n - a.n).map(x => x.w);
}

/* ================= tts / speech ================= */
let VOICE = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices().filter(v => /^zh([-_]|$)/i.test(v.lang));
  const mainland = vs.filter(v => /^(zh[-_]cn|zh[-_]hans)/i.test(v.lang));
  const pool = (isMainlandCourse() || isExamCourse()) && mainland.length ? mainland : vs;
  VOICE = pool.find(v => /xiaoxiao|ting|huihui|yaoyao|google/i.test(v.name)) || pool[0] || null;
}
if ("speechSynthesis" in window) {
  pickVoice();
  speechSynthesis.onvoiceschanged = pickVoice;
}
/* real audio pack (neural TTS clips shipped in audio/) — plays everywhere,
   no OS voices needed; browser speechSynthesis is only the fallback */
let AUDIO_IDX = null;
fetch("audio/index.json").then(r => r.ok ? r.json() : null).then(j => { AUDIO_IDX = j; }).catch(() => {});
let qqPlayer = null;
function speak(text, rate, onend) {
  if (window.speechSynthesis) speechSynthesis.cancel();
  if (qqPlayer) { qqPlayer.onended = null; qqPlayer.pause(); qqPlayer = null; }
  if (AUDIO_IDX && AUDIO_IDX[text]) {
    const a = new Audio("audio/" + AUDIO_IDX[text]);
    // old TTS-rate semantics -> playbackRate: default ~1x, turtle ~0.62x
    a.playbackRate = !rate || rate >= 0.8 ? 1 : rate <= 0.55 ? 0.62 : 0.8;
    if (onend) a.onended = onend;
    qqPlayer = a;
    a.play().catch(err => {
      if (err && err.name === "NotAllowedError" && !window.__audioHinted) {
        window.__audioHinted = true;
        toast("🔇 the browser blocked sound — tap any play button once to enable it");
      }
      ttsSpeak(text, rate, onend);
    });
    return;
  }
  ttsSpeak(text, rate, onend);
}
function speakWord(word, rate) { speak(word.audioText || word.hanzi, rate); }
let warnedNoVoice = false;
function ttsSpeak(text, rate, onend) {
  if (!("speechSynthesis" in window)) return;
  if (!VOICE) pickVoice(); // voices often load late on phones
  if (!VOICE && speechSynthesis.getVoices().length && !warnedNoVoice) {
    warnedNoVoice = true;
    toast("no Chinese voice on this device — run Voice check in Practice");
  }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "zh-CN"; if (VOICE) u.voice = VOICE;
  u.rate = rate || 0.85;
  if (onend) u.onend = onend;
  speechSynthesis.speak(u);
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;

/* ================= tiny ui helpers ================= */
const view = document.getElementById("view");
function el(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; }
function esc(s) { return String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
/* ================= ink icons =================
   Emoji are banned as interface chrome: the OS draws them in Apple's or Noto's
   glossy house style at a line weight nothing else here shares, and iPhone and
   desktop draw them differently — so the app was literally a different design
   per platform. These replace every emoji that was acting as an icon.

   House rules for the set, taken from this app's own storybook system rather
   than a stock icon pack:
     · 24x24, fill:none, stroke:currentColor — so tab colours, the Doraemon
       world swap and .tab.active all keep working with no extra CSS
     · no straight lines and no true circles: every edge is a shallow Q curve,
       the same wobble as .wob borders and the washi tape
     · at most three sub-paths — each icon should read as one pen pass
     · the recurring ink dot (class "d") is the set's signature: it echoes the
       cast's dot eyes and marks the "point" of each icon (you-are-here, the
       clasp, the pearl, the shell)
     · the whole glyph sits at -2deg, because nothing in this app is square
   ============================================================ */
const ICONS = {
  /* --- tab bar --- */
  map: `<path d="M3.6 6.4Q3.4 5.5 4.3 5.3L8.4 4Q8.8 3.9 9.2 4.1L14.9 6.7Q15.3 6.9 15.7 6.7L19.7 5.3Q20.6 5 20.6 6L20.4 17.5Q20.4 18.4 19.5 18.7L15.7 19.9Q15.3 20.1 14.9 19.9L9.2 17.4Q8.8 17.2 8.4 17.3L4.5 18.6Q3.6 18.9 3.6 18Z"/><path d="M8.9 4.2Q8.5 10.1 9 17.3"/><path d="M15.3 6.8Q14.9 12.7 15.4 19.9"/><circle class="d" cx="12" cy="11.6" r="1.5"/>`,
  cards: `<path d="M9.4 7.2Q9.2 6.4 10 6.2L17.3 4.3Q18.1 4.1 18.3 4.9L20.3 12.6Q20.5 13.4 19.7 13.6L17.4 14.2"/><path d="M4.1 10.2Q3.9 9.4 4.7 9.3L13.4 8.4Q14.2 8.3 14.3 9.1L15.2 18.6Q15.3 19.4 14.5 19.5L5.8 20.4Q5 20.5 4.9 19.7Z"/><circle class="d" cx="9.6" cy="14.4" r="1.6"/>`,
  star: `<path d="M12 3.7Q12.5 3.6 12.7 4.2L14.4 8.8Q14.5 9.2 15 9.3L20 9.8Q20.6 9.9 20.2 10.4L16.4 13.8Q16.1 14.1 16.2 14.6L17.3 19.5Q17.4 20.1 16.8 19.8L12.4 17.2Q12 17 11.6 17.2L7.2 19.8Q6.6 20.1 6.7 19.5L7.8 14.6Q7.9 14.1 7.6 13.8L3.8 10.4Q3.4 9.9 4 9.8L9 9.3Q9.5 9.2 9.6 8.8L11.3 4.2Q11.5 3.6 12 3.7Z"/>`,
  case: `<path d="M3.7 9Q3.6 7.8 4.9 7.7L19.1 7.7Q20.4 7.8 20.3 9L20 18.3Q19.9 19.5 18.7 19.5L5.3 19.5Q4.1 19.5 4 18.3Z"/><path d="M9 7.6Q8.9 4.7 12 4.6Q15.1 4.7 15 7.6"/><circle class="d" cx="12" cy="13.6" r="1.5"/>`,
  talk: `<path d="M4.2 8.5Q4.1 5.5 7.2 5.4L16.9 5.4Q19.9 5.5 19.8 8.5L19.8 13.4Q19.9 16.4 16.9 16.4L10.7 16.4Q10.3 16.4 10 16.7L7.1 19.7Q6.5 20.3 6.6 19.4L6.7 17Q6.7 16.5 6.2 16.3Q4.2 15.7 4.2 13.4Z"/><circle class="d" cx="8.8" cy="10.9" r="1.2"/><circle class="d" cx="12" cy="10.9" r="1.2"/><circle class="d" cx="15.2" cy="10.9" r="1.2"/>`,

  /* --- topbar --- */
  cat: `<path d="M5.5 10.5Q5.1 6.4 5.7 4.7Q5.9 4 6.5 4.5L9.7 6.8Q10 7 10.4 6.9Q12 6.5 13.6 6.9Q14 7 14.3 6.8L17.5 4.5Q18.1 4 18.3 4.7Q18.9 6.4 18.5 10.5Q19.6 12.3 19.4 14Q18.9 19.5 12 19.6Q5.1 19.5 4.6 14Q4.4 12.3 5.5 10.5Z"/><path d="M4.4 13.4Q6 13.7 7.5 13.4"/><path d="M19.6 13.4Q18 13.7 16.5 13.4"/><circle class="d" cx="9.5" cy="12" r="1.5"/><circle class="d" cx="14.5" cy="12" r="1.5"/>`,
  search: `<path d="M15.5 10.3Q15.6 14.7 11.1 14.9Q6.6 14.7 6.5 10.3Q6.6 5.9 11.1 5.7Q15.6 5.9 15.5 10.3Z"/><path d="M14.3 13.6Q16.8 16.2 19.2 19"/>`,
  refresh: `<path d="M19.2 9.6Q17.5 4.8 12 4.9Q6 5.1 5.3 11.1Q4.9 17.4 11.4 18.9Q16.5 19.7 19.1 15.9"/><path d="M19.7 5.1Q19.4 7.6 19.3 9.8Q17.3 9.5 14.8 9.2"/>`,
  bloom: `<path d="M12 3.6Q15.3 3.7 15.3 7.3Q15.3 8.6 16.5 8.2Q19.6 7.2 20.6 10.4Q21.6 13.5 18.4 14.4Q17.2 14.8 18 15.8Q20 18.5 17.3 20.5Q14.6 22.4 12.7 19.3Q12 18.2 11.3 19.3Q9.4 22.4 6.7 20.5Q4 18.5 6 15.8Q6.8 14.8 5.6 14.4Q2.4 13.5 3.4 10.4Q4.4 7.2 7.5 8.2Q8.7 8.6 8.7 7.3Q8.7 3.7 12 3.6Z"/><circle class="d" cx="12" cy="13" r="2.4"/>`,
  /* the Doraemon world swaps these two in for cat/bloom */
  bell: `<path d="M12 4.3Q16.6 4.5 16.6 9Q16.6 13.5 12 13.7Q7.4 13.5 7.4 9Q7.4 4.5 12 4.3Z"/><path d="M7.6 8.4Q12 9.1 16.4 8.4"/><path d="M12 6Q11.9 4.7 12 3.4"/><circle class="d" cx="12" cy="11" r="1.5"/><path d="M12 12.3Q11.9 13.9 12 15.2"/>`,
  door: `<path d="M5.6 20.2Q5.4 12 5.6 5.4Q5.6 4.2 6.8 4.2L17.2 4.2Q18.4 4.2 18.4 5.4Q18.6 12 18.4 20.2"/><path d="M4.2 20.4Q12 20.9 19.8 20.4"/><circle class="d" cx="15.4" cy="12.4" r="1.6"/>`,
  flame: `<path d="M12.6 3.5Q9.1 7.4 10 10.6Q8.5 9.9 8.1 8.5Q5.2 11.6 5.7 14.7Q6.4 19.6 12 19.9Q17.6 19.6 18.3 14.7Q18.9 10.2 14.4 7.3Q12.9 6.2 12.6 3.5Z"/><path d="M12 12.9Q10.2 14.6 10.6 16.3Q11 18 12 18.1Q13 18 13.4 16.3Q13.8 14.6 12 12.9Z"/>`,

  /* --- stat chips --- */
  medal: `<path d="M6.6 3.7Q8.2 6.3 10.3 8.4"/><path d="M17.4 3.7Q15.8 6.3 13.7 8.4"/><path d="M6.4 3.6Q12 2.9 17.6 3.6"/><path d="M17.6 14.8Q17.7 19.5 12 19.7Q6.3 19.5 6.4 14.8Q6.3 10.1 12 9.9Q17.7 10.1 17.6 14.8Z"/><circle class="d" cx="12" cy="14.8" r="1.8"/>`,
  spark: `<path d="M12 3.4Q12.9 8.9 14.2 10.2Q15.5 11.5 20.6 12Q15.5 12.5 14.2 13.8Q12.9 15.1 12 20.6Q11.1 15.1 9.8 13.8Q8.5 12.5 3.4 12Q8.5 11.5 9.8 10.2Q11.1 8.9 12 3.4Z"/>`,
  plane: `<path d="M3.3 12.6Q2.8 12.2 3.4 11.9L20 4.2Q20.9 3.8 20.5 4.7L13.2 20.4Q12.9 21 12.5 20.4L10.2 14.6Q10 14.1 9.5 13.9Z"/><path d="M20.2 4.5Q14.9 9.6 10 14.1"/>`,
  book: `<path d="M12 7.4Q9.5 5.4 4.4 5.8Q3.6 5.9 3.6 6.7L3.8 17.4Q3.8 18.2 4.6 18.2Q9.6 17.9 12 19.8Q14.4 17.9 19.4 18.2Q20.2 18.2 20.2 17.4L20.4 6.7Q20.4 5.9 19.6 5.8Q14.5 5.4 12 7.4Z"/><path d="M12 7.6Q11.8 13.7 12 19.6"/>`,

  /* --- actions --- */
  paw: `<path d="M8.3 16.2Q10 13.6 12 13.6Q14 13.6 15.7 16.2Q17.3 18.7 15 19.6Q13.5 20.1 12 20.1Q10.5 20.1 9 19.6Q6.7 18.7 8.3 16.2Z"/><path d="M7.3 8.4Q8.6 8.6 8.7 10.5Q8.7 12.4 7.4 12.5Q6.1 12.4 6 10.5Q6.1 8.6 7.3 8.4Z"/><path d="M11.6 6.4Q12.9 6.6 13 8.6Q13 10.6 11.7 10.7Q10.4 10.6 10.3 8.6Q10.4 6.6 11.6 6.4Z"/><path d="M16.4 8.4Q17.7 8.6 17.8 10.4Q17.8 12.2 16.5 12.3Q15.2 12.2 15.1 10.4Q15.2 8.6 16.4 8.4Z"/>`,
  pencil: `<path d="M4.2 19.8Q3.5 20 3.7 19.2L4.9 15Q5 14.6 5.3 14.3L15.4 4.3Q16 3.7 16.6 4.3L19.8 7.4Q20.4 8 19.8 8.6L9.6 18.6Q9.3 18.9 8.9 19Z"/><path d="M14.3 5.5Q16.3 7.9 18.6 9.8"/>`,
  drill: `<path d="M4.4 9.6Q4.4 8.4 5.6 8.4Q6.8 8.4 6.8 9.6L6.7 14.5Q6.7 15.7 5.5 15.7Q4.3 15.7 4.3 14.5Z"/><path d="M17.2 9.5Q17.2 8.3 18.4 8.3Q19.6 8.3 19.6 9.5L19.5 14.4Q19.5 15.6 18.3 15.6Q17.1 15.6 17.1 14.4Z"/><path d="M6.9 12Q12 11.6 17.1 12"/>`,
  play: `<path d="M3.8 9.2Q3.7 8 5 8L7.5 8L13.2 3.2Q14.3 2.4 14.3 3.8L14.3 20.2Q14.3 21.6 13.2 20.8L7.5 16L5 16Q3.7 16 3.8 14.8Z"/><path d="M17.2 8.6Q19.4 12 17.3 15.4"/><path d="M19.9 6.2Q23.2 12 20 17.8"/>`,
  turtle: `<path d="M5.4 15.2Q5.3 8.4 12 8.2Q18.7 8.4 18.6 15.2"/><path d="M5.4 15.2Q12 16.4 18.6 15.2"/><path d="M18.6 12.3Q21.3 11.6 21.5 13.3Q21.6 14.8 19.6 15"/><path d="M8.2 15.9Q7.7 17.5 7.2 18.7"/><path d="M15.8 15.9Q16.3 17.5 16.8 18.7"/><circle class="d" cx="12" cy="12.2" r="1.6"/>`,

  /* --- travel scenarios --- */
  skewer: `<path d="M12.4 3.4Q11.9 10.5 11.6 20.6"/><path d="M8.6 6.6Q8.5 4.8 12.2 4.7Q15.9 4.8 15.8 6.6Q15.9 8.4 12.2 8.5Q8.5 8.4 8.6 6.6Z"/><path d="M8.5 11.2Q8.4 9.4 12.1 9.3Q15.8 9.4 15.7 11.2Q15.8 13 12.1 13.1Q8.4 13 8.5 11.2Z"/><path d="M8.4 15.8Q8.3 14 12 13.9Q15.7 14 15.6 15.8Q15.7 17.6 12 17.7Q8.3 17.6 8.4 15.8Z"/>`,
  store: `<path d="M4.3 9.2Q4.2 8.4 5 8.3L19 8.3Q19.8 8.4 19.7 9.2L19.5 19.4Q19.5 20.2 18.7 20.2L5.3 20.2Q4.5 20.2 4.5 19.4Z"/><path d="M3.4 8.3Q4.7 5.4 6 4.1Q6.3 3.8 6.7 3.8L17.3 3.8Q17.7 3.8 18 4.1Q19.3 5.4 20.6 8.3"/><path d="M9.2 20.1Q9 16 9.2 13.6Q11.6 13.3 14.8 13.6Q15 16 14.8 20.1"/>`,
  boba: `<path d="M6.4 7.7Q6.3 6.9 7.1 6.9L16.9 6.9Q17.7 6.9 17.6 7.7L16.4 19.4Q16.3 20.2 15.5 20.2L8.5 20.2Q7.7 20.2 7.6 19.4Z"/><path d="M13.4 6.9Q15.7 4.6 18.4 3.4"/><circle class="d" cx="10.2" cy="17.2" r="1.5"/><circle class="d" cx="13.8" cy="17.4" r="1.5"/><circle class="d" cx="12" cy="14.2" r="1.5"/>`,
  metro: `<path d="M5.4 7.4Q5.3 4.4 12 4.3Q18.7 4.4 18.6 7.4L18.5 15.3Q18.6 18.3 12 18.4Q5.4 18.3 5.5 15.3Z"/><path d="M6 11.4Q12 12 18 11.4"/><path d="M8.2 18.6Q6.7 19.9 5.4 20.6"/><path d="M15.8 18.6Q17.3 19.9 18.6 20.6"/><circle class="d" cx="8.9" cy="14.9" r="1.4"/><circle class="d" cx="15.1" cy="14.9" r="1.4"/>`,
  taxi: `<path d="M3.4 18Q3.3 13.9 5.5 13Q7 9.5 8.2 8.9Q12 8.4 15.8 8.9Q17 9.5 18.5 13Q20.7 13.9 20.6 18Q20.6 18.8 19.8 18.8L4.2 18.8Q3.4 18.8 3.4 18Z"/><path d="M5.6 13.1Q12 13.9 18.4 13.1"/><path d="M9.6 6.3Q9.6 5.3 10.6 5.3L13.4 5.3Q14.4 5.3 14.4 6.3L14.4 8.6"/><circle class="d" cx="7.3" cy="16.3" r="1.4"/><circle class="d" cx="16.7" cy="16.3" r="1.4"/>`,
  noodles: `<path d="M3.6 11.4Q3.5 10.6 4.3 10.6L19.7 10.6Q20.5 10.6 20.4 11.4Q19.6 19.6 12 19.9Q4.4 19.6 3.6 11.4Z"/><path d="M8.4 10.4Q7.5 7.9 9.1 5.9"/><path d="M12 10.4Q11.1 7.4 12.7 5.1"/><path d="M15.6 10.4Q14.7 7.9 16.3 5.9"/>`,
  hand: `<path d="M8.9 12.6L8.9 4.9Q9 3.6 10.2 3.6Q11.4 3.6 11.5 4.9L11.5 11.3"/><path d="M11.5 6.3Q11.6 5 12.8 5Q14 5 14.1 6.3L14.1 11.7"/><path d="M14.1 8.2Q14.2 6.9 15.4 6.9Q16.6 6.9 16.7 8.2L16.7 12.1"/><path d="M16.7 11.2Q16.8 10 18 10Q19.2 10 19.2 11.2L19.2 14.8Q19.3 20.2 14.1 20.4Q10 20.4 8.4 17.3Q7.2 15 5.9 13.2Q5.1 12 6.2 11.3Q7.3 10.7 8.2 11.9L8.9 12.9"/>`,
  hotel: `<path d="M4.4 19.9Q4.2 12.5 4.4 5.1Q4.4 4.3 5.2 4.3L18.8 4.3Q19.6 4.3 19.6 5.1Q19.8 12.5 19.6 19.9"/><path d="M2.9 20.2Q12 20.7 21.1 20.2"/><path d="M9.8 20Q9.7 16.8 9.9 15.1Q12 14.8 14.1 15.1Q14.3 16.8 14.2 20"/><circle class="d" cx="8.6" cy="8.8" r="1.4"/><circle class="d" cx="15.4" cy="8.8" r="1.4"/>`,
  /* chapter marks for the learning units */
  bulb: `<path d="M12 3.6Q18.4 3.8 18.4 9.4Q18.4 12.4 15.9 14.6Q14.9 15.5 14.9 16.9L9.1 16.9Q9.1 15.5 8.1 14.6Q5.6 12.4 5.6 9.4Q5.6 3.8 12 3.6Z"/><path d="M9.2 18.9Q12 19.4 14.8 18.9"/><path d="M10.2 20.8Q12 21.1 13.8 20.8"/>`,
  mic: `<path d="M12 3.6Q14.9 3.7 14.9 6.6L14.9 11.4Q14.9 14.3 12 14.4Q9.1 14.3 9.1 11.4L9.1 6.6Q9.1 3.7 12 3.6Z"/><path d="M5.6 11.2Q5.4 17.6 12 17.9Q18.6 17.6 18.4 11.2"/><path d="M12 18.1Q11.9 19.6 12 20.6"/>`,
  micOff: `<path d="M14.9 6.4Q14.9 3.7 12 3.6Q9.4 3.7 9.2 5.9"/><path d="M9.1 9.6L9.1 11.4Q9.1 14.3 12 14.4Q13.4 14.4 14.2 13.6"/><path d="M5.6 11.2Q5.5 15.1 8.6 16.9"/><path d="M18.4 11.2Q18.4 13.1 17.6 14.5"/><path d="M4.2 3.9Q12 12 19.8 20.1"/>`,
  eye: `<path d="M2.9 12Q7 6.1 12 6Q17 6.1 21.1 12Q17 17.9 12 18Q7 17.9 2.9 12Z"/><path d="M12 9.1Q14.9 9.2 14.9 12Q14.9 14.8 12 14.9Q9.1 14.8 9.1 12Q9.1 9.2 12 9.1Z"/>`,
  eyeOff: `<path d="M4.4 8.6Q3.4 10.1 2.9 12Q7 17.9 12 18Q13.9 18 15.6 17.2"/><path d="M18.6 15Q20.1 13.7 21.1 12Q17 6.1 12 6Q10.6 6.1 9.4 6.5"/><path d="M9.9 10.1Q9.1 10.9 9.1 12Q9.1 14.8 12 14.9Q13.2 14.9 14 14.1"/><path d="M4.2 3.9Q12 12 19.8 20.1"/>`,
  brush: `<path d="M14.9 3.9Q16.4 3.4 17.4 4.6L19.4 7Q20.3 8.2 19.2 9.1L10.6 16.4Q10.2 16.7 9.7 16.6L6.2 16.1Q5.4 16 5.6 15.2L6.4 11.8Q6.5 11.3 6.9 11Z"/><path d="M13.4 5.9Q15.4 8.5 17.6 10.6"/><path d="M6.4 16.4Q4.4 18.4 3.4 20.4Q5.9 19.9 7.9 18.4"/>`,
  music: `<path d="M9.4 17.4Q9.3 14.4 9.6 8.1Q9.6 6.9 10.8 6.6L18.2 4.4Q19.6 4 19.6 5.4Q19.7 8.6 19.4 14.9"/><path d="M9.5 10.9Q14.5 9.4 19.5 8.1"/><path d="M9.4 14.6Q9.3 17.1 7.4 17.4Q5.4 17.4 5.4 15.6Q5.4 13.8 7.4 13.6Q8.6 13.6 9.4 14.6Z"/><path d="M19.4 12Q19.3 14.5 17.4 14.8Q15.4 14.8 15.4 13Q15.4 11.2 17.4 11Q18.6 11 19.4 12Z"/>`,
  ear: `<path d="M7.4 20.4Q6.4 17.4 6.4 13.9Q6.4 10.4 6.4 8.6Q6.5 3.6 11.9 3.5Q17.4 3.6 17.5 8.6Q17.5 12.1 14.6 13.6Q12.4 14.8 12.4 16.9Q12.4 19.4 10.4 19.5Q8.9 19.5 8.6 18.1"/><path d="M9.9 8.6Q9.9 6.4 11.9 6.4Q13.9 6.4 13.9 8.6"/>`,
  sword: `<path d="M20.4 3.6Q17.1 3.9 14.6 6.4L8.9 12.1Q8.4 12.6 8.9 13.1L10.9 15.1Q11.4 15.6 11.9 15.1L17.6 9.4Q20.1 6.9 20.4 3.6Z"/><path d="M8.4 13.6Q6.4 15.6 4.4 17.6"/><path d="M5.9 14.6Q4.4 16.1 3.6 17.9Q5.4 19.4 6.9 20.4Q8.4 18.6 9.4 17.1"/>`,
  chart: `<path d="M4.4 3.9Q4.2 12 4.4 19.4Q4.4 20.2 5.2 20.2L20.1 20.1"/><path d="M8.4 17.4Q8.3 14.4 8.4 11.9"/><path d="M12.4 17.4Q12.3 12.4 12.4 7.9"/><path d="M16.4 17.4Q16.3 13.9 16.4 10.4"/>`,
  upload: `<path d="M12 15.4Q11.9 9.9 12 4.4"/><path d="M7.4 8.9Q9.8 6.4 12 4.4Q14.2 6.4 16.6 8.9"/><path d="M4.6 14.4Q4.4 19.4 5.6 19.6Q12 20.1 18.4 19.6Q19.6 19.4 19.4 14.4"/>`,
  pulse: `<path d="M3.4 12.4Q5.4 12.3 7.4 12.4L9.4 6.9L12.4 17.4L14.9 12.4Q17.4 12.3 20.6 12.4"/>`,
  check: `<path d="M4.4 12.6Q7.4 15.1 9.9 18.4Q14.4 10.4 19.9 5.6"/>`,
  warn: `<path d="M12 4.3Q12.8 4.1 13.2 4.9L21 18.3Q21.5 19.3 20.4 19.4L3.6 19.4Q2.5 19.3 3 18.3L10.8 4.9Q11.2 4.1 12 4.3Z"/><path d="M12 9.3Q11.9 11.9 12 14.1"/><circle class="d" cx="12" cy="16.8" r="1.5"/>`,
  sprout: `<path d="M12 20.4Q11.9 15.4 12 11.4"/><path d="M12 11.6Q7.4 11.6 5.4 9.4Q3.6 7.4 5.4 5.9Q7.6 4.4 10.4 7.1Q12 8.9 12 11.6Z"/><path d="M12 11.6Q16.6 11.6 18.6 9.4Q20.4 7.4 18.6 5.9Q16.4 4.4 13.6 7.1Q12 8.9 12 11.6Z"/>`,
  basket: `<path d="M3.6 9.4Q3.5 8.4 4.6 8.4L19.4 8.4Q20.5 8.4 20.4 9.4L18.6 18.6Q18.4 20.1 16.9 20.1L7.1 20.1Q5.6 20.1 5.4 18.6Z"/><path d="M8.4 8.4Q9.4 5.4 12 3.6Q14.6 5.4 15.6 8.4"/><path d="M9.4 12.4Q9.3 15 9.6 17.1"/><path d="M14.6 12.4Q14.7 15 14.4 17.1"/>`,
  bento: `<path d="M3.6 6.6Q3.5 5.4 4.8 5.4L19.2 5.4Q20.5 5.4 20.4 6.6L20.4 17.4Q20.5 18.6 19.2 18.6L4.8 18.6Q3.5 18.6 3.6 17.4Z"/><path d="M10.4 5.6Q10.3 12 10.4 18.4"/><path d="M10.6 12Q15.4 12.4 20.2 12"/><circle class="d" cx="6.9" cy="9.9" r="1.5"/>`,
  lock: `<path d="M5.4 12.4Q5.3 11.2 6.5 11.1L17.5 11.1Q18.7 11.2 18.6 12.4L18.4 19Q18.4 20.2 17.2 20.2L6.8 20.2Q5.6 20.2 5.6 19Z"/><path d="M8.2 11Q8.1 4.5 12 4.4Q15.9 4.5 15.8 11"/><circle class="d" cx="12" cy="15.5" r="1.7"/>`,
  trophy: `<path d="M7.4 4.4Q12 3.9 16.6 4.4Q16.8 12.6 12 13.4Q7.2 12.6 7.4 4.4Z"/><path d="M7.4 6.2Q4.2 5.6 4.3 8.1Q4.4 10.6 7.7 10.8"/><path d="M16.6 6.2Q19.8 5.6 19.7 8.1Q19.6 10.6 16.3 10.8"/><path d="M12 13.3Q11.9 15.2 12 16.6"/><path d="M8.2 20.1Q8 17.4 9.4 16.7Q12 16.2 14.6 16.7Q16 17.4 15.8 20.1Q12 20.6 8.2 20.1Z"/>`,
  heart: `<path d="M12 19.5Q4.4 14.3 4.2 9.6Q4.1 5.4 8 5.3Q10.9 5.3 12 8.2Q13.1 5.3 16 5.3Q19.9 5.4 19.8 9.6Q19.6 14.3 12 19.5Z"/>`,
  weather: `<path d="M16.4 4.3Q19.5 4.4 19.5 7.4Q19.5 10.4 16.4 10.5Q13.3 10.4 13.3 7.4Q13.3 4.4 16.4 4.3Z"/><path d="M7.4 19.5Q3.5 19.4 3.5 16Q3.5 12.9 6.8 12.6Q7.5 9.3 11 9.3Q14.2 9.3 15 12Q18.5 12.1 18.5 15.6Q18.5 19.4 15 19.5Z"/>`,
  wave: `<path d="M9.6 12.6L8.1 8.4Q7.7 7.1 8.9 6.7Q10.1 6.3 10.5 7.5L11.7 10.8"/><path d="M11.5 10.2L10.4 6.1Q10.1 4.8 11.3 4.5Q12.5 4.2 12.8 5.4L13.9 9.5"/><path d="M13.7 9.2L13.2 6.5Q13 5.2 14.2 5Q15.4 4.8 15.6 6.1L16.4 10.4"/><path d="M16.3 10.8L16.7 9.4Q17 8.2 18.2 8.5Q19.4 8.8 19.1 10L18.2 14.1Q17 20 12 19.7Q8.2 19.4 6.8 16.5Q5.7 14.3 4.5 12.7Q3.7 11.6 4.7 10.8Q5.8 10.1 6.7 11.2L7.9 12.8"/>`,
  family: `<path d="M8.4 4.7Q10.4 4.8 10.4 6.9Q10.4 9 8.4 9.1Q6.4 9 6.4 6.9Q6.4 4.8 8.4 4.7Z"/><path d="M3.6 19.4Q3.4 12.4 8.4 12.1Q13.4 12.4 13.2 19.4"/><path d="M16.5 7.4Q18.3 7.5 18.3 9.3Q18.3 11.1 16.5 11.2Q14.7 11.1 14.7 9.3Q14.7 7.5 16.5 7.4Z"/><path d="M14.2 19.4Q14.4 14 16.5 13.9Q20.6 14.1 20.4 19.4"/>`,
  question: `<path d="M8.1 8.5Q8 4.4 12.1 4.3Q16.3 4.4 16.3 8.2Q16.3 10.9 13.5 12.1Q12.1 12.8 12.1 14.6L12.1 15.4"/><circle class="d" cx="12.1" cy="19" r="1.7"/>`,
  clock: `<path d="M12 4.2Q19.8 4.4 19.8 12Q19.8 19.6 12 19.8Q4.2 19.6 4.2 12Q4.2 4.4 12 4.2Z"/><path d="M12 7.4Q11.9 10.1 12 12.1Q14.1 13.2 15.9 14.1"/>`,
  bag: `<path d="M5.2 10.4Q5.1 8.8 6.7 8.7L17.3 8.7Q18.9 8.8 18.8 10.4L18.4 18.6Q18.3 20.2 16.7 20.2L7.3 20.2Q5.7 20.2 5.6 18.6Z"/><path d="M8.6 8.6Q8.5 3.9 12 3.8Q15.5 3.9 15.4 8.6"/><path d="M9.4 13.6Q12 14.1 14.6 13.6"/>`,
  run: `<path d="M14.6 3.6Q16.4 3.7 16.4 5.5Q16.4 7.3 14.6 7.4Q12.8 7.3 12.8 5.5Q12.8 3.7 14.6 3.6Z"/><path d="M17.8 11.9Q15.6 10.6 13.6 8.9Q12.4 8 11.3 9.1L7.9 12.4"/><path d="M12.6 10.2Q11.2 11.9 10.4 13.6Q13.6 15 14.6 16.4Q15.4 18.4 15.8 20.4"/><path d="M11.9 14.6Q9.7 16.9 7.2 18.9"/><path d="M6.4 12.9Q5 12.6 3.6 12.9"/>`,
  puzzle: `<path d="M4.4 6.1Q4.3 4.6 5.8 4.5L9.4 4.5Q8.9 2.6 10.9 2.5Q12.9 2.6 12.4 4.5L16 4.5Q17.5 4.6 17.4 6.1L17.4 9.4Q19.4 8.9 19.5 10.9Q19.4 13 17.4 12.4L17.4 15.9Q17.5 17.4 16 17.4L12.6 17.4Q13.1 19.4 11 19.5Q9 19.4 9.5 17.4L5.8 17.4Q4.3 17.4 4.4 15.9Z"/>`,
  gift: `<path d="M4.4 10.6Q4.3 9.4 5.5 9.4L18.5 9.4Q19.7 9.4 19.6 10.6L19.6 12.6Q19.6 13.4 18.8 13.4L5.2 13.4Q4.4 13.4 4.4 12.6Z"/><path d="M5.9 13.5Q5.8 17 5.9 19.4Q5.9 20.2 6.7 20.2L17.3 20.2Q18.1 20.2 18.1 19.4Q18.2 17 18.1 13.5"/><path d="M12 9.3Q11.9 14.9 12 20.1"/><path d="M12 9.2Q9.2 9.4 8 8.2Q6.9 7.1 8 6Q9.2 4.9 12 9.2Z"/><path d="M12 9.2Q14.8 9.4 16 8.2Q17.1 7.1 16 6Q14.8 4.9 12 9.2Z"/>`,
  alert: `<path d="M12 4.3Q12.8 4.1 13.2 4.9L21 18.3Q21.5 19.3 20.4 19.4L3.6 19.4Q2.5 19.3 3 18.3L10.8 4.9Q11.2 4.1 12 4.3Z"/><path d="M12 9.3Q11.9 11.9 12 14.1"/><circle class="d" cx="12" cy="16.8" r="1.5"/>`,
  coin: `<path d="M12 4.5Q19.5 4.7 19.5 12Q19.5 19.3 12 19.5Q4.5 19.3 4.5 12Q4.5 4.7 12 4.5Z"/><path d="M8.9 8.6Q12 11.4 15.1 8.6"/><path d="M12 11.4Q11.9 15.4 12 17.6"/><path d="M8.9 12.6Q12 13.1 15.1 12.6"/><path d="M8.9 15.2Q12 15.7 15.1 15.2"/>`,
  hash: `<path d="M9.6 3.8Q8.5 12 7.7 20.2"/><path d="M16.5 3.8Q15.4 12 14.6 20.2"/><path d="M3.9 8.9Q12 9.6 20.1 8.9"/><path d="M3.7 15Q12 15.7 19.9 15"/>`,
  lantern: `<path d="M12 6.2Q18.8 6.4 18.8 12.2Q18.8 18 12 18.2Q5.2 18 5.2 12.2Q5.2 6.4 12 6.2Z"/><path d="M8.7 6.9Q7.2 12.2 8.7 17.5"/><path d="M15.3 6.9Q16.8 12.2 15.3 17.5"/><path d="M7.9 6.1Q7.8 4.6 8.9 4.5Q12 4.1 15.1 4.5Q16.2 4.6 16.1 6.1"/><path d="M7.9 18.3Q7.8 19.8 8.9 19.9Q12 20.3 15.1 19.9Q16.2 19.8 16.1 18.3"/><path d="M12 20.2Q11.9 21.6 12 22.4"/>`,
};
function icon(name, size) {
  const p = ICONS[name];
  if (!p) return "";
  const s = size || 22;
  /* Optical sizing. One stroke width for chrome keeps the set coherent, but at
     the small end a 2.4px stroke is 14% of the glyph and the counters close up
     — the speaker cone and the turtle shell filled in solid. Marks set inline
     in body text get the lighter weight so they stay open. */
  const cls = s <= 17 ? "ic ic-s" : "ic";
  return `<svg class="${cls}" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true" focusable="false"><g>${p}</g></svg>`;
}
/* index.html writes <span data-ic="map"></span> placeholders so the markup and
   the registry stay one source of truth; everything rendered from JS calls
   icon() directly. */
function hydrateIcons(root) {
  (root || document).querySelectorAll("[data-ic]").forEach(n => {
    if (n.dataset.icDone) return;
    n.dataset.icDone = "1";
    n.innerHTML = icon(n.dataset.ic, n.dataset.icSize ? +n.dataset.icSize : 0);
  });
}
hydrateIcons();

function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
}
/* Doraemon-world confetti sprites — gadget + character emoji, used by confetti()
   in place of the Chiikawa sprite set only when S.theme==="doraemon". */
const DORAEMON_CONFETTI = ["🔔", "🚪", "🍞", "⏰", "🔦", "🐱", "✨"];
function confetti() {
  const box = document.getElementById("confetti");
  const em = S.theme === "doraemon" ? DORAEMON_CONFETTI : ["🌸", "⭐", "💮", "✨", "🎀", "🍡"];
  for (let i = 0; i < 18; i++) {
    const c = el(`<div class="confetto">${em[i % em.length]}</div>`);
    c.style.left = Math.random() * 100 + "vw";
    c.style.animationDelay = (Math.random() * .5) + "s";
    box.appendChild(c); setTimeout(() => c.remove(), 2400);
  }
}
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function sample(a, n, notIdx) { const pool = a.filter((_, i) => i !== notIdx); return shuffle(pool).slice(0, n); }

/* the trio — fan-art SVG renditions of Chiikawa, Hachiware and Usagi
   (personal, non-commercial app; characters © Nagano) */
const MASCOT_NAMES = { chiikawa: "ちいかわ Chiikawa", hachiware: "ハチワレ Hachiware", usagi: "うさぎ Usagi",
                       momonga: "モモンガ Momonga", kurimanju: "くりまんじゅう Kurimanju",
                       rakko: "ラッコ Rakko", shisa: "シーサー Shisa",
                       kani: "カニちゃん Kani-chan", yoroi: "ヨロイさん Yoroi-san", chimera: "あの子 Chimera" };
/* Doraemon-world name map — id -> Doraemon character display name, swapped
   in via activeMascotNames() whenever S.theme==="doraemon". */
const MASCOT_NAMES_DORAEMON = { chiikawa: "のび太 Nobita", hachiware: "ドラえもん Doraemon", usagi: "ジャイアン Gian",
                       momonga: "スネ夫 Suneo", kurimanju: "セワシ Sewashi",
                       rakko: "出木杉 Dekisugi", shisa: "ドラミ Dorami",
                       kani: "ジャイ子 Jaiko", yoroi: "しずか Shizuka", chimera: "ミニドラ Mini-Doraemon" };
function activeMascotNames() { return S.theme === "doraemon" ? MASCOT_NAMES_DORAEMON : MASCOT_NAMES; }
/* cast roster: 3 friends from the start, the rest unlock as she earns XP */
/* index-paired with CAST[].lines below — same order/length per character —
   so a random line index picks matching display text + spoken audio together */
const CAST_SPEAK = {
  chiikawa:  ["今天也加油!", "小小的努力也是努力!", "呜呜…我们一起学吧", "可以的…我觉得可以的!", "呜, 好难…但是不放弃!", "做到了! 太好了…"],
  hachiware: ["太好了!", "没关系, 慢慢来~", "能学会的!", "深呼吸, 一起来!", "错了也没关系哦~", "你今天也很棒!"],
  usagi:     ["呀哈——!!", "乌拉!! 台湾!! 珍珠奶茶!!", "呀哈!", "呀哈!! 好耶!!", "呜哇哇哇!!", "乌拉!!", "呀哈呀哈呀哈!!", "好耶好耶好耶!!", "乌拉乌拉!!", "呜哇啊啊啊!!"],
  momonga:   ["夸我!!", "看我看我!", "我是不是很厉害!!", "再夸一次!! 嘿嘿", "看! 我的分数!! 快看!!", "全世界都该看到这个!!"],
  kani:      ["加油加油!", "好耶!", "✂️ 咔嚓! 学完一课!", "学弟学妹们, 冲啊!", "好耶好耶! 干得漂亮!", "下一课, 出发!"],
  kurimanju: ["哈~ 学完喝一杯奶茶吧", "慢慢学, 慢慢吃~", "唔…慢慢来, 急什么呢", "学完了? 那就休息一下吧~", "哈~ 大家都要慢慢来哦", "慢工出细活儿, 慢慢学~"],
  chimera:   ["一起玩吧~", "嘿嘿, 你进步好快!", "咦? 你藏了什么秘密武器?", "飞呀飞~ 一起去下一关!", "嘿嘿嘿, 猜猜下一题是什么~", "你好厉害, 我都想鼓掌!"],
  rakko:     ["不错。", "台湾之前, 每天一课。", "继续。", "还行。 下一个。", "别停。 你在进步。", "台湾等着你呢。"],
  yoroi:     ["你很努力, 真棒!", "劳动辛苦了!", "每一步都算数, 别灰心!", "你已经做得很好了!", "慢慢来, 我陪着你!", "今天的你, 也很了不起!"],
  shisa:     ["嘿嘿! 今天也练习吧!", "台湾见!", "台湾的夜市很热闹哦!", "路上小心, 一路平安!", "学好这句, 台湾用得上!", "嘿嘿, 离台湾又近一步了!"],
};
/* Doraemon-world dialogue — same ids/thresholds/shape as CAST_SPEAK above,
   index-paired 1:1 with CAST_DORAEMON[].lines below (same order/length per
   character), swapped in via activeCastSpeak() whenever S.theme==="doraemon". */
const CAST_SPEAK_DORAEMON = {
  chiikawa:  ["今天也加油!", "呜呜…好难, 但是我会努力!", "我可以的…我觉得可以的!", "一起学吧, 静香!", "呜, 又错了…不放弃!", "做到了! 太好了…"],
  hachiware: ["没问题! 交给我吧!", "别担心, 慢慢来~", "深呼吸, 一起想办法!", "你能学会的!", "错了也没关系哦~", "太好了! 你今天也很棒!"],
  usagi:     ["嘿呀——!! 上课啦!!", "台湾!! 珍珠奶茶!! 冲啊!!", "嘿呀!! 学完了!!", "好耶好耶好耶!!", "哇哈哈哈!! 我最厉害!!", "冲冲冲!!"],
  momonga:   ["看我的! 我家超厉害的!", "哼哼, 我早就会了!", "我是不是很厉害!!", "再夸我一次!! 嘿嘿", "看! 我的分数! 快看!!", "全世界都该看到这个!!"],
  kani:      ["加油加油! 我陪你!", "好耶! 干得漂亮!", "学完一课啦, 咔嚓!", "偶像都在为你加油哦!", "好耶好耶! 太棒了!", "下一课, 出发!"],
  kurimanju: ["嗯…慢慢来, 急什么呢", "我是从未来来的哦~ 慢慢学", "唔…不急, 一步一步来", "学完了? 那就休息一下吧~", "慢工出细活儿, 慢慢学~", "嗯, 你很努力, 我看在眼里"],
  chimera:   ["一起玩吧~ 呼呼!", "嘿嘿, 你进步好快!", "咦? 猜猜我是谁~", "飞呀飞~ 一起去下一关!", "嘿嘿嘿, 我们人很多哦~", "你好厉害, 我都想鼓掌!"],
  rakko:     ["不错。 继续。", "轻轻松松。", "继续。", "还行。 下一个。", "别停。 你在进步。", "台湾等着你呢。"],
  yoroi:     ["你很努力, 真棒!", "辛苦了! 做得很好!", "每一步都算数, 别灰心!", "你已经做得很好了!", "慢慢来, 我陪着你!", "今天的你, 也很了不起!"],
  shisa:     ["嘿! 今天也练习吧!", "台湾见! 我来带路!", "台湾的夜市很热闹哦!", "路上小心, 一路平安!", "学好这句, 台湾用得上!", "别怕, 有我在!"],
};
let CAST_AUDIO_IDX = null;
fetch("audio/cast/index.json").then(r => r.ok ? r.json() : null).then(j => { CAST_AUDIO_IDX = j; }).catch(() => {});
let castPlayer = null;
/* speak a line "as" a specific cast member — plays that character's own
   voice clip if we generated one for this exact text, otherwise falls back
   to the default narrator voice so nothing ever stays silent */
function speakAs(text, castId, rate, onend) {
  const key = castId + "::" + text;
  if (CAST_AUDIO_IDX && CAST_AUDIO_IDX[key]) {
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (castPlayer) { castPlayer.onended = null; castPlayer.pause(); castPlayer = null; }
    const a = new Audio("audio/cast/" + CAST_AUDIO_IDX[key]);
    if (rate) a.playbackRate = rate;
    if (onend) a.onended = onend;
    castPlayer = a;
    a.play().catch(() => speak(text, rate, onend));
    return;
  }
  speak(text, rate, onend);
}
const CAST = [
  { id: "chiikawa",  unlock: 0,    blurb: "small, brave, tries so hard 🥺", lines: ["今天也加油! (jiāyóu — you got this!)", "小小的努力也是努力! tiny effort still counts!", "呜呜…我们一起学吧 — let's learn together!", "可以的…我觉得可以的! (kěyǐ de — I think we can do it!)", "呜, 好难…但是不放弃! (bù fàngqì — but I won't give up!)", "做到了! 太好了… (zuòdào le — we did it! so glad…)"] },
  { id: "hachiware", unlock: 0,    blurb: "the optimist — 'we can do it!'", lines: ["太好了! ready for a tiny lesson?", "没关系, 慢慢来~ no rush, we'll get there!", "能学会的! we can totally do this!", "深呼吸, 一起来! (shēnhūxī — deep breath, let's go!)", "错了也没关系哦~ (cuò le yě méiguānxi — mistakes are fine too!)", "你今天也很棒! (nǐ jīntiān yě hěn bàng — you're great today too!)"] },
  { id: "usagi",     unlock: 0,    blurb: "pure chaos. pure joy. 呀哈!!", lines: ["呀哈——!! LESSON TIME!!", "乌拉!! 台湾!! 珍珠奶茶!!", "呀哈! quiz? QUIZ!!", "呀哈!! 好耶!!", "呜哇哇哇!! chaos mode!!", "乌拉!!", "呀哈呀哈呀哈!! let's gooo!!", "好耶好耶好耶!! nailed it!!", "乌拉乌拉!! full send!!", "呜哇啊啊啊!! too much fun!!"] },
  { id: "momonga",   unlock: 100,  blurb: "wants ALL the praise", lines: ["夸我!! praise me!! …and yourself too!", "看我看我! now look at your streak!!", "我是不是很厉害!! (wǒ shì bú shì hěn lìhài — aren't I amazing!)", "再夸一次!! 嘿嘿 (zài kuā yí cì — praise me once more!)", "看! 我的分数!! 快看!! (kuài kàn — look, quick, look!)", "全世界都该看到这个!! the whole world should see this!!"] },
  { id: "kani",      unlock: 220,  blurb: "snip snip! your cheeriest senpai", lines: ["加油加油! ✂️ snip those flashcards!", "好耶! another lesson down!", "✂️ 咔嚓! 学完一课! (kāchā — snip, one lesson done!)", "学弟学妹们, 冲啊! (chōng a — go for it, juniors!)", "好耶好耶! 干得漂亮! (gàn de piàoliang — nicely done!)", "下一课, 出发! (chūfā — next lesson, let's launch!)"] },
  { id: "kurimanju", unlock: 360,  blurb: "sleepy gourmet, chill vibes. 哈~", lines: ["哈~ 学完喝一杯奶茶吧 (milk tea after this)", "慢慢学, 慢慢吃~ learn slow, eat slow", "唔…慢慢来, 急什么呢 (bié zháojí — no need to rush)", "学完了? 那就休息一下吧~ (xiūxi yíxià — take a little rest)", "哈~ 大家都要慢慢来哦 (everyone should take it slow)", "慢工出细活儿, 慢慢学~ good things take time"] },
  { id: "chimera",   unlock: 520,  blurb: "mysterious lil winged friend", lines: ["一起玩吧~ let's play a round!", "嘿嘿, 你进步好快! you're getting fast!", "咦? 你藏了什么秘密武器? (mìmì wǔqì — got a secret weapon?)", "飞呀飞~ 一起去下一关! (fēi ya fēi — flying off to the next round!)", "嘿嘿嘿, 猜猜下一题是什么~ guess what's next~", "你好厉害, 我都想鼓掌! (gǔzhǎng — makes me want to clap!)"] },
  { id: "rakko",     unlock: 700,  blurb: "the cool 討伐 pro senpai", lines: ["不错。 keep training.", "台湾之前, 每天一课。 one lesson a day.", "继续。 (jìxù — continue.)", "还行。 下一个。 (hái xíng — not bad. next.)", "别停。 你在进步。 (bié tíng — don't stop. you're improving.)", "台湾等着你呢。 (Táiwān děngzhe nǐ ne — Taiwan's waiting for you.)"] },
  { id: "yoroi",     unlock: 900,  blurb: "kindest knight, biggest fan of effort", lines: ["你很努力, 真棒! so diligent!", "劳动辛苦了! good work today!", "每一步都算数, 别灰心! (měi yí bù dōu suànshù — every step counts, don't lose heart!)", "你已经做得很好了! (yǐjīng zuò de hěn hǎo le — you're already doing so well!)", "慢慢来, 我陪着你! (wǒ péizhe nǐ — take your time, I'm with you!)", "今天的你, 也很了不起! (hěn liǎobùqǐ — today's you is amazing too!)"] },
  { id: "shisa",     unlock: 1100, blurb: "guardian of the trip! 一路平安", lines: ["嘿嘿! 今天也练习吧!", "台湾见! see you in Taiwan!", "台湾的夜市很热闹哦! (yèshì hěn rènao — the night markets are so lively!)", "路上小心, 一路平安! (yílù píng'ān — safe travels, stay safe!)", "学好这句, 台湾用得上! (yòng de shàng — you'll actually use this in Taiwan!)", "嘿嘿, 离台湾又近一步了! (yòu jìn yí bù le — one step closer to Taiwan!)"] },
];
/* Doraemon-world cast roster — same ids/unlock thresholds as CAST above,
   index-paired 1:1 with CAST_SPEAK_DORAEMON (same order/length per character). */
const CAST_DORAEMON = [
  { id: "chiikawa",  unlock: 0,    blurb: "earnest, clumsy, tries so hard 🥺", lines: ["今天也加油! (jiāyóu — you got this today too!)", "呜呜…好难, 但是我会努力! (kùnnán — it's hard, but I'll try!)", "我可以的…我觉得可以的! (wǒ kěyǐ de — I think I can do it!)", "一起学吧, 静香! (yìqǐ xué ba — let's study together!)", "呜, 又错了…不放弃! (bù fàngqì — got it wrong again… but not giving up!)", "做到了! 太好了… (zuòdào le — I did it! so glad…)"] },
  { id: "hachiware", unlock: 0,    blurb: "the reassuring helper — loves dorayaki", lines: ["没问题! 交给我吧! (jiāo gěi wǒ ba — no problem, leave it to me!)", "别担心, 慢慢来~ (bié dānxīn — don't worry, take your time~)", "深呼吸, 一起想办法! (yìqǐ xiǎng bànfǎ — deep breath, let's figure it out together!)", "你能学会的! (nǐ néng xuéhuì de — you can learn this!)", "错了也没关系哦~ (cuò le yě méiguānxi — it's okay to get it wrong too~)", "太好了! 你今天也很棒! (nǐ jīntiān yě hěn bàng — great, you're awesome today too!)"] },
  { id: "usagi",     unlock: 0,    blurb: "loud, brash, big-voiced chaos energy", lines: ["嘿呀——!! 上课啦!! (shàngkè la — class time!!)", "台湾!! 珍珠奶茶!! 冲啊!! (chōng a — Taiwan!! bubble tea!! CHARGE!!)", "嘿呀!! 学完了!! (xué wán le — done studying!!)", "好耶好耶好耶!! (hǎo yē — yesss yesss yesss!!)", "哇哈哈哈!! 我最厉害!! (wǒ zuì lìhài — I'm the strongest!!)", "冲冲冲!! (chōng — GO GO GO!!)"] },
  { id: "momonga",   unlock: 100,  blurb: "boastful showoff, loves bragging", lines: ["看我的! 我家超厉害的! (wǒ jiā chāo lìhài de — check this out! my family's amazing!)", "哼哼, 我早就会了! (wǒ zǎo jiù huì le — hmph, I already knew this!)", "我是不是很厉害!! (wǒ shì bú shì hěn lìhài — aren't I amazing!)", "再夸我一次!! 嘿嘿 (zài kuā wǒ yí cì — praise me once more!! heh heh)", "看! 我的分数! 快看!! (kuài kàn — look, my score, quick, look!!)", "全世界都该看到这个!! (quán shìjiè — the whole world should see this!!)"] },
  { id: "kani",      unlock: 220,  blurb: "cheery, blunt, idol-obsessed", lines: ["加油加油! 我陪你! (wǒ péi nǐ — go go go, I'm with you!)", "好耶! 干得漂亮! (gàn de piàoliang — yay! nicely done!)", "学完一课啦, 咔嚓! (kāchā — snip, one lesson done!)", "偶像都在为你加油哦! (ǒuxiàng — even the idols are cheering for you!)", "好耶好耶! 太棒了! (tài bàng le — yay yay, so great!)", "下一课, 出发! (chūfā — next lesson, let's launch!)"] },
  { id: "kurimanju", unlock: 360,  blurb: "calm, wise-beyond-years, sleepy elder", lines: ["嗯…慢慢来, 急什么呢 (bié zháojí — hm, take your time, no need to rush)", "我是从未来来的哦~ 慢慢学 (wèilái — I'm from the future, you know~ study slowly)", "唔…不急, 一步一步来 (yí bù yí bù lái — no rush, one step at a time)", "学完了? 那就休息一下吧~ (xiūxi yíxià — done studying? then rest a little~)", "慢工出细活儿, 慢慢学~ (màn gōng chū xìhuór — good things take time~)", "嗯, 你很努力, 我看在眼里 (wǒ kàn zài yǎnlǐ — you're trying hard, I see it)"] },
  { id: "chimera",   unlock: 520,  blurb: "small, mysterious, playful mini swarm", lines: ["一起玩吧~ 呼呼! (yìqǐ wán ba — let's play together~ whee!)", "嘿嘿, 你进步好快! (jìnbù hǎo kuài — heh heh, you're improving so fast!)", "咦? 猜猜我是谁~ (cāicāi wǒ shì shéi — huh? guess who I am~)", "飞呀飞~ 一起去下一关! (fēi ya fēi — flying off to the next round!)", "嘿嘿嘿, 我们人很多哦~ (wǒmen rén hěn duō — heh heh, there's a lot of us~)", "你好厉害, 我都想鼓掌! (gǔzhǎng — you're so good, makes me want to clap!)"] },
  { id: "rakko",     unlock: 700,  blurb: "cool, effortlessly excellent, understated", lines: ["不错。 继续。 (búcuò — not bad. keep going.)", "轻轻松松。 (qīngqīngsōngsōng — easy, no big deal.)", "继续。 (jìxù — continue.)", "还行。 下一个。 (hái xíng — not bad. next.)", "别停。 你在进步。 (bié tíng — don't stop. you're improving.)", "台湾等着你呢。 (Táiwān děngzhe nǐ ne — Taiwan's waiting for you.)"] },
  { id: "yoroi",     unlock: 900,  blurb: "kindest, most encouraging, gentle warmth", lines: ["你很努力, 真棒! (nǐ hěn nǔlì — you're so diligent, wonderful!)", "辛苦了! 做得很好! (xīnkǔ le — good work, well done!)", "每一步都算数, 别灰心! (měi yí bù dōu suànshù — every step counts, don't lose heart!)", "你已经做得很好了! (yǐjīng zuò de hěn hǎo le — you're already doing so well!)", "慢慢来, 我陪着你! (wǒ péizhe nǐ — take your time, I'm with you!)", "今天的你, 也很了不起! (hěn liǎobùqǐ — today's you is amazing too!)"] },
  { id: "shisa",     unlock: 1100, blurb: "capable guide, guardian of the trip", lines: ["嘿! 今天也练习吧! (jīntiān yě liànxí ba — hey! let's practice today too!)", "台湾见! 我来带路! (wǒ lái dàilù — see you in Taiwan! I'll lead the way!)", "台湾的夜市很热闹哦! (yèshì hěn rènao — the night markets are so lively!)", "路上小心, 一路平安! (yílù píng'ān — safe travels, stay safe!)", "学好这句, 台湾用得上! (yòng de shàng — you'll actually use this in Taiwan!)", "别怕, 有我在! (yǒu wǒ zài — don't be afraid, I've got you!)"] },
];
function activeCast() { return S.theme === "doraemon" ? CAST_DORAEMON : CAST; }
function activeCastSpeak() { return S.theme === "doraemon" ? CAST_SPEAK_DORAEMON : CAST_SPEAK; }
function unlockedCast() { return activeCast().filter(c => S.xp >= c.unlock); }

/* snack shelf: foods from the show + taiwan treats — each teaches its Chinese name.
   chats.js ships the full 30-food set with real order-phrases; this is the fallback. */
const SNACKS_FALLBACK = [
  { id: "ramen",    emoji: "🍜", name: "Ron-style ramen",   hanzi: "拉面",     pinyin: "lāmiàn",        en: "ramen" },
  { id: "hamburg",  emoji: "🍖", name: "reward hamburg steak", hanzi: "汉堡排", pinyin: "hànbǎopái",    en: "hamburg steak" },
  { id: "parfait",  emoji: "🍨", name: "celebration parfait", hanzi: "圣代",   pinyin: "shèngdài",      en: "parfait / sundae" },
  { id: "onigiri",  emoji: "🍙", name: "onigiri",           hanzi: "饭团",     pinyin: "fàntuán",       en: "rice ball" },
  { id: "pancake",  emoji: "🥞", name: "fluffy pancakes",   hanzi: "松饼",     pinyin: "sōngbǐng",      en: "pancakes" },
  { id: "beer",     emoji: "🍺", name: "kurimanju's usual", hanzi: "啤酒",     pinyin: "píjiǔ",         en: "beer" },
  { id: "edamame",  emoji: "🫛", name: "beer snack edamame", hanzi: "毛豆",    pinyin: "máodòu",        en: "edamame" },
  { id: "boba",     emoji: "🧋", name: "Taiwan boba",       hanzi: "珍珠奶茶", pinyin: "zhēnzhū nǎichá", en: "bubble milk tea" },
  { id: "xlb",      emoji: "🥟", name: "soup dumplings",    hanzi: "小笼包",   pinyin: "xiǎolóngbāo",   en: "soup dumplings" },
  { id: "jipai",    emoji: "🍗", name: "night-market chicken", hanzi: "鸡排",  pinyin: "jīpái",         en: "fried chicken cutlet" },
  { id: "mangoice", emoji: "🥭", name: "mango shaved ice",  hanzi: "芒果冰",   pinyin: "mángguǒbīng",   en: "mango ice" },
  { id: "sweetpotato", emoji: "🍠", name: "roasted sweet potato", hanzi: "烤地瓜", pinyin: "kǎo dìguā",  en: "roast sweet potato" },
];
const SNACKS = (window.YAHA_FOODS && window.YAHA_FOODS.length >= 12) ? window.YAHA_FOODS : SNACKS_FALLBACK;
function awardSnack() {
  S.snacks = S.snacks || {};
  const snack = shuffle(SNACKS)[0];
  S.snacks[snack.id] = (S.snacks[snack.id] || 0) + 1;
  save();
  setTimeout(() => { toast(`${snack.emoji} got a snack: ${snack.hanzi} ${snack.pinyin}!`); speak(snack.hanzi); }, 1200);
}
function checkUnlocks() {
  S.metFriends = S.metFriends || {};
  const fresh = unlockedCast().filter(c => !S.metFriends[c.id] && c.unlock > 0);
  fresh.forEach(c => S.metFriends[c.id] = true);
  save();
  if (fresh.length) {
    const c = fresh[0];
    confetti();
    const uclip = (typeof animGIF === "function" && animGIF("celebrate", 140)) || "";
    const ov = el(`<div class="unlock-pop"><div class="card pink bigcard">
        ${uclip ? `<div class="done-clip">${uclip}</div>` : ""}
        <div class="wobble" ${uclip ? 'style="display:none"' : ""}>${mascotSVG(c.id, 110)}</div>
        <h3>新朋友! new friend!</h3>
        <div><b>${esc(activeMascotNames()[c.id])}</b></div>
        <div class="muted">${esc(c.blurb)}</div>
        <button class="btn yellow" style="margin-top:10px">哇!!</button></div></div>`);
    ov.querySelector("button").onclick = () => ov.remove();
    document.body.appendChild(ov);
  }
}

/* local-only art overrides: drop chars/<id>.png next to the app (gitignored,
   never pushed) and that character uses the image instead of the drawn SVG */
const LOCAL_ART = {}, LOCAL_SCENES = {};
/* Doraemon-world theme: maps each chiikawa-cast id -> the matching Doraemon-cast
   art file id (chars/doraemon_*.png, sourced separately, real dialogue content
   is phase 2 — this pass only wires which image shows when S.theme === "doraemon"). */
const THEME_ART_DORAEMON = {
  hachiware: "doraemon_hachiware", chiikawa: "doraemon_nobita", usagi: "doraemon_gian",
  momonga: "doraemon_suneo", yoroi: "doraemon_shizuka", rakko: "doraemon_dekisugi",
  shisa: "doraemon_dorami", kani: "doraemon_jaiko", kurimanju: "doraemon_sewashi",
  chimera: "doraemon_mini",
};
// local-art probe only where it can exist (jzn's machine) — keeps the public site's console clean
fetch("chars/manifest.json").then(r => r.ok ? r.json() : null).then(m => {
  if (!m) return;
  (m.chars || []).forEach(k => { LOCAL_ART[k] = `chars/${k}.png`; });
  Object.entries(m.scenes || {}).forEach(([k, f]) => { LOCAL_SCENES[k] = `chars/${f}`; });
  // wallpaper override removed — the path map needs the clean meadow background
  const brand = document.getElementById("brandMascot");
  if (brand) brand.innerHTML = mascotSVG(S.theme === "doraemon" ? "hachiware" : "usagi", 38);
  if (document.querySelector(".path-hero, .vi-focus-hero")) renderPath(false);
}).catch(() => {});

// real show-art snack overrides: chars/food/<id>.png + manifest, shipped publicly —
// listed foods render their real fan-art image instead of the plain emoji.
const LOCAL_FOOD = {};
fetch("chars/food/manifest.json").then(r => r.ok ? r.json() : null).then(m => {
  if (!m) return;
  (m.foods || []).forEach(k => { LOCAL_FOOD[k] = `chars/food/${k}.png`; });
}).catch(() => {});
function snackArt(sn, size) {
  const s = size || 40;
  if (LOCAL_FOOD[sn.id]) return `<img src="${LOCAL_FOOD[sn.id]}" width="${s}" height="${s}" style="object-fit:cover;border-radius:10px" alt="">`;
  // designed "sticker snack" fallback for entries with no real show-art PNG
  // (never a bare unstyled emoji) — see .snack-emoji in style.css
  return `<div class="snack-emoji" style="width:${s}px;height:${s}px;font-size:${Math.round(s * 0.55)}px">${sn.emoji}</div>`;
}

function mascotSVG(kind, size) {
  const s = size || 96;
  const themeKind = (S.theme === "doraemon" && THEME_ART_DORAEMON[kind]) ? THEME_ART_DORAEMON[kind] : kind;
  if (LOCAL_ART[themeKind]) return `<img src="${LOCAL_ART[themeKind]}" width="${s}" height="${s}" class="mascot-${kind}" style="object-fit:contain" alt="">`;
  return "";
}
document.getElementById("brandMascot").innerHTML = mascotSVG(S.theme === "doraemon" ? "hachiware" : "usagi", 38);
// The standalone profiles remain independent; the connected view follows the authenticated account.
const brandName = document.querySelector("#brand .brand-name");
if (PRIVATE_MODE) {
  brandName.textContent = activeProfileName();
} else {
  const picker = document.createElement("select");
  picker.id = "activeProfilePicker";
  picker.setAttribute("aria-label", QQ_VI ? "Chọn hồ sơ" : "Choose profile");
  allProfileNames().forEach(name => { const option = document.createElement("option"); option.value = name; option.textContent = name; option.selected = name === activeProfileName(); picker.append(option); });
  picker.onchange = () => switchProfile(picker.value);
  brandName.replaceChildren(picker);
}


/* ================= router ================= */
const tabs = document.querySelectorAll("#tabs .tab, #sideNav .tab");
tabs.forEach(b => b.addEventListener("click", () => go(b.dataset.tab)));
function go(tab) {
  if (HSK3_FOCUSED && (tab === "talk" || tab === "phrases")) tab = "home";
  if (PRIVATE_MODE && window.QQLearning?.summary?.error === "access_ended") return;
  tabs.forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  // kill any in-flight lesson so its pending auto-advance can't fire into a
  // screen that no longer exists
  if (window.__yahaKillSession) { window.__yahaKillSession(); window.__yahaKillSession = null; }
  speechSynthesis && speechSynthesis.cancel();
  ({ home: renderPath, learn: renderPath, cards: renderReview, quiz: renderPractice,
     phrases: renderTravel, talk: renderTalk, profile: renderProfile }[tab] || renderPath)();
  window.scrollTo(0, 0);
  maybePeek();
  renderSideStats();
}

/* ================= theme (chiikawa / doraemon world) =================
   chiikawa is the default: dataset.theme stays empty/absent for it, so
   [data-theme="doraemon"] CSS only ever matches the non-default state. */
function applyTheme() {
  document.documentElement.dataset.theme = S.theme === "doraemon" ? "doraemon" : "";
  const btn = document.getElementById("themeToggle");
  if (btn) {
    const isDoraemon = S.theme === "doraemon";
    btn.innerHTML = icon(isDoraemon ? "bell" : "cat", 15);
    btn.title = isDoraemon ? "switch to Chiikawa world" : "switch to Doraemon world";
  }
  const brand = document.getElementById("brandMascot");
  if (brand) brand.innerHTML = mascotSVG(S.theme === "doraemon" ? "hachiware" : "usagi", 38);
  const profileBtn = document.getElementById("profileBtn");
  if (profileBtn) profileBtn.innerHTML = icon(S.theme === "doraemon" ? "door" : "bloom", 19);
  // renderPath/etc live in path.js, loaded after app.js — on the very first
  // applyTheme() call (right after S loads) path.js hasn't run yet, so skip
  // the redraw here; path.js's own initial go("home") picks up the dataset
  // (already set above) on its first render. Later calls (theme toggle) are
  // always post-load, so the redraw fires normally.
  if (typeof renderPath === "function") {
    const active = document.querySelector("#tabs .tab.active, #sideNav .tab.active");
    go(active ? active.dataset.tab : "home");
  }
}
const themeToggleBtn = document.getElementById("themeToggle");
if (themeToggleBtn) themeToggleBtn.onclick = () => { S.theme = S.theme === "doraemon" ? "chiikawa" : "doraemon"; save(); applyTheme(); };
applyTheme();

/* desktop-only persistent status rail (≥900px; harmless no-op elsewhere) */
function renderSideStats() {
  const rail = document.getElementById("sideStats");
  if (!rail) return;
  rail.innerHTML = "";
  try {
    const xp = S.xp || 0;
    const li = levelInfo(xp);
    const due = dueCards();
    const learned = learnedWordCount();
    const total = courseWordTotal();
    rail.append(el(`<div class="card wob sidebar-card">
        <div class="sidebar-id">
          <span class="sidebar-avatar">${art(S.theme === "doraemon" ? "hachiware" : "usagi", "happy", 64)}</span>
          <div class="sidebar-idtext">
            <div class="lic-lv" style="margin-left:0">LV${li.lv}</div>
            <div class="lic-rank" style="margin:2px 0 0">${esc(li.title)}<br><span class="muted">${esc(li.titleEn)}</span></div>
          </div>
        </div>
        <div class="lic-xpbar sidebar-xpbar"><div class="lic-xpfill" style="width:${li.pct}%"></div></div>
        <div class="lic-xptext">✨ ${xp} xp${li.need ? ` · ${li.need} to LV${li.lv + 1}` : " · MAX RANK"}</div>
      </div>`));
    rail.append(el(`<div class="card wob sidebar-card sidebar-chips">
        <span class="chip">${icon("flame", 15)} ${(S.streak && S.streak.count) || 0} day streak</span>
        <span class="chip ${todayXP() >= DAY_GOAL ? "chip-done" : ""}">${icon("spark", 15)} ${Math.min(todayXP(), DAY_GOAL)}/${DAY_GOAL} today</span>
        <span class="chip">${isMainlandCourse() ? icon("map", 15) + " HSK 2 (3.0)" : icon("plane", 15) + " " + tripDays() + " days to Taiwan"}</span>
        <span class="chip">${icon("book", 15)} ${learned}/${total} words</span>
      </div>`));
    if (due.length > 0) {
      const btn = el(`<button class="btn small pink sidebar-review-btn">${icon("cards", 17)} ${due.length} due — review now</button>`);
      btn.onclick = () => startReview(renderPath);
      rail.append(btn);
    }
  } catch (e) { /* defensive: never let the rail crash boot/render */ }
}
/* a friend occasionally peeks in to cheer */
function maybePeek() {
  if (Math.random() > 0.22 || document.querySelector(".peek")) return;
  // usagi is the favorite — she's the app's namesake, so she peeks in most of the time
  const c = Math.random() < 0.62 ? activeCast().find(x => x.id === "usagi") : shuffle(unlockedCast())[0];
  const idx = Math.floor(Math.random() * c.lines.length);
  const line = c.lines[idx];
  const pk = el(`<button class="peek">${mascotSVG(c.id, 64)}</button>`);
  pk.onclick = () => {
    toast(line);
    const spoken = (activeCastSpeak()[c.id] || [])[idx];
    if (spoken) speakAs(spoken, c.id);
    pk.remove();
  };
  document.body.appendChild(pk);
  setTimeout(() => pk.remove(), 6000);
}
function renderStreak() { document.getElementById("streakN").textContent = S.streak.count; }

function mixContinueBtn() { return null; }

/* ================= home ================= */
/* ================= dictionary ================= */
const LEX = (() => {
  const seen = new Set(), out = [];
  const push = (hanzi, pinyin, en, src) => {
    if (!hanzi || seen.has(hanzi)) return;
    seen.add(hanzi); out.push({ hanzi, pinyin, en, src });
  };
  MAINLAND_VOCAB.forEach(v => push(v.hanzi, v.pinyin, v.en, "Mainland Mandarin"));
  MAINLAND.forEach(unit => unit.dialogue.turns.forEach(t => push(t.hanzi, t.pinyin, t.en, "mainland dialogue")));
  D.vocab.forEach(v => push(v.hanzi, v.pinyin, v.en, "HSK1"));
  D.phrases.forEach(p => push(p.hanzi, p.pinyin, p.en, "phrase"));
  T.scenarios.forEach(s => s.phrases.forEach(p => push(p.hanzi, p.pinyin, p.en, "travel")));
  SNACKS.forEach(f => push(f.hanzi, f.pinyin, f.en, "food"));
  D.dialogues.concat(T.dialogues).forEach(d => d.turns.forEach(t => push(t.hanzi, t.pinyin, t.en, "line")));
  return out;
})();
const stripTones = s => (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[\s'’-]/g, "").toLowerCase();

/* Taiwan writes traditional — show 繁體 alongside wherever she'll read signs/menus */
const TRAD = window.YAHA_TRAD || {}, TRAD_CHAR = window.YAHA_TRAD_CHAR || {};
function tradOf(s) {
  if (!s) return null;
  if (TRAD[s]) return TRAD[s];
  // piecewise over hanzi runs: phrase map first, then per-char fallback
  const out = s.replace(/[一-鿿]+/g, run =>
    TRAD[run] || [...run].map(c => TRAD_CHAR[c] || c).join(""));
  return out !== s ? out : null;
}
const tradChip = s => {
  if (isMainlandCourse()) return "";
  const t = tradOf(s);
  return t ? `<div class="tradline">繁 ${esc(t)} <span class="muted" style="font-size:.68rem">(what Taiwan signs use)</span></div>` : "";
};

function wordPopup(w) {
  speakWord(w);
  const chars = [...w.hanzi].filter(c => /[一-鿿]/.test(c));
  const ov = el(`<div class="unlock-pop"><div class="card bigcard" style="max-width:340px;width:100%">
      <div class="hanzi-lg">${esc(w.hanzi)}</div>${tradChip(w.hanzi)}
      <div class="pinyin">${esc(w.pinyin)}</div><div class="en">${esc(w.en)}</div>
      <div class="cardrow"><button class="iconbtn" id="wpS" title="play">${icon("play", 26)}</button><button class="iconbtn" id="wpSlow" title="play slowly">${icon("turtle", 26)}</button></div>
      ${chars.length ? `<div class="muted" style="margin-top:8px">tap a character to see its strokes:</div>
      <div class="cardrow" id="wpChars">${chars.map(c => `<button class="tile" data-c="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      <div id="wpWriter" style="display:none;margin:8px auto 0;width:170px;height:170px;background:var(--card);border:2px solid var(--line);border-radius:16px"></div>` : ""}
      <button class="btn small pink" id="wpX" style="margin-top:10px">close</button>
    </div></div>`);
  ov.querySelector("#wpS").onclick = () => speakWord(w);
  ov.querySelector("#wpSlow").onclick = () => speakWord(w, 0.5);
  ov.querySelector("#wpX").onclick = () => ov.remove();
  ov.addEventListener("click", e => { if (e.target === ov) ov.remove(); });
  ov.querySelectorAll("#wpChars .tile").forEach(t => t.onclick = () => {
    const c = t.dataset.c;
    const box = ov.querySelector("#wpWriter");
    box.style.display = "block"; box.innerHTML = "";
    speak(c);
    const single = LEX.find(x => x.hanzi === c);
    if (window.HanziWriter && window.YAHA_STROKES && window.YAHA_STROKES[c]) {
      HanziWriter.create(box, c, { width: 166, height: 166, padding: 8, showOutline: true,
        strokeColor: "#4a3b30", outlineColor: "#eadfd2",
        charDataLoader: (ch, done) => done(window.YAHA_STROKES[ch]) }).animateCharacter();
    } else box.textContent = c;
    if (single) toast(`${c} = ${single.pinyin} · ${single.en}`);
  });
  document.body.appendChild(ov);
}

function renderDict() {
  view.innerHTML = "";
  view.append(
    el(`<div class="backrow"><button class="iconbtn" id="bk">←</button><h3 style="margin:0;display:flex;align-items:center;gap:6px">${icon("search", 18)} Dictionary <span class="muted">${LEX.length} entries</span></h3></div>`),
    el(`<input id="dictQ" type="search" placeholder="hanzi · pinyin (ni hao) · english" autocomplete="off"
        style="width:100%;padding:12px;border:2.5px solid var(--line);border-radius:16px;font-size:1rem;font-family:inherit;background:var(--card)">`)
  );
  const res = el(`<div></div>`);
  view.append(res);
  const show = q => {
    res.innerHTML = "";
    q = q.trim();
    const nq = stripTones(q);
    const hits = !q ? LEX.slice(0, 25)
      : LEX.filter(w => w.hanzi.includes(q) || stripTones(w.pinyin).includes(nq) || w.en.toLowerCase().replace(/\s/g, "").includes(nq)).slice(0, 40);
    if (!hits.length) { res.append(el(`<div class="card center muted">nothing found — try pinyin without tones, like "nihao"</div>`)); return; }
    hits.forEach(w => {
      const t = tradOf(w.hanzi);
      const row = el(`<button class="lesson"><span class="linfo"><span class="ltitle">${esc(w.hanzi)}${t ? ` <span class="muted" style="font-weight:400">繁 ${esc(t)}</span>` : ""} <span class="pinyin" style="font-size:.9rem">${esc(w.pinyin)}</span></span>
        <br><span class="lsub">${esc(w.en)}</span></span><span class="badge">${esc(w.src)}</span></button>`);
      row.onclick = () => wordPopup(w);
      res.append(row);
    });
  };
  const q = document.getElementById("dictQ");
  q.oninput = () => show(q.value);
  q.focus();
  show("");
  document.getElementById("bk").onclick = () => go("home");
}
document.getElementById("dictBtn").onclick = () => { speechSynthesis && speechSynthesis.cancel(); renderDict(); };
document.getElementById("profileBtn").onclick = () => { speechSynthesis && speechSynthesis.cancel(); renderProfile(); };

/* pinyin visibility: Rachel can hide pinyin to force real character reading.
   Hidden pinyin is blurred, and a tap on it peeks (recall first, verify after). */
function applyPinyinPref() {
  document.body.classList.toggle("hide-pinyin", S.showPinyin === false);
  const b = document.getElementById("pinBtn");
  if (b) b.classList.toggle("off", S.showPinyin === false);
}
function togglePinyin() {
  S.showPinyin = S.showPinyin === false ? true : false;
  save(); applyPinyinPref();
  // Doraemon world: hiding pinyin frames the reveal-on-tap as the Small Light
  // (スモールライト) / Translation Konnyaku (ほんやくコンニャク) gag instead of
  // the plain Chiikawa copy — toast text only, gated on S.theme.
  if (S.theme === "doraemon") {
    toast(S.showPinyin === false ? "🔦 small light on — tap any blurred pinyin to shrink the mystery!" : "🍡 konnyaku translated — 拼音 shown");
  } else {
    toast(S.showPinyin === false ? "拼音 hidden — tap any blurred pinyin to peek 👀" : "拼音 shown");
  }
}
document.getElementById("pinBtn").onclick = togglePinyin;
applyPinyinPref();
document.addEventListener("click", e => {
  if (S.showPinyin !== false) return;
  const p = e.target.closest(".pinyin, .ch-pin");
  if (p && !p.closest("button")) p.classList.toggle("reveal");
});

/* ================= friends & snacks ================= */
function renderFriendsInto(view) {
  // Doraemon world: reskins both the Friends header/blurb below and the
  // Snack Shelf → 4D Pocket header further down, both gated on this flag.
  const isPocket = S.theme === "doraemon";
  view.append(el(`<h3 style="margin:16px 4px 4px">${isPocket ? icon("bell", 17) + " Nobita's Neighborhood" : icon("basket", 17) + " Friends"} <span class="muted">${unlockedCast().length}/${activeCast().length}</span></h3>`),
    el(`<div class="muted" style="margin:0 4px 8px">${isPocket ? "everyone from the 22nd century (and next door) — keep learning to meet them all!" : "everyone from the meadow — keep learning to meet them all!"}</div>`));
  const grid = el(`<div class="friendgrid"></div>`);
  activeCast().forEach(c => {
    const got = S.xp >= c.unlock;
    const cell = el(`<button class="card friendcell ${got ? "" : "locked"}">
        <span class="${got ? "" : "locked-mascot"}">${mascotSVG(c.id, 74)}</span>
        <div class="fname">${got ? esc(activeMascotNames()[c.id]) : "???"}</div>
        <div class="muted" style="font-size:.72rem">${got ? esc(c.blurb) : "unlocks at " + c.unlock + " ✨xp"}</div>
      </button>`);
    cell.onclick = () => {
      if (!got) { toast(`${c.unlock - S.xp} more ✨xp to meet this friend!`); return; }
      const idx = Math.floor(Math.random() * c.lines.length);
      toast(c.lines[idx]);
      const spoken = (activeCastSpeak()[c.id] || [])[idx];
      if (spoken) speakAs(spoken, c.id);
    };
    grid.appendChild(cell);
  });
  view.append(grid);
  // Doraemon world: the collectible-snack shelf reskins as the 4D Pocket
  // (四次元ポケット) — header copy + a scalloped pocket-mouth border on the
  // shelf container, both gated on S.theme==="doraemon" (isPocket, set above).
  view.append(el(`<h3 style="margin:16px 4px 4px">${isPocket ? icon("bag", 17) + " Doraemon's Pocket" : icon("bento", 17) + " Snack shelf"} <span class="muted">${Object.keys(S.snacks || {}).length}/${SNACKS.length}</span></h3>`),
    el(`<div class="muted" style="margin:0 4px 8px">${isPocket ? "reach in and pull out a treat — win one from quizzes & reviews, then tap it to learn its Chinese name!" : "win snacks from quizzes & reviews — tap one to learn its Chinese name!"}</div>`));
  const shelf = el(`<div class="friendgrid snacks${isPocket ? " pocket-shelf" : ""}"></div>`);
  SNACKS.forEach(sn => {
    const n = (S.snacks || {})[sn.id] || 0;
    const art = n ? snackArt(sn, 46) : null;
    const cell = el(`<button class="card friendcell ${n ? "" : "locked"}">
        ${art ? art : `<span style="font-size:2.2rem${n ? "" : ";filter:grayscale(1);opacity:.45"}">${sn.emoji}</span>`}
        <div class="fname">${n ? esc(sn.hanzi) : "???"}</div>
        <div class="muted" style="font-size:.72rem">${n ? esc(sn.pinyin) + (n > 1 ? " ×" + n : "") : esc(sn.name)}</div>
      </button>`);
    cell.onclick = () => {
      if (!n) { toast("win it from a quiz, review or chat! 加油!"); return; }
      snackDetailPopup(sn);
    };
    shelf.appendChild(cell);
  });
  view.append(shelf);
}

/* shared snack/food detail popup — used by the snack shelf (unlocked items only)
   and the Food Gallery showcase (every item with real art, unlocked or not) */
function snackDetailPopup(sn) {
  speak(sn.hanzi);
  // the food's own real photo always wins when we have one — a generic "eating" clip
  // for a DIFFERENT dish would show mismatched content, so it's never used here
  const foodArt = snackArt(sn, 96);
  const centerpiece = foodArt || `<span style="font-size:3rem">${sn.emoji}</span>`;
  const ov = el(`<div class="unlock-pop"><div class="card yellow bigcard" style="text-align:left">
      <div class="center">${centerpiece}</div>
      <h3 class="center">${esc(sn.hanzi)} <span class="pinyin">${esc(sn.pinyin)}</span></h3>
      <div class="center">${tradChip(sn.hanzi)}</div>
      <div class="center muted">${esc(sn.en)}</div>
      ${sn.order ? `<div class="note" style="margin-top:12px">🗣️ <b>how to order it:</b><br>
        <span class="hz" style="font-size:1.1rem">${esc(sn.order.hanzi)}</span><br>
        <span class="pinyin">${esc(sn.order.pinyin)}</span><br>
        <span class="muted">${esc(sn.order.en)}</span></div>` : ""}
      ${sn.tip ? `<div class="muted" style="margin-top:8px">${icon("bulb", 15)} ${esc(sn.tip)}</div>` : ""}
      <div class="cardrow">${sn.order ? `<button class="btn small blue" id="sayOrder">${icon("play", 26)} say the order</button>` : ""}
        <button class="btn small pink" id="closeSnack">yum!</button></div>
    </div></div>`);
  ov.querySelector("#closeSnack").onclick = () => ov.remove();
  const so = ov.querySelector("#sayOrder");
  if (so) so.onclick = () => speak(sn.order.hanzi, 0.7);
  document.body.appendChild(ov);
}

/* scene backdrops from the meadow world (local official art can override via manifest "scenes") */
function sceneSVG(name) {
  if (LOCAL_SCENES[name]) return `<img src="${LOCAL_SCENES[name]}" style="width:100%;height:100%;object-fit:cover" alt="">`;
  const sky = `<rect width="200" height="60" fill="#c9e9fb"/>
    <circle cx="182" cy="12" r="9" fill="#ffe58a" stroke="#f2c94c" stroke-width="1.5"/>
    <ellipse cx="35" cy="14" rx="14" ry="6" fill="#fff"/><ellipse cx="150" cy="10" rx="18" ry="7" fill="#fff"/>
    <ellipse cx="95" cy="7" rx="10" ry="4.4" fill="#fff" opacity=".9"/>
    <path d="M20 8 l1.2 2.6 2.8.4 -2 2 .5 2.8 -2.5-1.3 -2.5 1.3 .5-2.8 -2-2 2.8-.4 Z" fill="#fff" opacity=".9"/>
    <path d="M120 20 l.9 2 2.1.3 -1.5 1.5 .4 2.1 -1.9-1 -1.9 1 .4-2.1 -1.5-1.5 2.1-.3 Z" fill="#fff" opacity=".7"/>`;
  const grass = `<path d="M0 38 Q50 28 100 36 Q150 42 200 34 L200 60 L0 60 Z" fill="#bfe3a8"/>
    <path d="M0 46 Q60 40 120 47 Q170 51 200 46 L200 60 L0 60 Z" fill="#a8d78e" opacity=".8"/>
    <circle cx="24" cy="34" r="7" fill="#8fca6f"/><rect x="22.5" y="38" width="3" height="6" fill="#a9724b"/>
    <circle cx="168" cy="32" r="8" fill="#8fca6f"/><rect x="166.5" y="37" width="3" height="7" fill="#a9724b"/>
    <path d="M14 44 l2 -6 l2 6 M40 46 l2 -6 l2 6 M148 44 l2 -6 l2 6" stroke="#7cb45e" stroke-width="1.6" fill="none"/>
    <circle cx="60" cy="46" r="2.2" fill="#ffb7c9"/><circle cx="61" cy="46" r=".8" fill="#ffd76e"/>
    <circle cx="130" cy="49" r="2.2" fill="#ffd76e"/><circle cx="90" cy="52" r="2.2" fill="#fff"/>
    <circle cx="108" cy="47" r="2.2" fill="#ffb7c9"/>`;
  if (name === "meadow") return `<svg viewBox="0 0 200 60" preserveAspectRatio="xMidYMid slice">${sky}${grass}
    <path d="M78 36 q0 -13 11 -13 q11 0 11 13 Z" fill="#f7e6b6" stroke="#4a3b30" stroke-width="1.4"/>
    <path d="M78 36 q11 -3 22 0" stroke="#4a3b30" stroke-width="1.2" fill="none"/>
    <rect x="85" y="28" width="8" height="9" rx="2" fill="#a9724b" stroke="#4a3b30" stroke-width="1.2"/>
    <circle cx="89" cy="20" r="1.5" fill="#4a3b30"/>
    <rect x="52" y="30" width="3" height="12" fill="#a9724b" stroke="#4a3b30" stroke-width="1"/>
    <rect x="44" y="24" width="19" height="9" rx="2.5" fill="#e8c98f" stroke="#4a3b30" stroke-width="1.3"/>
    <path d="M47 28.5 h13" stroke="#4a3b30" stroke-width="1.1"/></svg>`;
  if (name === "questboard") return `<svg viewBox="0 0 200 60" preserveAspectRatio="xMidYMid slice">${sky}${grass}
    <rect x="60" y="10" width="80" height="34" rx="4" fill="#c99e6a" stroke="#4a3b30" stroke-width="1.6"/>
    <rect x="66" y="16" width="20" height="14" fill="#fff" transform="rotate(-3 76 23)"/>
    <rect x="90" y="15" width="20" height="16" fill="#ffe9a8"/>
    <rect x="114" y="16" width="20" height="14" fill="#ffd9e3" transform="rotate(2 124 23)"/>
    <rect x="72" y="44" width="5" height="10" fill="#8a6742"/><rect x="123" y="44" width="5" height="10" fill="#8a6742"/>
    <text x="100" y="40" font-size="7" text-anchor="middle" fill="#4a3b30">草むしり · 讨伐 · 检定</text></svg>`;
  if (name === "room") return `<svg viewBox="0 0 200 60" preserveAspectRatio="xMidYMid slice">
    <rect width="200" height="60" fill="#fdf3dd"/>
    <rect x="20" y="8" width="34" height="26" rx="3" fill="#dff0fb" stroke="#4a3b30" stroke-width="1.6"/>
    <path d="M20 21 h34 M37 8 v26" stroke="#4a3b30" stroke-width="1.2"/>
    <rect x="130" y="30" width="52" height="18" rx="6" fill="#ffd9e3" stroke="#4a3b30" stroke-width="1.6"/>
    <rect x="136" y="24" width="14" height="10" rx="4" fill="#fff" stroke="#4a3b30" stroke-width="1.4"/>
    <rect x="70" y="36" width="40" height="14" rx="3" fill="#c99e6a" stroke="#4a3b30" stroke-width="1.4"/>
    <rect x="76" y="30" width="12" height="6" rx="1" fill="#8fd0f4" stroke="#4a3b30" stroke-width="1"/></svg>`;
  if (name === "arena") return `<svg viewBox="0 0 200 60" preserveAspectRatio="xMidYMid slice">${sky}
    <path d="M0 40 Q60 30 120 38 Q170 44 200 36 L200 60 L0 60 Z" fill="#d9d2b8"/>
    <ellipse cx="40" cy="46" rx="10" ry="4" fill="#b9c0a2"/><ellipse cx="160" cy="48" rx="12" ry="4" fill="#b9c0a2"/>
    <path d="M95 30 l6 -12 l6 12 Z" fill="#9aa387" stroke="#4a3b30" stroke-width="1.2"/>
    <text x="101" y="52" font-size="8" text-anchor="middle" fill="#4a3b30">讨伐!!</text></svg>`;
  if (name === "ramen") return `<svg viewBox="0 0 200 60" preserveAspectRatio="xMidYMid slice">
    <rect width="200" height="60" fill="#f6e7d3"/>
    <rect x="40" y="6" width="120" height="16" rx="3" fill="#c0392b" stroke="#4a3b30" stroke-width="1.6"/>
    <text x="100" y="18" font-size="10" text-anchor="middle" fill="#fff" font-weight="bold">郎 · 夜市小吃</text>
    <path d="M50 22 h100 v14 q-25 6 -50 6 q-25 0 -50 -6 Z" fill="#fff" opacity=".85"/>
    <circle cx="36" cy="34" r="7" fill="#e0526e" stroke="#4a3b30" stroke-width="1.4"/>
    <circle cx="164" cy="34" r="7" fill="#e0526e" stroke="#4a3b30" stroke-width="1.4"/>
    <path d="M80 48 a12 8 0 0 0 40 0 Z" fill="#fff" stroke="#4a3b30" stroke-width="1.6"/>
    <path d="M86 44 q4 -8 6 0 M96 42 q4 -8 6 0 M106 44 q4 -8 6 0" stroke="#f7c948" stroke-width="2" fill="none"/></svg>`;
  return `<svg viewBox="0 0 200 60" preserveAspectRatio="xMidYMid slice">
    <rect width="200" height="60" fill="#e8f4ff"/>
    <rect x="24" y="14" width="44" height="32" rx="4" fill="#fff" stroke="#4a3b30" stroke-width="1.6"/>
    <path d="M24 30 h44" stroke="#4a3b30" stroke-width="1.2"/>
    <path d="M120 40 a10 7 0 0 0 20 0 Z" fill="#fff" stroke="#4a3b30" stroke-width="1.6"/>
    <path d="M140 40 q6 -1 4 5" stroke="#4a3b30" stroke-width="1.6" fill="none"/>
    <path d="M126 34 q1 -4 3 0 M132 33 q1 -4 3 0" stroke="#b9c0c9" stroke-width="1.4" fill="none"/>
    <circle cx="160" cy="26" r="8" fill="#cfe8c2" stroke="#4a3b30" stroke-width="1.4"/>
    <rect x="157" y="34" width="6" height="10" fill="#c99e6a" stroke="#4a3b30" stroke-width="1.2"/></svg>`;
}


/* plain (non-illustrated) quiz progress: a small dot row, filled as you answer */
function progressDots(total, doneCount) {
  let s = "";
  for (let k = 0; k < total; k++) s += `<span class="pdot ${k < doneCount ? "on" : ""}"></span>`;
  return `<span class="pdots">${s}</span>`;
}

/* ================= flashcards (SRS) ================= */
function dueCards() {
  const now = Date.now();
  return Object.entries(S.srs).filter(([, c]) => c.due <= now)
    .map(([id]) => vocabById(id)).filter(w => w && activeCourseVocab().some(v => v.id === w.id));
}
/* ================= practice hub (quiz/listen/speak/write/tones) ================= */
function renderPractice() {
  view.innerHTML = "";
  view.append(el(`<h2>${ql("Practice", "Luyện tập")} <span class="muted">${ql("討伐 time!", "Cùng luyện nhé!")}</span></h2>`));
  if (isExamCourse()) {
    const firstExam = (window.ALL_NODES ? window.ALL_NODES.filter(n => n.kind === "exam" && Number(n.unitRef?.level) === 3) : [])[0];
    const mock = el(`<section class="card wob exam-shortcut" lang="${QQ_VI ? "vi" : "en"}"><h3>${ql("HSK 3 (2.0) exam drill", "Luyện thi HSK 3 (2.0)")}</h3>
      <p class="muted">${ql("Vocabulary meaning, pinyin and listening practice for the selected unit.", "Luyện nghĩa từ, pinyin và nghe cho bài đã chọn.")}</p>
      <button class="btn small pink">${ql("Start direct exam practice", "Bắt đầu luyện thi")}</button></section>`);
    mock.querySelector("button").onclick = () => firstExam && startNode(firstExam, renderPractice);
    view.append(mock);
    const writing = window.YAHA_HSK20_WRITING || [];
    if (writing.length) {
      const drill = el(`<section class="card wob exam-shortcut" lang="${QQ_VI ? "vi" : "en"}"><h3>句子排序 · ${ql("Sentence order", "Sắp xếp câu")}</h3>
        <p class="muted">${ql("Practice the legacy HSK 3 sentence-order format with feedback.", "Luyện dạng sắp xếp câu HSK 3 (2.0) có phản hồi.")}</p>
        <button class="btn small blue">${ql("Start writing drill", "Bắt đầu luyện viết")}</button></section>`);
      drill.querySelector("button").onclick = () => runSession({ title: "HSK 3 (2.0) sentence order", tasks: shuffle(writing.slice()).slice(0, 10).map(x => ({ t: "gbuild", x })), kind: "exam", host: "yoroi", backTo: renderPractice });
      view.append(drill);
    }
  }
  const modes = [
    ["listen", "ear", ql("Listening", "Nghe"), ql("hear it, pick the hanzi", "nghe rồi chọn chữ Hán"), "blue"],
    ["quiz", "star", ql("Vocabulary", "Từ vựng"), ql("hanzi → meaning & pinyin", "chữ Hán → nghĩa & pinyin"), "pink"],
    ["write", "brush", ql("Writing", "Viết"), ql("stroke order practice", "luyện thứ tự nét"), "yellow"],
    ["tones", "music", ql("Tones", "Thanh điệu"), ql("the 4 tones + quiz", "4 thanh điệu + trắc nghiệm"), ""],
    ["speak", "mic", ql("Speaking", "Nói (tùy chọn)"), ql("optional shadowing; speech text match is only a rough check", "luyện nói theo tùy chọn; chỉ đối chiếu sơ bộ với chữ"), "mint"],
  ];
  if (!QQ_VI) modes.push(["voice", "pulse", "Voice check", "is audio & the mic working?", "blue"]);
  const badgeChar = { quiz: "chiikawa", listen: "usagi", speak: "hachiware" };
  modes.forEach(([id, ic, title, sub, color]) => {
    // plain image, no art()/mascotSVG() class — those attach mascot-<id> CSS
    // (glow + idle wiggle) meant for big cameos, not this tiny 30px badge
    const badgeInner = badgeChar[id]
      ? (() => {
          const bk = badgeChar[id];
          const themeKind = (S.theme === "doraemon" && THEME_ART_DORAEMON[bk]) ? THEME_ART_DORAEMON[bk] : bk;
          return LOCAL_ART[themeKind]
            ? `<img src="${LOCAL_ART[themeKind]}" width="30" height="30" style="object-fit:contain" alt="">`
            : icon(ic, 24);
        })()
      : icon(ic, 24);
    const c = el(`<button class="lesson"><span class="lemoji" style="background:var(--${color || "card"},#fff)">${badgeInner}</span>
      <span class="linfo"><span class="ltitle">${title}</span><br><span class="lsub">${sub}</span></span><span class="lstate">→</span></button>`);
    c.onclick = () => startPractice(id);
    view.append(c);
  });
  const st = S.stats;
  view.append(el(`<div class="card center" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center">
      <span style="background:#fff;border:2px solid #4a3f35;border-radius:14px;padding:3px 10px;font-weight:700;display:inline-flex;gap:4px;align-items:center">${icon("pencil", 15)} ${st.quiz} answered</span>
      <span style="background:#fff;border:2px solid #4a3f35;border-radius:14px;padding:3px 10px;font-weight:700;display:inline-flex;gap:4px;align-items:center">✅ ${st.quiz ? Math.round(st.correct / st.quiz * 100) : 0}% right</span>
      <span style="background:#fff;border:2px solid #4a3f35;border-radius:14px;padding:3px 10px;font-weight:700;display:inline-flex;gap:4px;align-items:center">🎤 ${st.spoken} spoken</span>
      <span style="background:#fff;border:2px solid #4a3f35;border-radius:14px;padding:3px 10px;font-weight:700;display:inline-flex;gap:4px;align-items:center">✍️ ${st.written} written</span>
    </div>`));
}
function startPractice(mode) {
  ({ quiz: () => mcRound("mixed"), listen: () => mcRound("listen"), speak: speakPractice,
     write: writePractice, tones: tonesPractice, voice: voiceCheck }[mode])();
}

/* one-tap health check for both voice directions */
function voiceCheck() {
  pickVoice();
  const zh = speechSynthesis.getVoices().filter(v => /^zh([-_]|$)/i.test(v.lang));
  view.innerHTML = "";
  view.append(el(`<div class="qmeta"><button class="iconbtn" id="bk">←</button><h3 style="margin:0;display:flex;align-items:center;gap:6px">${icon("pulse", 18)} Voice check</h3><span class="spacer"></span><span class="badge">build ${QQ_BUILD}</span></div>`));
  const nClips = AUDIO_IDX ? Object.keys(AUDIO_IDX).length : 0;
  view.append(el(`<div class="card ${nClips ? "mint" : "yellow"}">
      <h3 style="display:flex;align-items:center;gap:6px">${icon(nClips ? "check" : "warn", 17)} Real audio pack</h3>
      <div>${nClips
        ? `<b>${nClips}</b> voice clips loaded — this is the main sound path (no OS voices needed). Tap to test:`
        : `clip index didn't load (old cached build or offline first run) — refresh the page twice.`}</div>
      ${nClips ? `<div class="cardrow" style="justify-content:flex-start">
        <button class="btn small pink" id="clipTest">▶ play test clip (你好)</button>
        <button class="btn small ghost" id="clipTest2">${icon("turtle", 26)} slow</button></div>
      <div class="muted" id="clipState" style="margin-top:6px"></div>` : ""}</div>`));
  const ct = document.getElementById("clipTest");
  if (ct) {
    const st = document.getElementById("clipState");
    const runTest = rate => {
      st.textContent = "loading clip…";
      const f = AUDIO_IDX["你好"];
      if (!f) { st.textContent = "❌ 你好 missing from index (corrupt cache — refresh twice)"; return; }
      const au = new Audio("audio/" + f);
      if (rate) au.playbackRate = rate;
      au.onplaying = () => { st.textContent = "PLAYING now (" + f + ") — if you hear nothing, the browser tab or the app is muted in your system volume mixer"; };
      au.onended = () => { st.textContent += " · finished ✓"; };
      au.onerror = () => { st.textContent = "❌ clip failed to load: " + (au.error && au.error.message); };
      au.play().catch(e => { st.textContent = "❌ playback blocked: " + e.name + " — tap the button again"; });
    };
    ct.onclick = () => runTest();
    document.getElementById("clipTest2").onclick = () => runTest(0.62);
  }
  view.append(el(`<div class="card ${zh.length ? "mint" : "yellow"}">
      <h3 style="display:flex;align-items:center;gap:6px">${icon(zh.length ? "check" : "warn", 17)} Chinese audio (she hears)</h3>
      <div>${zh.length
        ? `voice found: <b>${esc((VOICE || zh[0]).name)}</b> — tap to hear a test:`
        : `no Chinese voice installed. iPhone: Settings → Accessibility → Spoken Content → Voices → Chinese. Android/Windows: install the Chinese (China) language/speech pack, or use Chrome.`}</div>
      <div class="cardrow" style="justify-content:flex-start">
        <button class="btn small blue" id="tts1">${icon("play", 26)} 你好! 我是呀哈</button>
        <button class="btn small ghost" id="tts2">${icon("turtle", 26)} slow test</button>
      </div>
      <div class="muted" id="ttsState" style="margin-top:6px"></div></div>`));
  const srOK = !!SR, secure = window.isSecureContext;
  view.append(el(`<div class="card ${srOK && secure ? "mint" : "yellow"}">
      <h3 style="display:flex;align-items:center;gap:6px">${icon(srOK && secure ? "check" : "warn", 17)} Microphone (she speaks)</h3>
      <div>${!secure ? "needs the https site (use the mrinolife.github.io link)."
        : srOK ? "supported! tap, allow the mic, then say <b>你好</b>:"
        : "this browser has no speech recognition — use Chrome (Android/desktop). On iPhone Safari, speaking practice falls back to shadow mode automatically."}</div>
      ${srOK && secure ? `<button class="mic" id="vcMic" title="speak">${icon("mic", 32)}</button><div class="heard center" id="vcHeard"></div>` : ""}</div>`));
  document.getElementById("bk").onclick = renderPractice;
  document.getElementById("tts1").onclick = () => { document.getElementById("ttsState").textContent = zh.length ? "playing… (if silent, check media volume)" : "trying anyway — may be silent without a Chinese voice"; speak("你好! 我是呀哈!", 0.85); };
  document.getElementById("tts2").onclick = () => speak("你好! 我是呀哈!", 0.5);
  const m = document.getElementById("vcMic");
  if (m) m.onclick = async () => {
    const heard = document.getElementById("vcHeard");
    try { const s = await navigator.mediaDevices.getUserMedia({ audio: true }); s.getTracks().forEach(t => t.stop()); }
    catch { heard.textContent = "❌ mic blocked — allow it via the address-bar icon"; return; }
    const r = new SR(); r.lang = "zh-CN"; let got = false;
    m.classList.add("listening"); heard.textContent = "listening — say 你好!";
    r.onresult = e => { got = true; heard.textContent = "✅ heard: " + e.results[0][0].transcript; };
    r.onerror = e => { got = true; heard.textContent = "❌ " + (e.error === "network" ? "speech service unreachable (needs internet + Chrome)" : "error: " + e.error); };
    r.onend = () => { m.classList.remove("listening"); if (!got) heard.textContent = "❌ nothing came through — check mic permission"; };
    r.start();
  };
}

/* multiple-choice round: 8 questions, modes mixed(meaning/pinyin) or listen */
function mcRound(kind) {
  const pool = quizPool();
  const qs = shuffle(pool).slice(0, 8);
  let i = 0, score = 0;
  const ask = () => {
    if (i >= qs.length) {
      bumpStreak(); confetti(); addXP(score * 3);
      const beat = score >= 6;
      if (beat) awardSnack();
      const hero = shuffle(unlockedCast())[0];
      // on a clean beat, occasionally show a 討伐-hunt scene clip alongside the usual monster art
      const huntClip = beat && typeof animGIF === "function" && Math.random() < 0.4 ? animGIF("hunt", 130) : "";
      view.innerHTML = "";
      view.append(el(`<div class="card mint bigcard">
        ${huntClip ? `<div class="done-clip">${huntClip}</div>` : ""}
        <div class="cardrow" style="align-items:center"><span class="mascot-inline" style="font-size:2.4rem">${beat ? "🎉" : "💪"}</span><span class="mascot-inline wobble">${mascotSVG(hero.id, 72)}</span></div>
        <h3>${beat ? "討伐完了!! monster friend-ified! 🎀" : "it got away… 加油!"} ${score}/${qs.length}</h3>
        <div class="muted">${esc(activeMascotNames()[hero.id])} ${beat ? "is so proud of you!" : "says: one more try!"}</div>
        <div class="cardrow"><button class="btn pink" id="ag">again</button><button class="btn ghost" id="bk">back</button></div></div>`));
      document.getElementById("ag").onclick = () => mcRound(kind);
      document.getElementById("bk").onclick = renderPractice;
      const mx = mixContinueBtn(); if (mx) view.append(mx);
      return;
    }
    const w = qs[i];
    const sub = kind === "listen" ? "listen" : (Math.random() < 0.5 ? "meaning" : "pinyin");
    const labelOf = o => sub === "pinyin" ? stripTones(o.pinyin) : sub === "listen" ? o.hanzi : o.en.toLowerCase();
    // distractors must differ in the *displayed* label too (他/她 are both "tā")
    const others = [];
    for (const v of shuffle(pool)) {
      if (others.length === 3) break;
      if (v.hanzi !== w.hanzi && labelOf(v) !== labelOf(w) && !others.some(o => labelOf(o) === labelOf(v))) others.push(v);
    }
    const opts = shuffle([w, ...others]);
    view.innerHTML = "";
    view.append(el(`<div class="qmeta"><button class="iconbtn" id="bk">←</button>
      <span class="monsterbox">${progressDots(qs.length, i)}</span>
      <span class="muted">${i + 1}/${qs.length} · ⭐ ${score}</span></div>`));
    if (sub === "listen") {
      view.append(el(`<div class="card blue bigcard"><div class="muted">what do you hear?</div>
        <div class="cardrow"><button class="iconbtn" id="sp" style="width:64px;height:64px" title="play">${icon("play", 34)}</button>
        <button class="iconbtn" id="sl" title="play slowly">${icon("turtle", 26)}</button></div></div>`));
      document.getElementById("sp").onclick = () => speakWord(w);
      document.getElementById("sl").onclick = () => speakWord(w, 0.5);
      speakWord(w);
    } else {
      view.append(el(`<div class="card bigcard"><div class="hanzi-xl">${esc(w.hanzi)}</div>
        <div class="muted">${sub === "meaning" ? "what does it mean?" : "how is it read?"}</div></div>`));
    }
    const ch = el(`<div class="choices"></div>`);
    const label = o => sub === "pinyin" ? o.pinyin : sub === "listen" ? o.hanzi + "  ·  " + o.en : o.en;
    opts.forEach(o => {
      const b = el(`<button class="choice">${esc(label(o))}</button>`);
      b.onclick = () => {
        const right = o.hanzi === w.hanzi;
        S.stats.quiz++; if (right) { S.stats.correct++; score++; } save();
        if (w.id) right ? noteRight(w.id) : noteWrong(w.id);
        b.classList.add(right ? "right" : "wrong");
        if (!right) [...ch.children].find(c => c.textContent === label(w))?.classList.add("right");
        if (sub !== "listen") speakWord(w);
        setTimeout(() => { i++; ask(); }, 750);
      };
      ch.appendChild(b);
    });
    view.append(ch);
    document.getElementById("bk").onclick = renderPractice;
  };
  ask();
}

/* speaking practice: shadow + mic check */
function speakPractice() {
  // gentle ramp: short phrases first until she's spoken a while
  let items = shuffle([...T.scenarios.flatMap(s => s.phrases), ...D.phrases]);
  if ((S.stats.spoken || 0) < 25) items = items.sort((a, b) => a.hanzi.length - b.hanzi.length);
  items = items.slice(0, 10);
  if (!items.length) { toast("content still loading"); return; }
  let i = 0;
  const show = () => {
    if (i >= items.length) { bumpStreak(); confetti(); renderPractice(); return; }
    const p = items[i];
    view.innerHTML = "";
    view.append(
      el(`<div class="qmeta"><button class="iconbtn" id="bk">←</button><span class="muted">🎤 ${i + 1}/${items.length}</span></div>`),
      el(`<div class="card bigcard"><div class="hanzi-lg">${esc(p.hanzi)}</div>
          <div class="pinyin">${esc(p.pinyin)}</div><div class="en muted">${esc(p.en)}</div>
          <div class="cardrow"><button class="iconbtn" id="sp" title="play">${icon("play", 26)}</button><button class="iconbtn" id="sl" title="play slowly">${icon("turtle", 26)}</button></div></div>`)
    );
    if (SR && S.speakingOn !== false) {
      view.append(
        el(`<div class="card pink center"><div class="muted">${ql("Play it slowly first, then tap and speak. Browser recognition only compares the heard text; it does not reliably grade tones or pronunciation.", "Nghe chậm trước rồi chạm và nói. Nhận dạng của trình duyệt chỉ đối chiếu chữ nghe được; không chấm thanh điệu hay phát âm một cách đáng tin cậy.")}</div>
            <button class="mic" id="mic" title="speak">${icon("mic", 32)}</button><div class="heard" id="heard"></div>
            <button class="btn small ghost" id="noSpeak" style="margin-top:8px">${icon("micOff", 17)} ${ql("not right now — skip speaking", "chưa muốn — bỏ qua luyện nói")}</button></div>`)
      );
      const mic = document.getElementById("mic"), heard = document.getElementById("heard");
      document.getElementById("noSpeak").onclick = () => { S.speakingOn = false; save(); show(); };
      mic.onclick = async () => {
        // explicit permission first — otherwise recognition can end silently
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          stream.getTracks().forEach(t => t.stop());
        } catch {
          heard.textContent = "";
          toast("🎤 mic is blocked — tap the lock or mic icon in the address bar and allow it");
          return;
        }
        const r = new SR();
        r.lang = "zh-CN"; r.interimResults = false; r.maxAlternatives = 3;
        let got = false;
        mic.classList.add("listening"); heard.textContent = "listening… say it now!";
        // watchdog: some browsers' recognizer can hang with zero events firing at all —
        // don't leave her staring at "listening…" forever with no way forward
        const watchdog = setTimeout(() => {
          if (got) return;
          got = true;
          try { r.abort(); } catch {}
          mic.classList.remove("listening"); heard.textContent = "";
          toast("mic check timed out — try again, or use shadow mode for now");
        }, 8000);
        r.onresult = e => {
          if (got) return;
          got = true; clearTimeout(watchdog);
          const alts = [...e.results[0]].map(a => a.transcript.replace(/[。，？！\s]/g, ""));
          const target = p.hanzi.replace(/[。，？！\s]/g, "");
          const hit = alts.some(a => a === target || a.includes(target) || target.includes(a) && a.length >= Math.ceil(target.length * 0.6));
          heard.textContent = "heard: " + alts[0];
          S.stats.spoken++; save();
          if (hit) { addXP(4); confetti(); toast("哇!! sounded great! 🌸"); }
          else toast("close! play it slowly and try again~");
        };
        r.onerror = e => {
          if (got) return;
          got = true; clearTimeout(watchdog); heard.textContent = "";
          toast({
            "not-allowed": "🎤 mic blocked — allow it via the icon in the address bar",
            "service-not-allowed": "🎤 mic blocked — allow it in browser settings",
            "network": "speech check needs internet + Chrome/Edge — use shadow mode for now",
            "no-speech": "didn't hear anything — speak right after tapping 🎤",
            "audio-capture": "no microphone found on this device",
          }[e.error] || "mic error (" + e.error + ") — use shadow mode");
        };
        r.onend = () => {
          clearTimeout(watchdog);
          mic.classList.remove("listening");
          if (!got) { got = true; heard.textContent = ""; toast("nothing came through — check the mic icon in the address bar, then try again"); }
        };
        try { r.start(); } catch { toast("mic is busy — try again in a second"); }
      };
    } else {
      view.append(el(`<div class="card yellow"><b>Shadow mode:</b> play the slow audio and repeat out loud, then move on.
        ${S.speakingOn === false ? `<div class="muted" style="margin-top:6px">speaking practice is turned off — switch it back on any time from your profile page.</div>` : ""}</div>`));
    }
    view.append(el(`<button class="btn big blue" id="nx">next →</button>`));
    document.getElementById("sp").onclick = () => speak(p.hanzi);
    document.getElementById("sl").onclick = () => speak(p.hanzi, 0.5);
    document.getElementById("nx").onclick = () => { i++; show(); };
    document.getElementById("bk").onclick = renderPractice;
    speak(p.hanzi);
  };
  show();
}

/* writing practice: stroke order via HanziWriter */
function writePractice() {
  const chars = [];
  learnedWords().concat(D.vocab.slice(0, 20)).forEach(w => [...w.hanzi].forEach(c => {
    if (/[一-鿿]/.test(c) && !chars.includes(c)) chars.push(c);
  }));
  const usable = chars.filter(c => window.YAHA_STROKES && window.YAHA_STROKES[c]);
  if (!window.HanziWriter || !usable.length) {
    view.innerHTML = "";
    view.append(el(`<div class="card yellow"><b>Writing pack missing.</b> stroke data not loaded — reload the app once online.</div>`));
    return;
  }
  let i = 0, writer = null;
  const show = () => {
    const c = usable[i % usable.length];
    const w = D.vocab.find(v => v.hanzi.includes(c));
    view.innerHTML = "";
    view.append(
      el(`<div class="qmeta"><button class="iconbtn" id="bk">←</button><span class="muted">${icon("brush", 15)} ${esc(c)}${w ? " · " + esc(w.pinyin) + " · " + esc(w.en) : ""}</span></div>`),
      el(`<div id="hwTarget"></div>`),
      el(`<div class="cardrow">
            <button class="btn small blue" id="anim">${icon("eye", 17)} watch</button>
            <button class="btn small pink" id="quiz">${icon("brush", 17)} trace it</button>
            <button class="btn small ghost" id="sp" title="play">${icon("play", 26)}</button>
            <button class="btn small ghost" id="nx">next →</button>
          </div>`),
      el(`<div class="card muted center" id="wmsg">watch the strokes, then trace them yourself!</div>`)
    );
    writer = HanziWriter.create("hwTarget", c, {
      width: 236, height: 236, padding: 12, showOutline: true,
      strokeColor: "#4a3b30", outlineColor: "#eadfd2", drawingColor: "#ff9ebb", drawingWidth: 22,
      charDataLoader: (ch, done) => done(window.YAHA_STROKES[ch]),
    });
    document.getElementById("anim").onclick = () => writer.animateCharacter();
    document.getElementById("quiz").onclick = () => {
      document.getElementById("wmsg").textContent = "trace each stroke in order — it nudges you if you slip!";
      writer.quiz({
        onComplete: () => {
          S.stats.written++; addXP(6); save(); confetti(); toast("哇!! beautiful writing!");
        },
      });
    };
    document.getElementById("sp").onclick = () => speak(c);
    document.getElementById("nx").onclick = () => { i++; show(); };
    document.getElementById("bk").onclick = renderPractice;
  };
  show();
}

/* tones: learn + minimal-pair quiz */
function tonesPractice() {
  view.innerHTML = "";
  view.append(el(`<div class="qmeta"><button class="iconbtn" id="bk">←</button><h3 style="margin:0;display:flex;align-items:center;gap:6px">${icon("music", 18)} ${ql("The four tones", "Bốn thanh điệu")}</h3></div>`));
  view.append(el(`<div class="card muted" lang="${QQ_VI ? "vi" : "en"}">${ql("Tone shapes are pitch movement, not Vietnamese tone marks: T1 stays high and flat; T4 falls sharply; T2 rises; T3 dips then rises. In a 3+3 sequence, the first third tone is pronounced like T2, but its pinyin mark stays 3rd tone. Compare the sound, not the accent.", "Thanh điệu tiếng Quan thoại là đường cao độ, không tương đương dấu tiếng Việt: thanh 1 cao và ngang; thanh 4 rơi mạnh; thanh 2 đi lên; thanh 3 hạ rồi lên. Trong chuỗi 3+3, âm tiết đầu thường đọc như thanh 2 nhưng pinyin vẫn ghi thanh 3. Hãy nghe đường cao độ, đừng quy đổi máy móc sang dấu tiếng Việt.")}</div>`));
  (D.tones || []).forEach(t => {
    const c = el(`<div class="card phrase"><div class="ptext">
      <div class="hz">${ql("tone", "thanh")} ${t.tone} <b style="font-size:1.4rem">${esc(t.mark)}</b> — <span class="muted">${esc(QQ_VI ? (["", "cao và ngang", "đi lên", "hạ rồi lên", "rơi mạnh"][t.tone] || t.desc) : t.desc)}</span></div>
      <div class="pinyin">${esc(t.example.hanzi)} ${esc(t.example.pinyin)} · ${esc(t.example.en)}</div></div>
      <button class="iconbtn" title="play">${icon("play", 26)}</button></div>`);
    c.querySelector("button").onclick = () => speak(t.example.hanzi, 0.6);
    view.append(c);
  });
  const start = el(`<button class="btn big pink">${ql("tone quiz →", "trắc nghiệm thanh điệu →")}</button>`);
  start.onclick = () => toneQuiz(0, 0);
  view.append(start);
  document.getElementById("bk").onclick = renderPractice;
}
function toneNumOf(pinyin) {
  const map = { "āēīōūǖ": 1, "áéíóúǘ": 2, "ǎěǐǒǔǚ": 3, "àèìòùǜ": 4 };
  for (const [chars, n] of Object.entries(map)) for (const ch of chars) if (pinyin.includes(ch)) return n;
  return 5;
}
function toneQuiz(i, score) {
  const N = 8;
  if (i >= N) {
    bumpStreak(); addXP(score * 3); confetti();
    if (score >= 6) awardSnack();
    view.innerHTML = "";
    view.append(el(`<div class="card mint bigcard"><h3>${score}/${N} tones! 🎵</h3>
      <div class="cardrow"><button class="btn pink" id="ag">again</button><button class="btn ghost" id="bk">back</button></div></div>`));
    document.getElementById("ag").onclick = () => toneQuiz(0, 0);
    document.getElementById("bk").onclick = renderPractice;
    return;
  }
  const singles = D.vocab.filter(v => v.hanzi.length === 1 && toneNumOf(v.pinyin) <= 4);
  const w = shuffle(singles)[0];
  const answer = toneNumOf(w.pinyin);
  view.innerHTML = "";
  view.append(
    el(`<div class="qmeta"><button class="iconbtn" id="bk">←</button><span class="muted">🎵 ${i + 1}/${N} · ⭐ ${score}</span></div>`),
    el(`<div class="card blue bigcard"><div class="muted">which tone do you hear?</div>
        <div class="cardrow"><button class="iconbtn" id="sp" style="width:64px;height:64px" title="play">${icon("play", 34)}</button></div></div>`)
  );
  const ch = el(`<div class="choices"></div>`);
  [["1  ā  high & flat", 1], ["2  á  rising", 2], ["3  ǎ  dip down-up", 3], ["4  à  falling", 4]].forEach(([txt, n]) => {
    const b = el(`<button class="choice">${txt}</button>`);
    b.onclick = () => {
      const right = n === answer;
      b.classList.add(right ? "right" : "wrong");
      if (!right) ch.children[answer - 1].classList.add("right");
      toast(right ? "对了! 🌸" : `it was ${w.hanzi} (${w.pinyin}) — tone ${answer}`);
      setTimeout(() => toneQuiz(i + 1, score + (right ? 1 : 0)), 900);
    };
    ch.appendChild(b);
  });
  view.append(ch);
  document.getElementById("sp").onclick = () => speakWord(w, 0.55);
  document.getElementById("bk").onclick = renderPractice;
  speakWord(w, 0.55);
}

/* ================= travel (phrasebook + culture) ================= */
function phraseCard(p) {
  const c = el(`<div class="card phrase"><div class="ptext">
      <div class="hz">${esc(p.hanzi)}</div>${tradChip(p.hanzi)}<div class="pinyin">${esc(p.pinyin)}</div>
      <div class="en muted">${esc(p.en)}</div>${p.note ? `<div class="note">${icon("bulb", 15)} ${esc(p.note)}</div>` : ""}</div>
      <div style="display:flex;flex-direction:column;gap:6px">
        <button class="iconbtn sp" title="play">${icon("play", 26)}</button><button class="iconbtn sl" title="play slowly">${icon("turtle", 26)}</button>
      </div></div>`);
  c.querySelector(".sp").onclick = () => speak(p.hanzi);
  c.querySelector(".sl").onclick = () => speak(p.hanzi, 0.5);
  return c;
}

function renderTravel() {
  view.innerHTML = "";
  if (isMainlandCourse() || isExamCourse()) {
    view.append(el(`<h2 class="page-title">${PRIVATE_MODE?"Câu mẫu giao tiếp":"Mainland phrasebook"}</h2><p class="muted">${isExamCourse()?(PRIVATE_MODE?"33 tình huống luyện thêm ngoài lộ trình thi HSK 3 (2.0).":"33 supplemental scenarios alongside HSK 3 (2.0) exam prep."):""}</p>`));
    MAINLAND.forEach(unit => {
      const entry = el(`<details class="card wob"><summary>${icon(unit.icon, 18)} ${esc(unit.title)}</summary></details>`);
      unit.dialogue.turns.forEach(line => entry.append(phraseCard(line)));
      view.append(entry);
    });
    return;
  }
  view.append(el(`<h2 style="display:flex;align-items:center;gap:8px">Travel survival <span class="muted">Taiwan-real</span>
      </h2>`));
  const groups = [];
  const scChipFood = { s1: "jipai", s2: "pancake" };
  /* one drawn icon per scenario, replacing the emoji that used to label these
     chips — the ids are stable, the emoji stay in the data for other surfaces */
  const scChipIcon = { s1: "skewer", s2: "store", s3: "boba", s4: "metro", s5: "taxi",
                       s6: "noodles", s7: "hand", s8: "hotel" };
  const catIcon = { greetings: "talk", shopping: "store", transport: "metro", directions: "map",
                    emergency: "alert", money: "coin", numbers: "hash", airport: "plane",
                    smalltalk: "talk", food: "noodles", hotel: "hotel" };
  T.scenarios.forEach(s => groups.push({
    key: s.id, title: s.title,
    label: (scChipFood[s.id] ? `<img src="chars/food/${scChipFood[s.id]}.png" width="16" height="16" style="object-fit:contain;vertical-align:-3px;margin-right:2px">` : icon(scChipIcon[s.id] || "book", 16)) + " " + s.title,
    phrases: s.phrases, intro: s.intro
  }));
  const bySc = {};
  D.phrases.forEach(p => { (bySc[p.scenario] = bySc[p.scenario] || []).push(p); });
  Object.entries(bySc).forEach(([sc, ps]) => {
    /* match on the scenario TITLE, not the rendered label — the label now holds
       svg markup, and matching inside that would produce phantom collisions */
    if (!groups.some(g => (g.title || "").toLowerCase().includes(sc))) {
      const name = sc.charAt(0).toUpperCase() + sc.slice(1);
      groups.push({ key: "d-" + sc, title: name, label: icon(catIcon[sc] || "book", 16) + " " + name, phrases: ps });
    }
  });
  groups.push({ key: "culture", title: "Culture tips", label: icon("lantern", 16) + " Culture tips", culture: true });
  if (!groups.length) { view.append(el(`<div class="card">content loading…</div>`)); return; }
  const chips = el(`<div class="chips"></div>`);
  const body = el(`<div></div>`);
  let active = groups[0].key;
  const renderGroup = () => {
    body.innerHTML = "";
    const g = groups.find(x => x.key === active);
    if (g.culture) {
      const scriptTip = { emoji: "🈶", title: "Taiwan writes traditional characters", tip: "You're learning simplified (like mainland China + most apps), but Taiwan's menus, signs and MRT maps use traditional characters — 鸡排 will appear as 雞排. That's why phrases and foods here show a 繁 line: you don't have to write them, just recognize them. Many look similar, and locals will happily read your simplified notes." };
      [scriptTip, ...T.culture].forEach(t => body.append(el(`<div class="card yellow"><h3>${t.emoji} ${esc(t.title)}</h3><div>${esc(t.tip)}</div></div>`)));
      return;
    }
    if (g.intro) body.append(el(`<div class="card pink">${esc(g.intro)}</div>`));
    g.phrases.forEach(p => body.append(phraseCard(p)));
  };
  groups.forEach(g => {
    const c = el(`<button class="scChip ${g.key === active ? "active" : ""}">${g.label}</button>`);
    c.onclick = () => { active = g.key; chips.querySelectorAll(".scChip").forEach(x => x.classList.remove("active")); c.classList.add("active"); renderGroup(); };
    chips.appendChild(c);
  });
  view.append(chips, body);
  renderGroup();
}

/* ================= talk (chats + dialogues) ================= */
function renderTalk() {
  view.innerHTML = "";
  if (isMainlandCourse() || isExamCourse()) {
    view.append(el(`<h2 class="page-title">${ql("Mainland conversations", "Hội thoại theo tình huống")}</h2>`),
      el(`<div class="muted" style="margin:0 4px 8px">${ql("Replay a dialogue or practice saying your part.", "Luyện nghe và nói theo tình huống đời thường. Đây là bài bổ trợ cho HSK.")}</div>`));
    const focus = window.QQLearning?.summary?.learner?.focus || [];
    const scenarios = QQ_VI ? [...MAINLAND].sort((a,b) => Number(focus.includes(b.topic))-Number(focus.includes(a.topic))) : MAINLAND;
    const more = QQ_VI ? el(`<details class="card"><summary>Xem tất cả ${scenarios.length} tình huống</summary></details>`) : null;
    scenarios.forEach((unit, i) => {
      const card = el(`<div class="card wob">
        <h3>${icon(unit.icon, 17)} ${esc(unit.title)}</h3>
        <div class="cardrow"><button class="btn small blue" data-listen>${ql("Listen", "Nghe")}</button>
        <button class="btn small pink" data-speak>${ql("Speak", "Luyện nói")}</button></div></div>`);
      card.querySelector("[data-listen]").onclick = () => showDialogue(unit.dialogue);
      card.querySelector("[data-speak]").onclick = () => startNode(mainlandUnits.find(u => u.id === unit.id).nodes.at(-1), renderTalk, { nodeId: undefined });
      (more && i >= 4 ? more : view).append(card);
    });
    if (more && scenarios.length > 4) view.append(more);
    return;
  }
  if (CHATS.length) {
    view.append(el(`<h2>Chat with friends</h2>`),
      el(`<div class="muted" style="margin:0 4px 8px">they text you into real Taiwan situations — you pick what to say back!</div>`));
    CHATS.forEach(c => {
      const cast = activeCast().find(x => x.id === c.host);
      const locked = cast && S.xp < cast.unlock;
      const b = el(`<button class="lesson ${locked ? "locked" : ""}">
        <span class="lemoji" style="background:var(--pink)">${locked ? icon("lock", 24) : mascotSVG(c.host, 34)}</span>
        <span class="linfo"><span class="ltitle">${esc(c.title)}</span> ${c.emoji}
        <br><span class="lsub">${locked ? "meet " + esc(activeMascotNames()[c.host].split(" ")[1]) + " first (" + cast.unlock + " ✨xp)" : esc(activeMascotNames()[c.host]) + " · 📍 " + esc(c.place)}</span></span>
        <span class="lstate">${S.doneLessons["chat-" + c.id] ? icon("check", 17) : "→"}</span></button>`);
      b.onclick = () => { if (locked) { toast("earn " + (cast.unlock - S.xp) + " more ✨xp to unlock this friend!"); return; } runChat(c); };
      view.append(b);
    });
  }
  view.append(el(`<h2>Eavesdrop mode</h2>`),
    el(`<div class="muted" style="margin:0 4px 8px">listen in on the real thing — clerk speed and all. B is you!</div>`));
  const all = [...T.dialogues.map(d => ({ ...d, tw: true })), ...D.dialogues];
  if (!all.length) { view.append(el(`<div class="card">content loading…</div>`)); return; }
  all.forEach(d => {
    const b = el(`<button class="lesson"><span class="lemoji">${d.emoji}</span>
      <span class="linfo"><span class="ltitle">${esc(d.title)}</span>${d.tw ? '<span class="badge">🇹🇼 real</span>' : ""}
      <br><span class="lsub">${esc(d.place || d.turns.length + " lines")}</span></span><span class="lstate">→</span></button>`);
    b.onclick = () => showDialogue(d);
    view.append(b);
  });
}
/* reactive chat: typing dots, bubbles popping in, tap-a-reply choices */
function runChat(c) {
  let i = 0, score = 0, total = 0, immersion = false;
  view.innerHTML = "";
  view.append(
    el(`<div class="backrow"><button class="iconbtn" id="bk">←</button>
        <span style="display:inline-flex;align-items:center;gap:8px">${mascotSVG(c.host, 40)}
        <span><b>${esc(activeMascotNames()[c.host])}</b><br><span class="muted" style="font-size:.75rem">📍 ${esc(c.place)}</span></span></span>
        <span class="spacer"></span>
        <button class="btn small ghost" id="zen">${icon("eyeOff", 17)} hide help</button></div>`)
  );
  const wrap = el(`<div class="bubblewrap chatwrap"></div>`);
  const tray = el(`<div class="chattray"></div>`);
  view.append(el(`<div class="sess-ambient"><span class="amb a2">✨</span><span class="amb a4">🌸</span><span class="amb a7">⭐</span></div>`), wrap, tray);
  document.getElementById("bk").onclick = renderTalk;
  document.getElementById("zen").onclick = e => {
    immersion = !immersion;
    wrap.classList.toggle("zen", immersion);
    e.target.innerHTML = immersion ? icon("eye", 17) + " show help" : icon("eyeOff", 17) + " hide help";
  };
  const scrollDown = () => { if (wrap.lastChild) wrap.lastChild.scrollIntoView({ block: "end", behavior: "smooth" }); };
  const addBubble = (who, m, extra) => {
    const b = el(`<div class="bubble ${who} popin">
        <div class="hz">${esc(m.hanzi)}</div><div class="pinyin">${esc(m.pinyin)}</div>
        <div class="en">${esc(m.en)}</div>${m.note ? `<div class="note">${icon("bulb", 15)} ${esc(m.note)}</div>` : ""}${extra || ""}</div>`);
    b.onclick = () => { if (b.classList.contains("reveal")) speak(m.hanzi, who === "A" ? 0.85 : 0.75); else b.classList.add("reveal"); };
    if (!immersion) b.classList.add("reveal");
    wrap.appendChild(b); scrollDown();
    return b;
  };
  const npcSay = (m, then) => {
    const t = el(`<div class="bubble A typing"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>`);
    wrap.appendChild(t); scrollDown();
    setTimeout(() => {
      t.remove();
      addBubble("A", m);
      speak(m.hanzi, 0.85);
      setTimeout(then, 650 + Math.min(1200, m.hanzi.length * 90));
    }, 550 + Math.random() * 500);
  };
  const step = () => {
    tray.innerHTML = "";
    if (i >= c.script.length) return finish();
    const node = c.script[i++];
    if (node.npc) return npcSay(node.npc, step);
    // choice point
    tray.appendChild(el(`<div class="muted center" style="margin-bottom:4px">your reply — pick one! 👇</div>`));
    node.choice.options.forEach(o => {
      const btn = el(`<button class="choice chatchoice"><span class="hz">${esc(o.hanzi)}</span>
          <span class="pinyin">${esc(o.pinyin)}</span><span class="muted" style="font-size:.8rem">${esc(o.en)}</span></button>`);
      btn.onclick = () => {
        tray.innerHTML = "";
        total++;
        if (o.good !== false) score++;
        addBubble("B", o);
        speak(o.hanzi, 0.75);
        setTimeout(() => { if (o.react) npcSay(o.react, step); else step(); }, 800);
      };
      tray.appendChild(btn);
    });
    scrollDown();
  };
  const finish = () => {
    const great = total > 0 && score >= Math.ceil(total * 0.7);
    addXP(score * 4);
    if (great) awardSnack();
    if (!S.doneLessons["chat-" + c.id]) { S.doneLessons["chat-" + c.id] = today(); save(); }
    bumpStreak(); confetti();
    tray.appendChild(el(`<div class="card mint bigcard">
        <div class="mascot-inline wobble">${mascotSVG(c.host, 64)}</div>
        <h3>${great ? "聊得真好! great chat! 🎀" : "chat done! 加油~"} ${score}/${total}</h3>
        <div class="cardrow"><button class="btn pink" id="reChat">chat again</button>
        <button class="btn ghost" id="outChat">back</button></div></div>`));
    tray.querySelector("#reChat").onclick = () => runChat(c);
    tray.querySelector("#outChat").onclick = renderTalk;
    scrollDown();
  };
  step();
}

function showDialogue(d) {
  let hide = null; // null | "text" (listening drill) — plus per-line reveal
  view.innerHTML = "";
  view.append(el(`<div class="backrow"><button class="iconbtn" id="bk">←</button><h3 style="margin:0">${d.emoji || ""} ${esc(d.title)}</h3></div>`));
  if (d.place) view.append(el(`<div class="muted" style="margin:0 4px 6px">📍 ${esc(d.place)}</div>`));
  view.append(el(`<div class="togglerow">
      <button class="btn small blue" id="playAll">▶ ${ql("play all", "Nghe tất cả")}</button>
      <button class="btn small yellow" id="drill">${icon("ear", 17)} ${ql("listening drill", "Luyện nghe")}</button>
    </div>`));
  const wrap = el(`<div class="bubblewrap"></div>`);
  const bubbles = d.turns.map((t, i) => {
    const b = el(`<div class="bubble ${t.who}">
        <div class="hz">${esc(t.hanzi)}</div><div class="pinyin">${esc(t.pinyin)}</div>
        <div class="en">${esc(t.en)}</div>${t.note ? `<div class="note">${icon("bulb", 15)} ${esc(t.note)}</div>` : ""}</div>`);
    b.onclick = () => {
      if (b.classList.contains("hidden-text")) { b.classList.remove("hidden-text"); return; }
      speak(t.hanzi, t.who === "A" ? 0.95 : 0.75);
    };
    wrap.appendChild(b);
    return b;
  });
  view.append(wrap);
  document.getElementById("bk").onclick = renderTalk;
  document.getElementById("playAll").onclick = () => {
    let i = 0;
    const next = () => {
      bubbles.forEach(b => b.classList.remove("speaking"));
      if (i >= d.turns.length) return;
      const t = d.turns[i]; bubbles[i].classList.add("speaking");
      bubbles[i].scrollIntoView({ block: "center", behavior: "smooth" });
      speak(t.hanzi, t.who === "A" ? 0.9 : 0.75, () => { i++; setTimeout(next, 350); });
    };
    next();
  };
  document.getElementById("drill").onclick = () => {
    bubbles.forEach(b => b.classList.add("hidden-text"));
    toast(ql("Listen first — tap a bubble to reveal it.", "Nghe trước, chạm vào câu để hiện chữ."));
  };
}

/* ================= CHAOS MODE 呀哈!! (hidden easter egg) =================
   Tap/click the header mascot 5x within ~2s to unleash it: bigger confetti,
   a rapid-fire chorus of every unlocked friend's catchphrase, a shaking
   rainbow-flash banner over the mascot, and a big in-voice toast. Purely
   cosmetic — no XP, no state writes — so it can never be "gamed", and it's
   rate-limited so mashing the mascot can't spam it into a loop. */
const CHAOS_SPRITES = ["🌸", "⭐", "💮", "✨", "🎀", "🍡", "🐰", "🧋", "🎉"];
const CHAOS_LINES = ["呀哈!! CHAOS MODE!!", "呀哈呀哈呀哈!!", "乌拉乌拉!! 全开!!", "呜哇啊啊啊!! 呀哈!!"];
let chaosTapLog = [];
let chaosLastFired = 0;
const CHAOS_TAP_WINDOW = 2000;   // ms — 5 taps must land inside this window
const CHAOS_TAP_COUNT = 5;
const CHAOS_COOLDOWN = 12000;    // ms — can't re-trigger for this long

function chaosBigConfetti() {
  const box = document.getElementById("confetti");
  if (!box) return;
  for (let i = 0; i < 42; i++) {
    const c = el(`<div class="confetto">${CHAOS_SPRITES[i % CHAOS_SPRITES.length]}</div>`);
    c.style.left = Math.random() * 100 + "vw";
    c.style.fontSize = (1 + Math.random() * 1.2) + "rem";
    c.style.animationDelay = (Math.random() * .6) + "s";
    c.style.animationDuration = (1.6 + Math.random() * 1.2) + "s";
    box.appendChild(c); setTimeout(() => c.remove(), 3200);
  }
}

function chaosOverlayEl() {
  let ov = document.getElementById("chaosOverlay");
  if (!ov) {
    ov = el(`<div id="chaosOverlay"><div class="chaos-rainbow"></div><div class="chaos-sprites"></div>
        <div class="chaos-banner"></div></div>`);
    document.body.appendChild(ov);
  }
  return ov;
}

function chaosMode() {
  const now = Date.now();
  if (now - chaosLastFired < CHAOS_COOLDOWN) {
    toast("呀哈~ 还在喘气! 稍等一下再来~ (already chaotic, catch your breath!)");
    return;
  }
  chaosLastFired = now;
  chaosTapLog = [];

  // 1. the mascot itself goes feral
  const brand = document.getElementById("brandMascot");
  if (brand) {
    brand.classList.remove("chaos-shake"); void brand.offsetWidth; // restart anim if re-triggered
    brand.classList.add("chaos-shake");
    setTimeout(() => brand.classList.remove("chaos-shake"), 1600);
  }

  // 2. bigger-than-usual confetti, twice
  chaosBigConfetti();
  setTimeout(chaosBigConfetti, 350);

  // 3. rainbow-flash banner over everything (never blocks input — pointer-events:none)
  const ov = chaosOverlayEl();
  ov.querySelector(".chaos-banner").textContent = shuffle(CHAOS_LINES)[0];
  const spriteLayer = ov.querySelector(".chaos-sprites");
  spriteLayer.innerHTML = "";
  for (let i = 0; i < 24; i++) {
    const s = el(`<span class="chaos-sprite">${CHAOS_SPRITES[i % CHAOS_SPRITES.length]}</span>`);
    s.style.left = Math.random() * 100 + "%";
    s.style.fontSize = (1.3 + Math.random() * 1.6) + "rem";
    s.style.animationDelay = (Math.random() * .5) + "s";
    spriteLayer.appendChild(s);
  }
  ov.classList.add("show");
  setTimeout(() => ov.classList.remove("show"), 2000);

  // 4. big in-voice toast
  toast("呀哈!! CHAOS MODE!! 呀哈呀哈呀哈!!");

  // 5. a rapid chorus — every unlocked friend shouts one line each, back-to-back
  //    (speakAs falls back to the silent no-op path automatically if
  //    speechSynthesis / cast audio clips aren't available on this device)
  const roster = shuffle(unlockedCast()).slice(0, 5);
  roster.forEach((c, i) => {
    setTimeout(() => {
      const lines = activeCastSpeak()[c.id];
      if (lines && lines.length) speakAs(shuffle(lines)[0], c.id);
    }, i * 480);
  });
}

(function initChaosMode() {
  const brand = document.getElementById("brandMascot");
  const header = document.getElementById("topbar");
  const trigger = brand || header;
  if (!trigger) return;
  trigger.addEventListener("click", () => {
    const now = Date.now();
    chaosTapLog = chaosTapLog.filter(t => now - t < CHAOS_TAP_WINDOW);
    chaosTapLog.push(now);
    if (chaosTapLog.length >= CHAOS_TAP_COUNT) chaosMode();
  });
})();

if (!PRIVATE_MODE && "serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

/* cute manual "get the latest update" button — force the SW to refetch every
   asset (bypassing its normal stale-while-revalidate lag), then reload */
(() => {
  const btn = document.getElementById("refreshBtn");
  if (!btn) return;
  let busy = false;
  btn.onclick = async () => {
    if (PRIVATE_MODE) { location.reload(); return; }
    if (busy || !("serviceWorker" in navigator)) return;
    busy = true;
    btn.classList.add("spin-refresh");
    toast("syncing the latest~ 🔄");
    const done = () => { location.reload(); };
    const timeout = setTimeout(done, 6000); // never leave her stuck waiting
    try {
      const reg = await navigator.serviceWorker.ready;
      const worker = reg.active;
      if (!worker) { clearTimeout(timeout); done(); return; }
      navigator.serviceWorker.addEventListener("message", function onMsg(e) {
        if (e.data && e.data.type === "REFRESH_DONE") {
          navigator.serviceWorker.removeEventListener("message", onMsg);
          clearTimeout(timeout);
          done();
        }
      });
      worker.postMessage({ type: "FORCE_REFRESH" });
    } catch (e) { clearTimeout(timeout); done(); }
  };
})();
