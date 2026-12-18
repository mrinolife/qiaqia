/* YaHa engine — Super-Chinese-style lesson sessions.
   Task types: intro, mc (meaning/pinyin/reverse/listen), pairs, tone,
   build (word-bank sentence), pintro/plisten/speak (phrases), story line-outs.
   Wrong answers requeue once; first-try accuracy → 1-3 stars.
   Plain script, shares globals with app.js (must load after it).
   Vietnamese UI follows QQ_VIETNAMESE; Mandarin characters/pinyin stay intact. */
const sessionText = (en, vi) => typeof ql === "function" ? ql(en, vi) : en;
function vietnameseHint(hanzi) {
  if (typeof QQ_VI === "undefined" || !QQ_VI) return "";
  const hints = { 学习: "Hán Việt: học tập", 历史: "Hán Việt: lịch sử", 文化: "Hán Việt: văn hóa", 注意: "Hán Việt: chú ý", 关系: "Hán Việt: quan hệ", 结束: "Hán Việt: kết thúc", 决定: "Hán Việt: quyết định", 准备: "Hán Việt: chuẩn bị", 参加: "Hán Việt: tham gia", 解决: "Hán Việt: giải quyết", 介绍: "Hán Việt: giới thiệu", 银行: "Hán Việt: ngân hàng", 经理: "Gợi nhớ: kinh lý → quản lý", 重要: "Hán Việt: trọng yếu", 主要: "Hán Việt: chủ yếu", 简单: "Hán Việt: giản đơn", 特别: "Hán Việt: đặc biệt", 希望: "Hán Việt: hy vọng", 习惯: "Hán Việt: tập quán → thói quen", 运动: "Hán Việt: vận động", 新闻: "Hán Việt: tân văn → tin tức", 问题: "Hán Việt: vấn đề", 同意: "Hán Việt: đồng ý", 要求: "Hán Việt: yêu cầu", 机会: "Hán Việt: cơ hội", 成绩: "Hán Việt: thành tích", 国家: "Hán Việt: quốc gia", 世界: "Hán Việt: thế giới", 提高: "Gợi nhớ: đề cao → nâng cao", 水平: "Gợi nhớ: thủy bình → trình độ", 考试: "Hán Việt: khảo thí → thi", 练习: "Hán Việt: luyện tập", 复习: "Hán Việt: phục tập → ôn tập", 选择: "Hán Việt: lựa chọn", 比较: "Hán Việt: bỉ giảo → so sánh", 时间: "Hán Việt: thời gian", 地方: "Hán Việt: địa phương → nơi/chỗ", 认真: "Gợi nhớ: nhận chân → nghiêm túc", 结婚: "Hán Việt: kết hôn", 电影: "Hán Việt: điện ảnh → phim", 电视: "Hán Việt: điện thị → TV", 故事: "Hán Việt: cố sự", 方便: "Cẩn thận: 方便 là thuận tiện, không phải ‘phương tiện’", 环境: "Cẩn thận: 环境 là môi trường, không luôn là ‘hoàn cảnh’" };
  return hints[hanzi] || "";
}

/* ---------- tiny sfx (WebAudio, no assets) ---------- */
const SFX = (() => {
  let ctx = null;
  const ac = () => {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  };
  const blip = (freqs, dur, type, gain) => {
    try {
      const c = ac(), t0 = c.currentTime;
      freqs.forEach((f, i) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = type || "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0, t0 + i * dur);
        g.gain.linearRampToValueAtTime(gain || 0.12, t0 + i * dur + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + (i + 1) * dur + 0.05);
        o.connect(g); g.connect(c.destination);
        o.start(t0 + i * dur); o.stop(t0 + (i + 1) * dur + 0.1);
      });
    } catch { /* audio blocked — fine */ }
  };
  return {
    right: () => blip([660, 880], 0.09),
    wrong: () => blip([330, 262], 0.13, "triangle", 0.09),
    tap:   () => blip([520], 0.05, "sine", 0.05),
    star:  () => blip([523, 659, 784, 1047], 0.11),
    fanfare: () => blip([523, 659, 784, 659, 784, 1047], 0.12),
  };
})();

/* ---------- art helper: agent pack first, legacy fallback ---------- */
function art(kind, mood, size) {
  const s = size || 64;
  // official art (local chars/*.png) only for authenticity; motion classes carry the mood
  const themeKind = (typeof S !== "undefined" && S.theme === "doraemon" &&
                      typeof THEME_ART_DORAEMON !== "undefined" && THEME_ART_DORAEMON[kind])
                     ? THEME_ART_DORAEMON[kind] : kind;
  if (typeof LOCAL_ART !== "undefined" && LOCAL_ART[themeKind])
    return `<img src="${LOCAL_ART[themeKind]}" width="${s}" height="${s}" class="mascot-${kind}" style="object-fit:contain" alt="">`;
  return "";
}
/* show clips: chars/anim/manifest.json maps moods -> gif files */
let QQ_ANIM = null;
fetch("chars/anim/manifest.json").then(r => r.ok ? r.json() : null).then(j => { QQ_ANIM = j; }).catch(() => {});
const DORAEMON_ANIM_MOOD = {
  celebrate: "doraemon_hachiware", cry: "doraemon_nobita", eat: "doraemon_hachiware",
  study: "doraemon_nobita", cheer: "doraemon_dorami", sleep: "doraemon_nobita",
  hunt: "doraemon_hachiware", market: "doraemon_suneo", group: "doraemon_hachiware",
  usagi: "doraemon_gian", ramen: "doraemon_hachiware",
};
const DORAEMON_ANIM_CLASS = {
  celebrate: "clip-celebrate", cry: "clip-cry", eat: "clip-eat", study: "clip-study",
  cheer: "clip-cheer", sleep: "clip-sleep", hunt: "clip-gadget", market: "clip-shopping",
  group: "clip-group", usagi: "clip-yell", ramen: "clip-eat",
};
function animGIF(mood, h) {
  if (typeof S !== "undefined" && S.theme === "doraemon") {
    const id = DORAEMON_ANIM_MOOD[mood];
    const cls = DORAEMON_ANIM_CLASS[mood];
    // the mood class lives on the wrapping div (not the <img>) so its ::before/
    // ::after decorations (confetti, tears, zzz, etc — style.css) actually render;
    // ::after is not generated on replaced elements like <img> in any browser.
    if (id && cls && typeof LOCAL_ART !== "undefined" && LOCAL_ART[id])
      return `<div class="animclip-static ${cls}"><img src="${LOCAL_ART[id]}" style="max-height:${h || 150}px" alt=""></div>`;
    // no art/class mapped for this mood (or the mapped art is missing) — never
    // render a dead/blank moment in doraemon theme: fall back to the flagship
    // mascot with a generic cheer clip, and only give up (return "") if even
    // that art is missing from LOCAL_ART.
    if (typeof LOCAL_ART !== "undefined" && LOCAL_ART["doraemon_hachiware"])
      return `<div class="animclip-static clip-cheer"><img src="${LOCAL_ART["doraemon_hachiware"]}" style="max-height:${h || 150}px" alt=""></div>`;
    return "";
  }
  const list = QQ_ANIM && QQ_ANIM[mood];
  if (!list || !list.length) return "";
  const f = list[Math.floor(Math.random() * list.length)];
  return `<img class="animclip" src="chars/anim/${f}" style="max-height:${h || 150}px" alt="">`;
}

function deco(name, size) {
  return "";
}

/* ---------- SRS (per word id) ---------- */
const SRS_STEPS = [10 * 60e3, 16 * 3600e3, 24 * 3600e3, 2 * 86400e3, 4 * 86400e3, 8 * 86400e3, 16 * 86400e3, 32 * 86400e3];
function srsTouch(id, right) {
  S.srs = S.srs || {};
  const c = S.srs[id] || { box: 0, due: 0 };
  // A miss drops to box 0 — the 10-minute relearn step, so the word comes back
  // inside the same sitting. It used to reset to box 1 (16 hours), which made
  // SRS_STEPS[0] unreachable dead code and let a missed word vanish for a day.
  c.box = right ? Math.min(SRS_STEPS.length - 1, (c.box || 0) + 1) : 0;
  c.due = Date.now() + SRS_STEPS[c.box];
  c.reviewed_at = Date.now();
  S.srs[id] = c; save();
}
function srsAdd(id) {
  S.srs = S.srs || {};
  if (!S.srs[id]) { S.srs[id] = { box: 1, due: Date.now() + SRS_STEPS[1] }; save(); }
}

/* ---------- tokenizer for sentence-build (greedy longest vocab match) ---------- */
const PUNCT_RE = /[。，？！、,.?! ]/g;
function tokenize(hanzi) {
  const clean = hanzi.replace(PUNCT_RE, "");
  const dict = window.__tokDict || (window.__tokDict = (() => {
    const set = new Set();
    D.vocab.forEach(v => set.add(v.hanzi));
    (window.YAHA_HSK2 || []).forEach(v => set.add(v.hanzi)); // HSK2 words tokenize whole
    return set;
  })());
  const toks = [];
  let i = 0;
  while (i < clean.length) {
    let hit = null;
    for (let len = Math.min(4, clean.length - i); len >= 2; len--) {
      const cand = clean.slice(i, i + len);
      if (dict.has(cand)) { hit = cand; break; }
    }
    if (!hit) hit = clean[i];
    toks.push(hit); i += hit.length;
  }
  return toks;
}

/* ---------- task builders ---------- */
function mcTask(w, sub, pool) { return { t: "mc", w, sub, pool }; }
function wordTasks(words, allPool, examples = D.phrases) {
  // intro→check per word, then a shuffled consolidation block
  const tasks = [];
  words.forEach(w => {
    tasks.push({ t: "intro", w, example: examples.find(p => p.hanzi.includes(w.hanzi)) });
    tasks.push(mcTask(w, "meaning", words));
  });
  const block = [];
  words.forEach(w => {
    block.push(mcTask(w, "listen", allPool));
    block.push(mcTask(w, Math.random() < 0.5 ? "reverse" : "pinyin", allPool));
    if (!w.audioText && w.hanzi.length === 1 && toneNumOf(w.pinyin) <= 4) block.push({ t: "tone", w });
  });
  tasks.push(...shuffle(block).slice(0, Math.max(6, words.length * 2)));
  tasks.push({ t: "pairs", words: words.slice(0, 5) });
  return tasks;
}
function phraseTasks(phrases) {
  const tasks = [];
  phrases.forEach(p => tasks.push({ t: "pintro", p }));
  const block = [];
  phrases.forEach(p => {
    block.push({ t: "plisten", p, pool: phrases });
    if (tokenize(p.hanzi).length >= 3) block.push({ t: "build", p });
  });
  tasks.push(...shuffle(block));
  // 2 speaking reps at the end (short ones)
  shuffle(phrases.slice()).sort((a, b) => a.hanzi.length - b.hanzi.length).slice(0, 2)
    .forEach(p => tasks.push({ t: "speak", p }));
  return tasks;
}
function examTasks(unit) {
  const words = unit.words || [];
  const phrases = unit.phrases || [];
  if (unit.check) {
    const [first, second, third] = sample(words, 3);
    return [
      mcTask(first, "meaning", words),
      mcTask(second, "listen", words),
      ...unit.grammarPoint.exercises.map(x => ({ t: "gbuild", x })),
      mcTask(third, "reverse", words),
      { t: "dcheck", ...unit.check },
    ];
  }
  const qs = [];
  words.forEach(w => {
    qs.push(mcTask(w, ["meaning", "reverse", "listen", "pinyin"][Math.floor(Math.random() * 4)], words.length >= 4 ? words : D.vocab));
    if (w.hanzi.length === 1 && toneNumOf(w.pinyin) <= 4 && Math.random() < 0.3) qs.push({ t: "tone", w });
  });
  phrases.forEach(p => { if (tokenize(p.hanzi).length >= 3) qs.push({ t: "build", p }); else qs.push({ t: "plisten", p, pool: phrases }); });
  return shuffle(qs).slice(0, 12);
}

/* ---------- the session runner ---------- */
function runSession(opts) {
  // opts: { title, tasks, nodeId, kind: "lesson"|"exam"|"review", host, onDone(stars, acc), backTo }
  const Q = opts.tasks.slice();
  const total0 = Q.length;
  let done = 0, firstTryRight = 0, firstTryTotal = 0, combo = 0, bestCombo = 0;
  const requeued = new Set();
  const host = opts.host || (typeof S !== "undefined" && S.theme === "doraemon" ? "hachiware" : "usagi");
  let alive = true;  // killed on quit so pending timeouts can't render into a dead screen
  // Leaving via the tab bar (not the ✕) also has to kill the session: the
  // post-answer auto-advance is on an 850ms timer, and firing it after the
  // screen was replaced threw an uncaught TypeError.
  window.__yahaKillSession = () => { alive = false; };
  speechSynthesis && speechSynthesis.cancel();

  view.innerHTML = "";
  const bar = el(`<div class="sess-top">
      <button class="iconbtn sess-quit" id="sQuit">✕</button>
      <div class="sess-bar"><div class="sess-fill" id="sFill"></div></div>
      <div class="sess-combo" id="sCombo"></div>
    </div>`);
  const body = el(`<div class="sess-body" id="sBody"></div>`);
  const foot = el(`<div class="sess-foot" id="sFoot"></div>`);
  // ambient sprinkles + a persistent host buddy who reacts to answers (mood sticks)
  const amb = el(`<div class="sess-ambient"><span class="amb a2">✨</span><span class="amb a4">🌸</span><span class="amb a7">⭐</span></div>`);
  const buddy = el(`<div class="sess-buddy" id="sBuddy"><span class="bob">${art(host, "idle", 54)}</span></div>`);
  view.append(bar, body, foot, amb, buddy);
  const buddyMood = (mood, right) => {
    const b = document.getElementById("sBuddy");
    if (b) b.innerHTML = `<span class="${right ? "bounce" : "droop"}">${art(host, mood, 54)}</span>`;
  };
  bar.querySelector("#sQuit").onclick = () => {
    alive = false;
    speechSynthesis && speechSynthesis.cancel();
    (opts.backTo || renderPath)();
  };
  const setBar = () => {
    bar.querySelector("#sFill").style.width = Math.round(done / Math.max(1, total0 + (Q.length + done - total0)) * 100) + "%";
    const c = bar.querySelector("#sCombo");
    c.innerHTML = combo >= 3 ? `🔥 ${combo}` : "";
    if (combo >= 3) { c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); }
  };

  const feedback = (right, correctHtml, wForSrs, then) => {
    firstTryTotal++;
    const first = true;
    if (right) { combo++; bestCombo = Math.max(bestCombo, combo); firstTryRight++; addXP(combo >= 3 ? 2 : 1); SFX.right(); }
    else { combo = 0; SFX.wrong(); }
    if (wForSrs && wForSrs.id) { right ? noteRight(wForSrs.id) : noteWrong(wForSrs.id); if (opts.kind === "review") srsTouch(wForSrs.id, right); }
    S.stats.quiz++; if (right) S.stats.correct++; save();
    setBar();
    foot.innerHTML = "";
    const mood = right ? (combo >= 4 ? "cheer" : "happy") : "sad";
    buddyMood(mood, right);
    const lines = QQ_VI ? (right ? ["Đúng rồi!", "Tốt lắm!", "Chính xác!"] : ["Thử lại nhé!", "Xem đáp án nhé."]) : right
      ? (combo >= 4 ? ["ワァ!! " + combo + " in a row!!", "太棒了!! on fire!!", "呀哈!! unstoppable!!"] : ["对了! 🌸", "太好了!", "没错!", "哇, nice!"])
      : ["呜呜… almost!", "うぅ… not quite!", "没关系, look:"];
    const f = el(`<div class="sess-react ${right ? "good" : "bad"}">
        <span class="react-mascot ${right ? "bounce" : "droop"}">${art(host, mood, 56)}</span>
        <div class="react-text"><b>${lines[Math.floor(Math.random() * lines.length)]}</b>
        ${right ? "" : `<div class="react-fix">${correctHtml}</div>`}</div>
        ${right ? "" : `<button class="btn small pink" id="sGo">${sessionText("continue →", "tiếp tục →")}</button>`}</div>`);
    foot.appendChild(f);
    const safeThen = () => { if (alive) then(); };
    if (right) setTimeout(safeThen, 850);
    else f.querySelector("#sGo").onclick = safeThen;
  };

  const next = () => {
    if (!alive) return;
    foot.innerHTML = "";
    if (!Q.length) return finish();
    const task = Q.shift();
    done++;
    setBar();
    body.innerHTML = "";
    const miss = correctHtml => alive && feedback(false, correctHtml, task.w || null, () => {
      // requeue a fresh copy once so she retries it before the end
      const key = JSON.stringify([task.t, (task.w || task.p || {}).hanzi, task.x && task.x.answer, task.sub]);
      if (!requeued.has(key) && opts.kind !== "exam") { requeued.add(key); Q.push({ ...task, retry: true }); }
      next();
    });
    const hit = w => alive && feedback(true, "", w, next);
    TASK_UI[task.t](task, { hit, miss, feedback, next, host });
  };

  const finish = () => {
    alive = false;
    speechSynthesis && speechSynthesis.cancel();
    const acc = firstTryTotal ? firstTryRight / firstTryTotal : 1;
    const pass = opts.kind !== "exam" || acc >= 0.6;
    const speaking = opts.kind === "speaking";
    const stars = speaking ? (firstTryRight === total0 ? 3 : firstTryRight > 0 ? 2 : 1)
      : !pass ? 0 : acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
    if (pass) {
      bumpStreak(); confetti(); SFX.fanfare();
      addXP(opts.kind === "exam" ? 20 : 10);
      if (stars === 3) { addXP(5); awardSnack(); }
      if (opts.nodeId) {
        S.stars = S.stars || {};
        if (stars > (S.stars[opts.nodeId] || 0)) S.stars[opts.nodeId] = stars;
        save();
      }
      if (opts.onDone) opts.onDone(stars, acc);
    } else SFX.wrong();
    const mood = pass ? "cheer" : "sad";
    const msg = speaking ? sessionText("Speaking practice finished", "Đã luyện nói xong") : opts.kind === "exam"
      ? (pass ? sessionText("Unit cleared!", "Hoàn thành bài luyện!") : sessionText("Keep trying!", "Cố lên, luyện lại nhé!"))
      : sessionText("lesson clear! ✨", "Xong bài rồi! ✨");
    view.innerHTML = "";
    // success clips: usual usagi/celebrate rotation carries ~70% of the weight;
    // spice in ramen/market/group scene-callbacks the other ~30% for variety
    const successMood = Math.random() < 0.3
      ? ["ramen", "market", "group"][Math.floor(Math.random() * 3)]
      : (Math.random() < 0.55 ? "usagi" : "celebrate");
    const clip = animGIF(!pass ? "cry" : successMood, 160) || animGIF(pass ? "celebrate" : "cry", 160);
    view.append(el(`<div class="sess-done">
        ${clip ? `<div class="done-clip">${clip}</div>` : ""}
        <div class="done-mascot ${pass ? "bounce" : "droop"}" ${clip ? 'style="display:none"' : ""}>${art(host, mood, 110)}</div>
        <div class="done-stars">${[1, 2, 3].map(n => `<span class="star ${n <= stars ? "on" : ""}" style="animation-delay:${n * 0.18}s">★</span>`).join("")}</div>
        <h2>${msg}</h2>
        <div class="done-statline">${speaking ? firstTryRight + "/" + total0 + " " + sessionText("lines practiced", "câu đã luyện") : Math.round(acc * 100) + "% · " + sessionText("best combo ", "combo tốt nhất ") + bestCombo} · +${(pass ? (opts.kind === "exam" ? 20 : 10) : 0) + firstTryRight} ✨xp</div>
        ${pass && stars === 3 ? `<div class="done-snack">${sessionText("3 stars — snack time! 🍙", "Đạt 3 sao! 🍙")}</div>` : ""}
        <div class="cardrow" style="justify-content:center">
          ${!pass || stars < 3 ? `<button class="btn pink" id="dAgain">${pass ? sessionText("try for ★★★", "cố đạt ★★★") : sessionText("retry", "làm lại")}</button>` : ""}
          <button class="btn yellow" id="dOn">${pass ? sessionText("continue →", "tiếp tục →") : sessionText("back", "quay lại")}</button>
        </div></div>`));
    const ag = document.getElementById("dAgain");
    if (ag) ag.onclick = () => runSession(opts);
    document.getElementById("dOn").onclick = () => { speechSynthesis && speechSynthesis.cancel(); (opts.backTo || renderPath)(); };
    [1, 2, 3].forEach(n => { if (n <= stars) setTimeout(SFX.star, 300 + n * 180); });
  };

  next();
}

/* ---------- task UIs ---------- */
const TASK_UI = {

  intro(task, s) {
    const w = task.w;
    const ex = task.example;
    document.getElementById("sBody").append(el(`<div class="task">
      <div class="task-ask">${sessionText("new word ✨", "từ mới ✨")}</div>
      <div class="introcard wob">
        <div class="hanzi-xl tappable" id="iHz">${esc(w.hanzi)}</div>${tradChip(w.hanzi)}
        <div class="pinyin big">${esc(w.pinyin)}</div>
        <div class="en">${esc(w.en)}</div>${vietnameseHint(w.hanzi) ? `<div class="muted" style="margin-top:5px">${esc(vietnameseHint(w.hanzi))}</div>` : ""}
        <div class="cardrow" style="justify-content:center"><button class="iconbtn" id="iS" title="play">${icon("play", 26)}</button><button class="iconbtn" id="iSl" title="play slowly">${icon("turtle", 26)}</button></div>
        ${ex ? `<div class="intro-ex">${esc(ex.hanzi)}<br><span class="muted">${esc(ex.pinyin)} · ${esc(ex.en)}</span></div>` : ""}
      </div>
      <button class="btn big yellow" id="iGo">${sessionText("got it! →", "đã hiểu →")}</button></div>`));
    speakWord(w);
    document.getElementById("iHz").onclick = () => speakWord(w);
    document.getElementById("iS").onclick = () => speakWord(w);
    document.getElementById("iSl").onclick = () => speakWord(w, 0.5);
    document.getElementById("iGo").onclick = () => { SFX.tap(); srsAdd(w.id); s.next(); };
  },

  mc(task, s) {
    const w = task.w, sub = task.sub;
    const pool = (task.pool && task.pool.length >= 4 ? task.pool : D.vocab);
    const labelOf = o => sub === "pinyin" ? stripTones(o.pinyin) : (sub === "listen" || sub === "reverse") ? o.hanzi : o.en.toLowerCase();
    const others = [];
    for (const v of shuffle(pool.concat(pool.length < 6 ? D.vocab : []))) {
      if (others.length === 3) break;
      if (v.hanzi !== w.hanzi && labelOf(v) !== labelOf(w) && !others.some(o => labelOf(o) === labelOf(v))) others.push(v);
    }
    const opts = shuffle([w, ...others]);
    const ask = { meaning: sessionText("what does it mean?", "nghĩa là gì?"), pinyin: sessionText("how is it read?", "đọc thế nào?"), reverse: sessionText("which one is “" + w.en + "”?", "từ nào nghĩa là “" + w.en + "”?"), listen: sessionText("what do you hear? 👂", "bạn nghe thấy gì? 👂") }[sub];
    const big = sub === "listen"
      ? `<div class="listenbtns"><button class="iconbtn xl" id="qS" title="play">${icon("play", 36)}</button><button class="iconbtn" id="qSl" title="play slowly">${icon("turtle", 26)}</button></div>`
      : sub === "reverse" ? `<div class="task-en">${esc(w.en)}</div>`
      : `<div class="hanzi-xl tappable" id="qHz">${esc(w.hanzi)}</div>`;
    const label = o => sub === "pinyin" ? o.pinyin : sub === "reverse" ? o.hanzi + '<span class="ch-pin">' + esc(o.pinyin) + "</span>" : sub === "listen" ? o.hanzi + '<span class="ch-pin">' + esc(o.en) + "</span>" : o.en;
    document.getElementById("sBody").append(el(`<div class="task">
      <div class="task-ask">${ask}</div>${big}
      <div class="choices">${opts.map((o, i) => `<button class="choice ${sub === "reverse" || sub === "listen" ? "hz" : ""}" data-i="${i}">${label(o)}</button>`).join("")}</div></div>`));
    if (sub === "listen") {
      document.getElementById("qS").onclick = () => speakWord(w);
      document.getElementById("qSl").onclick = () => speakWord(w, 0.5);
      speakWord(w);
    }
    const hz = document.getElementById("qHz");
    if (hz) hz.onclick = () => speakWord(w);
    document.querySelectorAll("#sBody .choice").forEach(b => b.onclick = () => {
      const o = opts[+b.dataset.i], right = o.hanzi === w.hanzi;
      b.classList.add(right ? "right" : "wrong");
      if (!right) document.querySelectorAll("#sBody .choice")[opts.indexOf(w)].classList.add("right");
      document.querySelectorAll("#sBody .choice").forEach(x => x.disabled = true);
      if (sub !== "listen") speakWord(w);
      right ? s.hit(w) : s.miss(`<b>${esc(w.hanzi)}</b> ${esc(w.pinyin)} = ${esc(w.en)}`);
    });
  },

  tone(task, s) {
    const w = task.w, answer = toneNumOf(w.pinyin);
    document.getElementById("sBody").append(el(`<div class="task">
      <div class="task-ask">${sessionText("which tone do you hear? 🎵", "bạn nghe thanh mấy? 🎵")}</div>
      <div class="listenbtns"><button class="iconbtn xl" id="tS" title="play">${icon("play", 36)}</button></div>
      <div class="choices">${[[sessionText("1 ā high & flat", "1 ā cao và ngang"), 1], [sessionText("2 á rising", "2 á đi lên"), 2], [sessionText("3 ǎ dip down-up", "3 ǎ hạ rồi lên"), 3], [sessionText("4 à falling", "4 à rơi mạnh"), 4]]
        .map(([txt, n]) => `<button class="choice" data-n="${n}">${txt}</button>`).join("")}</div></div>`));
    document.getElementById("tS").onclick = () => speakWord(w, 0.55);
    speakWord(w, 0.55);
    document.querySelectorAll("#sBody .choice").forEach(b => b.onclick = () => {
      const right = +b.dataset.n === answer;
      b.classList.add(right ? "right" : "wrong");
      if (!right) document.querySelector(`#sBody .choice[data-n="${answer}"]`).classList.add("right");
      document.querySelectorAll("#sBody .choice").forEach(x => x.disabled = true);
      right ? s.hit(w) : s.miss(`${esc(w.hanzi)} (${esc(w.pinyin)}) ${sessionText("is tone", "là thanh")} <b>${answer}</b>`);
    });
  },

  pairs(task, s) {
    const words = task.words.slice(0, 5);
    const left = shuffle(words), right = shuffle(words);
    let sel = null, matched = 0, misses = 0;
    document.getElementById("sBody").append(el(`<div class="task">
      <div class="task-ask">${sessionText("match the pairs!", "Ghép cặp!")}</div>
      <div class="pairs">
        <div class="paircol">${left.map(w => `<button class="pairbtn hzp" data-h="${esc(w.hanzi)}">${esc(w.hanzi)}</button>`).join("")}</div>
        <div class="paircol">${right.map(w => `<button class="pairbtn" data-h="${esc(w.hanzi)}">${esc(w.en)}</button>`).join("")}</div>
      </div></div>`));
    document.querySelectorAll("#sBody .pairbtn").forEach(b => b.onclick = () => {
      if (b.classList.contains("gone")) return;
      SFX.tap();
      const isHz = b.classList.contains("hzp");
      if (isHz) speakWord(words.find(w => w.hanzi === b.dataset.h));
      if (!sel) { sel = b; b.classList.add("sel"); return; }
      if (sel === b) { b.classList.remove("sel"); sel = null; return; }
      const sameSide = sel.classList.contains("hzp") === isHz;
      if (sameSide) { sel.classList.remove("sel"); sel = b; b.classList.add("sel"); return; }
      if (sel.dataset.h === b.dataset.h) {
        [sel, b].forEach(x => { x.classList.remove("sel"); x.classList.add("gone"); });
        matched++; SFX.right();
        if (matched === words.length) {
          misses === 0 ? s.hit(null) : s.feedback(misses <= 1, misses <= 1 ? "" : sessionText("All matched — let’s try again.", "Đã ghép xong. Luyện lại nhé."), null, s.next);
        }
      } else {
        misses++; SFX.wrong();
        [sel, b].forEach(x => { x.classList.add("shake"); setTimeout(() => x.classList.remove("shake", "sel"), 400); });
      }
      sel = null;
    });
  },

  pintro(task, s) {
    const p = task.p;
    document.getElementById("sBody").append(el(`<div class="task">
      <div class="task-ask">${sessionText("new phrase 💬", "câu mới 💬")}</div>
      <div class="introcard wob">
        <div class="hanzi-lg tappable" id="pHz">${esc(p.hanzi)}</div>${tradChip(p.hanzi)}
        <div class="pinyin big">${esc(p.pinyin)}</div>
        <div class="en">${esc(p.en)}</div>
        ${p.note ? `<div class="note">${icon("bulb", 15)} ${esc(p.note)}</div>` : ""}
        <div class="cardrow" style="justify-content:center"><button class="iconbtn" id="pS" title="play">${icon("play", 26)}</button><button class="iconbtn" id="pSl" title="play slowly">${icon("turtle", 26)}</button></div>
      </div>
      <button class="btn big yellow" id="pGo">${sessionText("got it! →", "đã hiểu →")}</button></div>`));
    speak(p.hanzi);
    document.getElementById("pHz").onclick = () => speak(p.hanzi);
    document.getElementById("pS").onclick = () => speak(p.hanzi);
    document.getElementById("pSl").onclick = () => speak(p.hanzi, 0.5);
    document.getElementById("pGo").onclick = () => { SFX.tap(); s.next(); };
  },

  plisten(task, s) {
    const p = task.p;
    const pool = (task.pool || []).filter(x => x.hanzi !== p.hanzi && x.en !== p.en);
    const others = shuffle(pool.length >= 3 ? pool : pool.concat(D.phrases.filter(x => x.hanzi !== p.hanzi))).slice(0, 3);
    const opts = shuffle([p, ...others]);
    document.getElementById("sBody").append(el(`<div class="task">
      <div class="task-ask">${sessionText("listen — what does it mean? 👂", "nghe — nghĩa là gì? 👂")}</div>
      <div class="listenbtns"><button class="iconbtn xl" id="plS" title="play">${icon("play", 36)}</button><button class="iconbtn" id="plSl" title="play slowly">${icon("turtle", 26)}</button></div>
      <div class="choices">${opts.map((o, i) => `<button class="choice" data-i="${i}">${esc(o.en)}</button>`).join("")}</div></div>`));
    document.getElementById("plS").onclick = () => speak(p.hanzi);
    document.getElementById("plSl").onclick = () => speak(p.hanzi, 0.5);
    speak(p.hanzi, 0.85);
    document.querySelectorAll("#sBody .choice").forEach(b => b.onclick = () => {
      const right = opts[+b.dataset.i].hanzi === p.hanzi;
      b.classList.add(right ? "right" : "wrong");
      if (!right) document.querySelectorAll("#sBody .choice")[opts.indexOf(p)].classList.add("right");
      document.querySelectorAll("#sBody .choice").forEach(x => x.disabled = true);
      right ? s.hit(null) : s.miss(`<b>${esc(p.hanzi)}</b> = ${esc(p.en)}`);
    });
  },

  dcheck(task, s) {
    const { line, prompt, answer, distractors } = task;
    const choices = shuffle([answer, ...distractors]);
    const card = el(`<div class="task">
      <div class="task-ask">${sessionText("Dialogue comprehension", "Hiểu hội thoại")}</div>
      <div class="task-en">${esc(prompt)}</div>
      <div class="listenbtns">
        <button class="iconbtn xl" data-play title="Play dialogue line">${icon("play", 36)}</button>
        <button class="iconbtn" data-slow title="Play dialogue line slowly">${icon("turtle", 26)}</button>
      </div>
      <div class="choices">${choices.map((label, i) => `<button class="choice" data-i="${i}">${esc(label)}</button>`).join("")}</div>
      </div>`);
    document.getElementById("sBody").append(card);
    card.querySelector("[data-play]").onclick = () => speak(line.hanzi);
    card.querySelector("[data-slow]").onclick = () => speak(line.hanzi, 0.5);
    speak(line.hanzi);
    const buttons = [...card.querySelectorAll(".choice")];
    buttons.forEach((button, i) => button.onclick = () => {
      const right = choices[i] === answer;
      buttons.forEach(choice => { choice.disabled = true; });
      buttons[choices.indexOf(answer)].classList.add("right");
      if (right) s.hit(null);
      else {
        button.classList.add("wrong");
        s.miss(`<b>${esc(line.hanzi)}</b><br>${esc(line.en)}<br>${esc(answer)}`);
      }
    });
  },

  build(task, s) {
    const p = task.p;
    const toks = tokenize(p.hanzi);
    const distract = shuffle(activeCourseVocab().filter(v => v.hanzi.length <= 2 && !toks.includes(v.hanzi))).slice(0, Math.min(3, 2 + (toks.length > 4 ? 1 : 0))).map(v => v.hanzi);
    const bank = shuffle(toks.concat(distract));
    const chosen = [];
    document.getElementById("sBody").append(el(`<div class="task">
      <div class="task-ask">${sessionText("build the sentence! 🧩", "xếp thành câu! 🧩")}</div>
      <div class="task-en">“${esc(p.en)}”</div>
      <div class="listenbtns"><button class="iconbtn" id="bS" title="play">${icon("play", 26)}</button></div>
      <div class="buildline wob" id="bLine"><span class="build-hint">${sessionText("tap the tiles ↓", "Chạm vào các từ ↓")}</span></div>
      <div class="bank" id="bBank">${bank.map((t, i) => `<button class="tile" data-i="${i}">${esc(t)}</button>`).join("")}</div>
      <button class="btn big blue" id="bCheck" disabled>${sessionText("check ✓", "Kiểm tra ✓")}</button></div>`));
    document.getElementById("bS").onclick = () => speak(p.hanzi, 0.75);
    const line = document.getElementById("bLine"), check = document.getElementById("bCheck");
    const redraw = () => {
      line.innerHTML = chosen.length ? chosen.map((c, i) => `<button class="tile picked" data-p="${i}">${esc(c.t)}</button>`).join("") : `<span class="build-hint">${sessionText("tap the tiles ↓", "Chạm vào các từ ↓")}</span>`;
      check.disabled = !chosen.length;
      line.querySelectorAll(".tile").forEach(b => b.onclick = () => {
        SFX.tap();
        const c = chosen.splice(+b.dataset.p, 1)[0];
        document.querySelector(`#bBank .tile[data-i="${c.i}"]`).classList.remove("used");
        redraw();
      });
    };
    document.querySelectorAll("#bBank .tile").forEach(b => b.onclick = () => {
      if (b.classList.contains("used")) return;
      SFX.tap(); speak(bank[+b.dataset.i]);
      b.classList.add("used");
      chosen.push({ t: bank[+b.dataset.i], i: +b.dataset.i });
      redraw();
    });
    check.onclick = () => {
      const got = chosen.map(c => c.t).join("");
      const want = p.hanzi.replace(PUNCT_RE, "");
      const right = got === want;
      speak(p.hanzi, 0.8);
      right ? s.hit(null) : s.miss(`<b>${esc(p.hanzi)}</b><br>${esc(p.pinyin)}`);
    };
  },

  speak(task, s) {
    const p = task.p;
    document.getElementById("sBody").append(el(`<div class="task">
      <div class="task-ask">${sessionText("your turn — say it! 🎤", "đến lượt bạn — nói nhé! 🎤")}</div>
      ${task.cue ? `<button class="gex" id="skCue">${icon("play", 17)} ${esc(task.cue.hanzi)}<br>
        <span class="muted">${esc(task.cue.en)}</span></button>` : ""}
      <div class="introcard wob">
        <div class="hanzi-lg tappable" id="skHz">${esc(p.hanzi)}</div>
        <div class="pinyin big">${esc(p.pinyin)}</div>
        <div class="en muted">${esc(p.en)}</div>
        <div class="cardrow" style="justify-content:center"><button class="iconbtn" id="skS" title="play">${icon("play", 26)}</button><button class="iconbtn" id="skSl" title="play slowly">${icon("turtle", 26)}</button></div>
      </div>
      <div id="skZone" class="center"></div>
      <button class="btn small ghost" id="skSkip">${sessionText("skip this one", "Bỏ qua câu này")}</button></div>`));
    speak(p.hanzi, 0.8);
    const cue = document.getElementById("skCue");
    if (cue) cue.onclick = () => speak(task.cue.hanzi);
    document.getElementById("skHz").onclick = () => speak(p.hanzi);
    document.getElementById("skS").onclick = () => speak(p.hanzi);
    document.getElementById("skSl").onclick = () => speak(p.hanzi, 0.5);
    document.getElementById("skSkip").onclick = () => s.next();
    const zone = document.getElementById("skZone");
    if (SR && window.isSecureContext && S.speakingOn !== false) {
      zone.append(el(`<div class="miczone"><p class="muted">${sessionText("Speech recognition checks the approximate text, not pronunciation or tones.", "Nhận diện giọng nói chỉ đối chiếu sơ bộ chữ nghe được; không chấm thanh điệu hoặc phát âm.")}</p><button class="mic" id="skMic" title="speak">${icon("mic", 32)}</button><div class="heard" id="skHeard"></div>
        <button class="btn small ghost" id="skNoSpeak" style="margin-top:8px">${icon("micOff", 17)} ${sessionText("not right now — skip speaking", "Bỏ qua luyện nói lúc này")}</button></div>`));
      const mic = document.getElementById("skMic"), heard = document.getElementById("skHeard");
      document.getElementById("skNoSpeak").onclick = () => { S.speakingOn = false; save(); shadowFallback(); };
      mic.onclick = async () => {
        try { const st = await navigator.mediaDevices.getUserMedia({ audio: true }); st.getTracks().forEach(t => t.stop()); }
        catch { toast("🎤 mic is blocked — you can still speak along"); shadowFallback(); return; }
        const r = new SR(); r.lang = "zh-CN"; r.maxAlternatives = 3;
        let got = false;
        SFX.tap(); mic.classList.add("listening"); heard.textContent = sessionText("listening — say it now!", "đang nghe — nói nhé!");
        const missCue = msg => {
          SFX.wrong();
          mic.classList.remove("listening"); mic.classList.add("shake");
          setTimeout(() => mic.classList.remove("shake"), 400);
          heard.textContent = ""; toast(msg);
        };
        const watchdog = setTimeout(() => {
          if (got) return;
          got = true;
          try { r.abort(); } catch {}
          missCue("mic check timed out — try again, or skip this one");
        }, 6000);
        r.onresult = e => {
          if (got) return;
          got = true; clearTimeout(watchdog);
          const alts = [...e.results[0]].map(a => a.transcript.replace(PUNCT_RE, ""));
          const target = p.hanzi.replace(PUNCT_RE, "");
          const hit = alts.some(a => a === target || a.includes(target) || (target.includes(a) && a.length >= Math.ceil(target.length * 0.6)));
          heard.textContent = "heard: " + alts[0];
          S.stats.spoken++; save();
          mic.classList.remove("listening");
          hit ? s.hit(null) : s.miss(`play it slowly and try once more — or skip, no pressure!`);
        };
        r.onerror = e => {
          if (got) return;
          got = true; clearTimeout(watchdog);
          // most errors (no-speech, network, us calling abort()) are transient —
          // the mic itself still works, so let her just tap and try again. Only
          // give up on real mic checking when the mic access itself is broken.
          const fatal = e && (e.error === "not-allowed" || e.error === "service-not-allowed" || e.error === "audio-capture");
          if (fatal) {
            missCue("mic access isn't working here — play it slowly and shadow it out loud and tap 'said it'");
            setTimeout(shadowFallback, 350); // let the shake/sound land before the UI swaps
          } else if (e && e.error === "no-speech") {
            missCue("didn't hear anything — tap the mic and try again!");
          } else {
            missCue("mic hiccup — tap the mic to try again");
          }
        };
        r.onend = () => { clearTimeout(watchdog); mic.classList.remove("listening"); if (!got) { got = true; missCue("didn't catch that — try again or skip"); } };
        try { r.start(); } catch { missCue("mic is busy — try again in a second"); }
      };
    } else shadowFallback();
    function shadowFallback() {
      if (document.getElementById("skSaid")) return;
      zone.innerHTML = "";
      zone.append(el(`<div class="miczone"><div class="muted" style="margin:6px 0">${sessionText("No mic check here — play slowly and repeat aloud twice.", "Nghe chậm rồi đọc thành tiếng hai lần.")}${S.speakingOn === false ? sessionText("<br>(Speaking practice is off; enable it in settings.)", "<br>(Luyện nói đang tắt; có thể bật lại trong cài đặt.)") : ""}</div>
        <button class="btn pink" id="skSaid">${sessionText("said it!", "Đã nói!")}</button></div>`));
      document.getElementById("skSaid").onclick = () => { S.stats.spoken++; save(); s.hit(null); };
    }
  },

  gintro(task, s) {
    const g = task.g;
    document.getElementById("sBody").append(el(`<div class="task">
      <div class="task-ask">${sessionText("grammar point 🧩", "Ngữ pháp 🧩")}</div>
      <div class="introcard wob" style="text-align:left">
        <h3 style="margin:0 0 4px">${esc(g.title)}</h3>
        <div class="gpattern">${esc(g.pattern)}</div>
        <div style="margin:8px 0">${esc(g.explain)}</div>
        ${g.examples.map((x, i) => `<button class="gex" data-i="${i}">
          <span class="hz">${esc(x.hanzi)}</span> <span class="pinyin">${esc(x.pinyin)}</span><br>
          <span class="muted">${esc(x.en)}</span></button>`).join("")}
      </div>
      <button class="btn big yellow" id="gGo">${sessionText("got it! →", "Đã hiểu →")}</button></div>`));
    document.querySelectorAll("#sBody .gex").forEach(b => b.onclick = () => speak(g.examples[+b.dataset.i].hanzi, 0.8));
    speak(g.examples[0].hanzi, 0.85);
    document.getElementById("gGo").onclick = () => { SFX.tap(); s.next(); };
  },

  gbuild(task, s) {
    const x = task.x; // {words, answer, en}
    const distract = isExamCourse() ? [] : shuffle(activeCourseVocab().filter(v => v.hanzi.length <= 2 && !x.words.includes(v.hanzi))).slice(0, 2).map(v => v.hanzi);
    const bank = shuffle(x.words.concat(distract));
    const chosen = [];
    document.getElementById("sBody").append(el(`<div class="task">
      <div class="task-ask">${task.hint ? esc(task.hint) + " · " : ""}${sessionText("build it! 🧩", "Sắp xếp câu 🧩")}</div>
      <div class="task-en">“${esc(x.en)}”</div>
      <div class="buildline wob" id="gLine"><span class="build-hint">${sessionText("tap the tiles ↓", "Chạm vào các từ ↓")}</span></div>
      <div class="bank" id="gBank">${bank.map((t, i) => `<button class="tile" data-i="${i}">${esc(t)}</button>`).join("")}</div>
      <button class="btn big blue" id="gCheck" disabled>${sessionText("check ✓", "Kiểm tra ✓")}</button></div>`));
    const line = document.getElementById("gLine"), check = document.getElementById("gCheck");
    const redraw = () => {
      line.innerHTML = chosen.length ? chosen.map((c, i) => `<button class="tile picked" data-p="${i}">${esc(c.t)}</button>`).join("") : `<span class="build-hint">${sessionText("tap the tiles ↓", "Chạm vào các từ ↓")}</span>`;
      check.disabled = !chosen.length;
      line.querySelectorAll(".tile").forEach(b => b.onclick = () => {
        SFX.tap();
        const c = chosen.splice(+b.dataset.p, 1)[0];
        document.querySelector(`#gBank .tile[data-i="${c.i}"]`).classList.remove("used");
        redraw();
      });
    };
    document.querySelectorAll("#gBank .tile").forEach(b => b.onclick = () => {
      if (b.classList.contains("used")) return;
      SFX.tap();
      if (x.playTiles !== false) speak(bank[+b.dataset.i]);
      b.classList.add("used");
      chosen.push({ t: bank[+b.dataset.i], i: +b.dataset.i });
      redraw();
    });
    check.onclick = () => {
      const got = chosen.map(c => c.t).join("");
      const right = got === x.answer.replace(PUNCT_RE, "");
      speak(x.answer, 0.85);
      right ? s.hit(null) : s.miss(`<b>${esc(x.answer)}</b> — ${esc(x.en)}`);
    };
  },
};

/* ---------- session entry points ---------- */
function startNode(node, backTo, extra) {
  const host = node.host || (S.theme === "doraemon" ? "hachiware" : "chiikawa");
  if (node.kind === "words") {
    runSession({ title: node.title, tasks: wordTasks(node.words, node.unitWords || node.words, node.examples), nodeId: node.id, kind: "lesson", host, backTo, ...extra });
  } else if (node.kind === "phrases") {
    runSession({ title: node.title, tasks: phraseTasks(node.phrases), nodeId: node.id, kind: "lesson", host, backTo, ...extra });
  } else if (node.kind === "story") {
    runStory(node, backTo);
  } else if (node.kind === "grammar") {
    const tasks = [];
    node.points.forEach(g => {
      tasks.push({ t: "gintro", g });
      shuffle(g.exercises || []).slice(0, 2).forEach(x => tasks.push({ t: "gbuild", x, hint: g.title }));
    });
    runSession({ title: node.title, tasks, nodeId: node.id, kind: "lesson", host, backTo, ...extra });
  } else if (node.kind === "speaking") {
    const { turns, learner } = node.dialogue;
    const tasks = turns.flatMap((p, i) => p.who === learner ? [{ t: "speak", p, cue: turns[i - 1] }] : []);
    runSession({ title: node.title, tasks, nodeId: node.id, kind: "speaking", host, backTo, ...extra });
  } else if (node.kind === "exam") {
    const tasks = node.unit.grammar
      ? shuffle(node.unit.grammar.flatMap(g => (g.exercises || []).map(x => ({ t: "gbuild", x })))).slice(0, 12)
      : examTasks(node.unit);
    runSession({ title: node.title, tasks, nodeId: node.id, kind: "exam", host, backTo, ...extra });
  }
}

/* story node: guided dialogue with comprehension checks */
function runStory(node, backTo) {
  const d = node.dialogue;
  speechSynthesis && speechSynthesis.cancel();
  view.innerHTML = "";
  view.append(el(`<div class="sess-top"><button class="iconbtn sess-quit" id="stQuit">✕</button>
    <div class="story-title">${d.emoji || "📖"} ${esc(d.title)}</div></div>`));
  const wrap = el(`<div class="bubblewrap storywrap"></div>`);
  const tray = el(`<div class="chattray"></div>`);
  view.append(wrap, tray);
  let alive = true;
  window.__yahaKillSession = () => { alive = false; };
  document.getElementById("stQuit").onclick = () => { alive = false; speechSynthesis && speechSynthesis.cancel(); (backTo || renderPath)(); };
  let i = 0, right = 0, asked = 0;
  const step = () => {
    if (!alive) return;
    tray.innerHTML = "";
    if (i >= d.turns.length) return finish();
    const t = d.turns[i++];
    const b = el(`<div class="bubble ${t.who} popin"><div class="hz">${esc(t.hanzi)}</div>
      <div class="pinyin">${esc(t.pinyin)}</div><div class="en">${esc(t.en)}</div></div>`);
    b.onclick = () => speak(t.hanzi, 0.85);
    wrap.appendChild(b);
    b.scrollIntoView({ block: "end", behavior: "smooth" });
    speak(t.hanzi, 0.85, () => {});
    // every ~3rd line, quick comprehension tap
    if (i % 3 === 0 && i < d.turns.length) {
      asked++;
      const opts = shuffle([t, ...shuffle(d.turns.filter(x => x.en !== t.en)).slice(0, 2)]);
      tray.append(el(`<div class="task-ask" style="margin-bottom:4px">what did that mean? 👀</div>`));
      opts.forEach(o => {
        const c = el(`<button class="choice">${esc(o.en)}</button>`);
        c.onclick = () => {
          tray.querySelectorAll(".choice").forEach(x => x.disabled = true);
          const ok = o.en === t.en;
          c.classList.add(ok ? "right" : "wrong");
          if (ok) { right++; SFX.right(); } else SFX.wrong();
          setTimeout(step, ok ? 500 : 1100);
        };
        tray.appendChild(c);
      });
    } else {
      const nx = el(`<button class="btn small blue" style="margin:4px auto;display:block">next →</button>`);
      nx.onclick = step;
      tray.appendChild(nx);
    }
  };
  const finish = () => {
    if (!alive) return;
    alive = false;
    const acc = asked ? right / asked : 1;
    const stars = acc >= 0.9 ? 3 : acc >= 0.6 ? 2 : 1;
    S.stars = S.stars || {};
    if (stars > (S.stars[node.id] || 0)) S.stars[node.id] = stars;
    addXP(10); bumpStreak(); save(); confetti(); SFX.fanfare();
    tray.innerHTML = "";
    const sclip = animGIF("cheer", 130) || animGIF("celebrate", 130);
    tray.append(el(`<div class="sess-done" style="padding:12px">
      ${sclip ? `<div class="done-clip">${sclip}</div>` : `<div class="done-mascot bounce">${art(node.host || "hachiware", "cheer", 90)}</div>`}
      <div class="done-stars">${[1, 2, 3].map(n => `<span class="star ${n <= stars ? "on" : ""}">★</span>`).join("")}</div>
      <h3 style="display:flex;align-items:center;gap:6px">${icon("book", 18)} story done!</h3>
      <button class="btn yellow" id="stOn">continue →</button></div>`));
    document.getElementById("stOn").onclick = () => { speechSynthesis && speechSynthesis.cancel(); (backTo || renderPath)(); };
  };
  step();
}

/* review session from due SRS words */
function startReview(backTo) {
  const due = shuffle(dueCards()).slice(0, 15);
  if (!due.length) { toast(sessionText("Nothing due — learn something new!", "Không còn thẻ đến hạn. Học bài mới nhé!")); return; }
  const tasks = [];
  due.forEach(w => {
    tasks.push(mcTask(w, ["meaning", "listen", "reverse", "pinyin"][Math.floor(Math.random() * 4)], due.length >= 4 ? due : activeCourseVocab()));
  });
  for (let i = 0; i + 4 <= due.length && tasks.length < 22; i += 4) tasks.push({ t: "pairs", words: due.slice(i, i + 4) });
  runSession({ title: sessionText("Review", "Ôn tập"), tasks: shuffle(tasks), kind: "review", host: "usagi", backTo: backTo || renderReview });
}
