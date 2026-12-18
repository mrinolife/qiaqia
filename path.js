/* YaHa path — Super-Chinese-style unit/lesson map over the HSK1 + Taiwan content.

   Loads last; owns boot. Plain script, shares globals with app.js/engine.js. */

/* Each unit's chapter mark. These used to be emoji sitting in the banner right
   next to the drawn buttons — same slot, two different drawing styles, and a
   different picture on iPhone than on desktop. The map-node faces and the
   ambient sprites stay emoji on purpose: those are illustration inside the
   artwork, not interface chrome. */
const UNIT_ICON = {
  u1: "wave", u2: "hash", u3: "family", u4: "question", u5: "clock", u6: "noodles",
  u7: "map", u8: "bag", u9: "run", u10: "drill", u11: "spark", u12: "puzzle",
  u13: "plane", gram: "puzzle", tw0: "lantern", tw1: "lantern",
  "h-misc": "gift", "h-gram": "drill",
  "h-people": "family", "h-body": "heart", "h-time": "clock", "h-food": "noodles",
  "h-places": "map", "h-things": "bag", "h-verbs": "run", "h-adj": "weather",
  "h-glue": "puzzle",
};


/* ---------- build units ---------- */
function chunkBalanced(arr, max) {
  const k = Math.max(1, Math.ceil(arr.length / max));
  const size = Math.ceil(arr.length / k), out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}
const UNITS = (() => {
  const byCat = {};
  D.vocab.forEach(v => (byCat[v.cat] = byCat[v.cat] || []).push(v));
  const phr = sc => D.phrases.filter(p => p.scenario === sc);
  const dlg = title => D.dialogues.find(d => d.title.toLowerCase().includes(title));
  const spec = [
    { id: "u1",  title: "打招呼 Greetings",   emoji: "👋", host: "usagi",     cats: ["greetings"], scen: ["greetings"] },
    { id: "u2",  title: "数字 Numbers",       emoji: "🔢", host: "hachiware", cats: ["numbers"],   scen: ["numbers"] },
    { id: "u3",  title: "你和我 People",      emoji: "👪", host: "usagi",     cats: ["people"],    scen: ["smalltalk"], dlg: dlg("introduc") || dlg("meeting") },
    { id: "u4",  title: "问问题 Questions",   emoji: "❓", host: "usagi",     cats: ["question"] },
    { id: "u5",  title: "时间 Time",          emoji: "🕐", host: "kani",      cats: ["time"] },
    { id: "u6",  title: "吃和喝 Food & Drink", emoji: "🍜", host: "kurimanju", cats: ["food"],     scen: ["restaurant"], dlg: dlg("ordering") },
    { id: "u7",  title: "地方 Places",        emoji: "🗺️", host: "shisa",     cats: ["places"],    scen: ["directions"] },
    { id: "u8",  title: "东西 Things",        emoji: "🎒", host: "usagi",     cats: ["objects"],   scen: ["shopping"] },
    { id: "u9",  title: "动词 Doing Words I",  emoji: "🏃", host: "rakko",    catsSlice: ["verbs", 0, 15] },
    { id: "u10", title: "动词 Doing Words II", emoji: "💪", host: "rakko",    catsSlice: ["verbs", 15, 99] },
    { id: "u11", title: "形容 Describing",    emoji: "✨", host: "usagi",     cats: ["adjectives"] },
    { id: "u12", title: "语法胶水 Glue Words", emoji: "🧩", host: "yoroi",     cats: ["grammar"] },
    { id: "u13", title: "旅行 Getting Around", emoji: "✈️", host: "hachiware", cats: ["travel"],   scen: ["airport", "hotel", "emergency", "money", "transport"] },
  ];
  const units = spec.map(u => {
    let words = [];
    if (u.cats) u.cats.forEach(c => words.push(...(byCat[c] || [])));
    if (u.catsSlice) words = (byCat[u.catsSlice[0]] || []).slice(u.catsSlice[1], u.catsSlice[2]);
    const phrases = (u.scen || []).flatMap(phr);
    const nodes = [];
    chunkBalanced(words, 5).forEach((chunk, i) => nodes.push({
      id: `${u.id}-w${i}`, kind: "words", words: chunk, unitWords: words, host: u.host,
      title: u.title, label: chunk[0].hanzi,
    }));
    (u.scen || []).forEach((sc, i) => {
      const ps = phr(sc);
      if (ps.length) nodes.push({ id: `${u.id}-p${i}`, kind: "phrases", phrases: ps, host: u.host, title: u.title, label: "💬" });
    });
    if (u.dlg) nodes.push({ id: `${u.id}-story`, kind: "story", dialogue: u.dlg, host: u.host, title: u.dlg.title, label: "📖" });
    nodes.push({ id: `${u.id}-exam`, kind: "exam", unit: { words, phrases }, host: u.host, title: u.title + " · exam", label: "试" });
    return { ...u, words, phrases, nodes };
  });
  // Grammar Gym unit from T.grammar (14 points -> nodes of ~3)
  const gpts = T.grammar || [];
  if (gpts.length) {
    const gu = { id: "gram", title: "语法 Grammar Gym", emoji: "🧩", host: "usagi" };
    const gnodes = chunkBalanced(gpts, 3).map((pts, i) => ({
      id: `gram-g${i}`, kind: "grammar", points: pts, host: gu.host,
      title: pts.map(x => x.title.split(" ")[0]).join(" · "), label: "语",
    }));
    gnodes.push({ id: "gram-exam", kind: "exam", unit: { grammar: gpts, words: [], phrases: [] }, host: gu.host, title: gu.title + " · exam", label: "试" });
    units.push({ ...gu, words: [], phrases: [], nodes: gnodes, grammar: gpts });
  }

  // Taiwan-real units from T.scenarios, 4 per unit
  const tScen = T.scenarios || [];
  chunkBalanced(tScen, 4).forEach((group, gi) => {
    const u = { id: "tw" + gi, title: gi === 0 ? "台湾 Taiwan Real Talk I" : "台湾 Taiwan Real Talk II", emoji: "🇹🇼", host: gi === 0 ? "usagi" : "shisa" };
    const nodes = group.map((sc, i) => ({
      id: `${u.id}-s${i}`, kind: "phrases", phrases: sc.phrases, host: u.host,
      title: sc.title, label: sc.emoji || "💬",
    }));
    const allP = group.flatMap(sc => sc.phrases);
    (T.dialogues || []).slice(gi * 3, gi * 3 + 3).forEach((d, i) =>
      nodes.push({ id: `${u.id}-d${i}`, kind: "story", dialogue: d, host: u.host, title: d.title, label: "📖" }));
    nodes.push({ id: `${u.id}-exam`, kind: "exam", unit: { words: [], phrases: allP.slice(0, 14) }, host: u.host, title: u.title + " · exam", label: "试" });
    units.push({ ...u, words: [], phrases: allP, nodes });
  });
  // HSK 2 expansion units (hsk2.js words + hsk2x.js phrases/dialogues/grammar)
  const H2 = window.YAHA_HSK2 || [];
  const X = window.YAHA_HSK2X || { phrases: {}, dialogues: {}, grammar: [] };
  if (H2.length) {
    H2.forEach((v, i) => v.id = "h" + i);
    const by2 = {};
    H2.forEach(v => (by2[v.cat] = by2[v.cat] || []).push(v));
    const H2_SPEC = [
      ["h-people", "人 More People", "👥", "chiikawa", ["people"]],
      ["h-body", "身体 Body & Health", "🫶", "momonga", ["body"]],
      ["h-time", "时间 More Time", "⏰", "kani", ["time"]],
      ["h-food", "吃喝 More Food", "🥟", "kurimanju", ["food"]],
      ["h-places", "地方 More Places", "🏫", "shisa", ["places", "travel"]],
      ["h-things", "东西 More Things", "📦", "chimera", ["objects", "colors"]],
      ["h-verbs", "动词 More Verbs", "🏃", "rakko", ["verbs", "activities"]],
      ["h-adj", "形容 More Describing", "🌦️", "usagi", ["adjectives", "weather"]],
      ["h-glue", "语法 More Glue", "🧩", "yoroi", ["grammar", "question", "numbers", "measure"]],
    ];
    const used2 = new Set();
    H2_SPEC.forEach(([id, title, emoji, host, cats]) => {
      const words = cats.flatMap(c => by2[c] || []);
      words.forEach(w => used2.add(w.id));
      if (!words.length) return;
      const nodes = [];
      chunkBalanced(words, 5).forEach((chunk, i) => nodes.push({
        id: `${id}-w${i}`, kind: "words", words: chunk, unitWords: words, host,
        title, label: chunk[0].hanzi,
      }));
      // HSK1-parity: phrase + story nodes per unit (hsk2x.js), folded into the exam
      const phrases = (X.phrases || {})[id] || [];
      if (phrases.length) nodes.push({ id: `${id}-p0`, kind: "phrases", phrases, host, title, label: "💬" });
      const d = (X.dialogues || {})[id];
      if (d) nodes.push({ id: `${id}-story`, kind: "story", dialogue: d, host, title: d.title, label: "📖" });
      nodes.push({ id: `${id}-exam`, kind: "exam", unit: { words, phrases }, host, title: title + " · exam", label: "试" });
      units.push({ id, title: "HSK2 · " + title, emoji, host, words, phrases, nodes, lvl: 2 });
    });
    const leftovers = H2.filter(w => !used2.has(w.id));
    if (leftovers.length) {
      const nodes = chunkBalanced(leftovers, 5).map((chunk, i) => ({
        id: `h-misc-w${i}`, kind: "words", words: chunk, unitWords: leftovers, host: "momonga", title: "杂货 Odds & Ends", label: chunk[0].hanzi,
      }));
      nodes.push({ id: "h-misc-exam", kind: "exam", unit: { words: leftovers, phrases: [] }, host: "momonga", title: "杂货 · exam", label: "试" });
      units.push({ id: "h-misc", title: "HSK2 · 杂货 Odds & Ends", emoji: "🎁", host: "momonga", words: leftovers, phrases: [], nodes, lvl: 2 });
    }
    // HSK2 Grammar Gym II — 比/得/过/正在/要…了/因为/虽然/离 (hsk2x.js)
    const g2 = X.grammar || [];
    if (g2.length) {
      const gu = { id: "h-gram", title: "HSK2 · 语法 Grammar Gym II", emoji: "🏋️", host: "yoroi" };
      const gnodes = chunkBalanced(g2, 2).map((pts, i) => ({
        id: `h-gram-g${i}`, kind: "grammar", points: pts, host: gu.host,
        title: pts.map(x => x.title.split(" ")[0]).join(" · "), label: "语",
      }));
      gnodes.push({ id: "h-gram-exam", kind: "exam", unit: { grammar: g2, words: [], phrases: [] }, host: gu.host, title: gu.title + " · exam", label: "试" });
      units.push({ ...gu, words: [], phrases: [], nodes: gnodes, grammar: g2, lvl: 2 });
    }
  }

  return units;
})();
const mainlandUnits = MAINLAND.map(unit => {
  const { id, title, host, words, grammar, dialogue, check } = unit;
  const base = { title, host };
  return {
    ...unit,
    nodes: [
      { ...base, id: id + "-words", kind: "words", label: "词", words, examples: dialogue.turns },
      { ...base, id: id + "-grammar", kind: "grammar", label: "语", points: [grammar] },
      { ...base, id: id + "-story", kind: "story", label: "读", dialogue },
      { ...base, id: id + "-check", kind: "exam", label: "试", unit: { words, phrases: [], check, grammarPoint: grammar } },
      { ...base, id: id + "-speaking", kind: "speaking", label: "说", dialogue },
    ],
  };
});
const hsk20Units = (window.YAHA_HSK20_UNITS || []).map(unit => {
  const words = unit.words || [];
  const base = { title: unit.title, host: unit.host || "usagi", topic: unit.topic, level: unit.level };
  return { ...unit, words, nodes: [
    { ...base, id: unit.id + "-words", kind: "words", label: "词", words, unitWords: words },
    { ...base, id: unit.id + "-check", kind: "exam", label: "试", unit: { words, phrases: [] }, title: unit.title + " · exam" },
  ] };
}).sort((a, b) => Number(b.level || 0) - Number(a.level || 0));
function activeUnits() { return isExamCourse() ? hsk20Units : isMainlandCourse() ? mainlandUnits : UNITS.filter(u => u.lvl !== 2 || S.hsk2Open); }
function allNodes() { return activeUnits().flatMap(u => u.nodes.map(n => ({ ...n, unitRef: u }))); }
// live getter keeps external references (tests, console) working
Object.defineProperty(window, "ALL_NODES", { get: allNodes });

/* ---------- progress helpers ---------- */
function nodeStars(id) { return (S.stars || {})[id] || 0; }
function nodeUnlocked(nodes, idx) {
  if (S.fullAccess) return true;
  if (idx === 0) return true;
  return nodeStars(nodes[idx - 1].id) > 0;
}
function currentNodeIdx(nodes) {
  const i = nodes.findIndex(n => !nodeStars(n.id));
  return i === -1 ? nodes.length - 1 : i;
}
function learnedWordCount() {
  if (isExamCourse() || isMainlandCourse()) return activeCourseVocab().filter(w => S.srs[w.id]).length;
  const ids = new Set();
  activeUnits().forEach(u => u.nodes.forEach(n => {
    if (n.kind === "words" && nodeStars(n.id)) n.words.forEach(w => ids.add(w.id));
  }));
  return ids.size;
}
function courseWordTotal() {
  return isExamCourse() || isMainlandCourse() ? activeCourseVocab().length : D.vocab.length + (S.hsk2Open ? (window.YAHA_HSK2 || []).length : 0);
}

/* ---------- trip countdown ---------- */
function tripDays() {
  const d = S.tripDate || DEFAULT_TRIP;
  return Math.max(0, Math.ceil((new Date(d + "T00:00:00") - new Date()) / 86400e3));
}

/* ---------- the path screen ---------- */
let decorObserver = null;
let focusedPathExpanded = false;
const viFocusLabels={travel:"du lịch",directions:"hỏi đường",shopping:"mua sắm",food:"ăn uống",school:"học tập",family:"gia đình",health:"sức khỏe",routine:"sinh hoạt",hobbies:"sở thích",work:"công việc",technology:"công nghệ",social:"giao tiếp",tones:"thanh điệu",listening:"nghe",reading:"đọc",writing:"viết",speaking:"nói",grammar:"ngữ pháp",vocabulary:"từ vựng"};
function focusedRecommendationTarget(rec) {
  if (rec?.kind === "review") return () => { if (dueCards().length) startReview(renderPath); else go("cards"); };
  if (rec?.kind === "placement" && PRIVATE_MODE) return () => { location.href="/?study=1"; };
  const node = rec?.node_id && allNodes().find(item => item.id === rec.node_id);
  return () => startNode(node || allNodes()[currentNodeIdx(allNodes())], renderPath);
}
function renderFocusedPath() {
  view.innerHTML = "";
  const nodes = allNodes();
  const current = nodes[currentNodeIdx(nodes)] || nodes[0];
  const due = dueCards().length;
  const learned = learnedWordCount();
  const data = window.QQLearning?.summary || {};
  const serverRec = data.recommendation;
  const rec = PRIVATE_MODE && serverRec && (data.learner?.exam_version === "2.0") ? serverRec : (due || weakWords().length ? {kind:"review", reason:due?"Ôn các từ đến hạn trước khi học từ mới.":"Luyện lại những từ bạn hay nhầm."} : null);
  const next = rec?.reason || "Luyện một nhóm từ trong đề thi HSK 3 (2.0).";
  const title = rec?.kind === "review" ? "Ôn tập hôm nay" : rec?.kind === "placement" ? "Kiểm tra trình độ" : rec?.node_title || current?.unitRef?.title || "Bài tiếp theo của bạn";
  const mascot = mascotSVG("usagi", 82);
  const card = el(`<div class="vi-focus-page" lang="vi"><section class="vi-focus-hero card wob">
    <div class="vi-focus-mascot">${mascot}</div>
    <div class="muted small">HSK 3 (2.0) · Qia Qia</div>
    <h2>${esc(title)}</h2><p>${esc(next)}</p>
    <button class="btn big pink" id="viNextAction">${rec?.kind === "review" ? "Ôn ngay" : rec?.kind === "placement" ? "Kiểm tra cùng Usagi" : "Bắt đầu bài học"}</button>
  </section>
  <section class="card vi-focus-progress" lang="vi">
    <div><b>Tiến độ</b><span>${learned}/${courseWordTotal()} mục từ</span></div>
    <div><b>Hôm nay</b><span>${due} thẻ đến hạn</span></div>
    <div><b>Mục tiêu</b><span>HSK ${esc(data.learner?.target_level || 3)} (2.0)</span></div>
  </section>
  <button class="btn small ghost vi-full-path" id="viFullPath">Mở toàn bộ lộ trình</button>
  ${PRIVATE_MODE?'<a class="vi-usagi-link" href="/?study=1">Hỏi Usagi</a>':''}</div>`);
  view.append(card);
  card.querySelector("#viNextAction").onclick = focusedRecommendationTarget(rec);
  card.querySelector("#viFullPath").onclick = () => { focusedPathExpanded = true; renderPath(false); };
}
function renderPath(autoScroll = true) {
  if (window.QQ_VIETNAMESE && isExamCourse() && !focusedPathExpanded) return renderFocusedPath();
  view.innerHTML = "";
  if (window.QQ_VIETNAMESE && isExamCourse() && focusedPathExpanded) {
    const compact = el(`<button class="btn small ghost vi-collapse-path" lang="vi">Thu gọn lộ trình</button>`);
    compact.onclick = () => { focusedPathExpanded = false; renderPath(false); };
    view.append(compact);
  }
  const NODES = allNodes();
  const curIdx = currentNodeIdx(NODES);
  const cur = NODES[curIdx];
  // usagi (chiikawa world) / hachiware→Doraemon (doraemon world) headlines the path most of the time
  const namesakeId = S.theme === "doraemon" ? "hachiware" : "usagi";
  const hero = (Math.random() < 0.62 ? activeCast().find(c => c.id === namesakeId) : shuffle(unlockedCast())[0]) || activeCast()[0];
  const line = hero.lines[Math.floor(Math.random() * hero.lines.length)];
  const learned = learnedWordCount();
  const due = dueCards().length;

  // Doraemon world: Take-copter (タケコプター) spins on the hero mascot's head
  // when the on-path "Doraemon" character (hachiware in the chiikawa cast) is
  // headlining, and the "start lesson" button becomes an Anywhere Door (どこでも
  // ドア) instead of the paw print — both purely decorative, doraemon-gated.
  const isDoraemon = S.theme === "doraemon";
  const copter = isDoraemon && hero.id === "hachiware" ? " copter" : "";
  const startIcon = icon(isDoraemon ? "door" : "paw", 19);
  view.append(el(`<div class="path-hero wob">
      <span class="washi-tape" style="--rot:-6deg;top:-8px;left:14px"></span>
      <span class="washi-tape" style="--rot:5deg;top:-8px;right:14px"></span>
      <div class="hero-mascot bob${copter}">${art(hero.id, "happy", 74)}</div>
      <div class="hero-bubble wob">${esc(line)}</div>
      <div class="hero-chips">
        <span class="chip">${icon("medal", 15)} LV${levelInfo(S.xp).lv}</span>
        <span class="chip ${todayXP() >= DAY_GOAL ? "chip-done" : ""}">${icon("spark", 15)} ${Math.min(todayXP(), DAY_GOAL)}/${DAY_GOAL} ${PRIVATE_MODE?"hôm nay":"today"}</span>
        ${isExamCourse() ? `<span class="chip">${icon("book", 15)} HSK 3 (2.0) exam</span>` : isMainlandCourse() ? `<span class="chip">${icon("book", 15)} HSK 2 (3.0)</span><button class="chip" id="heroPinyin">Pinyin</button>` : `<span class="chip">${icon("plane", 15)} ${tripDays()}d to Taiwan</span>`}
        <span class="chip">${icon("book", 15)} ${learned}/${courseWordTotal()} ${PRIVATE_MODE?"mục từ":"words"}</span>
        ${due ? `<button class="chip chip-due" id="heroDue">${icon("cards", 16)} ${due} due</button>` : ""}
      </div>
      <button class="btn big pink" id="heroGo">${startIcon} ${PRIVATE_MODE ? (curIdx===0?"Bắt đầu":"Tiếp tục") : (nodeStars(cur.id) ? "keep going" : curIdx === 0 ? "start your journey!" : "continue")} · ${esc(isExamCourse()?cur.unitRef.title:cur.unitRef.title.split(" ").slice(1).join(" ") || cur.unitRef.title)}${isExamCourse() || isMainlandCourse() ? " · " + nodeKindLabel(cur.kind) : ""}</button>
    </div>`));
  document.getElementById("heroGo").onclick = () => startNode(cur, renderPath);
  if (window.QQ_PRIVATE_MODE && window.QQLearning) renderLearningRecommendation();
  const hp = document.getElementById("heroPinyin");
  if (hp) hp.onclick = renderMainlandPinyin;
  const hd = document.getElementById("heroDue");
  if (hd) hd.onclick = () => startReview(renderPath);

  const map = el(`<div class="path-map"></div>`);
  // Doraemon world: ambient sprites reskin from Chiikawa meadow flavor (sakura/
  // bubble tea/dumplings) to Doraemon-world icons — distinct from DORAEMON_CONFETTI
  // (app.js) so level-up confetti doesn't feel repeated here.
  const isDoraemonAmb = S.theme === "doraemon";
  map.append(el(isDoraemonAmb ? `<div class="path-ambient">
      <span class="amb a1">💠</span><span class="amb a2">🌟</span><span class="amb a3">🍡</span>
      <span class="amb a4">🧭</span><span class="amb a5">💠</span><span class="amb a6">🚁</span>
      <span class="amb a7">🎐</span><span class="amb a8">🌟</span><span class="amb a9">⏳</span></div>` : `<div class="path-ambient">
      <span class="amb a1">🌸</span><span class="amb a2">✨</span><span class="amb a3">🍃</span>
      <span class="amb a4">⭐</span><span class="amb a5">🌸</span><span class="amb a6">🧋</span>
      <span class="amb a7">🌼</span><span class="amb a8">✨</span><span class="amb a9">🍡</span></div>`));
  let gIdx = 0;
  const OFFS = [0, -1, 0, 1]; // winding pattern
  const BIOMES = ["meadow", "forest", "town", "market"];
  // trailside decor: REAL art only (official character/food PNGs) + emoji nature bits
  const SIDE_CAST = ["chiikawa", "hachiware", "usagi", "momonga", "kani", "shisa", "rakko", "kurimanju", "yoroi", "chimera"];
  const SIDE_FOOD = ["ramen", "hamburg", "parfait", "pancake", "mangoice", "jipai", "beer"];
  // biome ambient bits, theme-aware: chiikawa nature/festival flavor vs a
  // doraemon-world gadget/future-city variant of the same 4 zones
  const BIOME_BITS_CHIIKAWA = {
    meadow: ["🌸", "🐝", "🍀", "🦋", "🌼", "🐞", "🌿", "🍄"],
    forest: ["🌲", "🍂", "🦔", "🍁", "🌰", "🦉", "🪵", "🍃"],
    town:   ["🏮", "🎋", "🧧", "🏯", "🎐", "🪁", "🥮", "🏵️"],
    market: ["🍡", "🧋", "🥟", "🏮", "🛍️", "🎏", "🍥", "🧨"],
  };
  const BIOME_BITS_DORAEMON = {
    meadow: ["🌸", "🔧", "🛸", "🌼", "✨", "🔩", "🎈", "☁️"],
    forest: ["🌲", "⚙️", "🚁", "🍃", "💫", "🔋", "🌰", "📡"],
    town:   ["🏙️", "🚪", "✨", "🔔", "💠", "🛗", "🎡", "🌟"],
    market: ["🍜", "🎏", "🛎️", "💰", "🔧", "🏪", "✨", "🎐"],
  };
  // HSK2 world gets its own biome cycle — evening-festival flavor in Chiikawa
  // world, 22nd-century flavor in Doraemon world — so level 2 FEELS like new land
  const BIOMES2 = ["lantern", "river", "temple", "star"];
  const BIOME_BITS2_CHIIKAWA = {
    lantern: ["🏮", "🌙", "✨", "🎋", "🥠", "🍢", "🎐", "⭐"],
    river:   ["⛵", "🌊", "🐟", "🦀", "🌉", "🪷", "🐚", "🎣"],
    temple:  ["⛩️", "🪭", "🏮", "🧧", "🍵", "🌸", "🪷", "🔔"],
    star:    ["🌙", "⭐", "🦉", "🌌", "💫", "🌠", "🏕️", "✨"],
  };
  const BIOME_BITS2_DORAEMON = {
    lantern: ["🌃", "💡", "🤖", "🔔", "✨", "🛸", "🎆", "💠"],
    river:   ["🛥️", "🌊", "🐋", "🧭", "🌉", "⚓", "💫", "🔭"],
    temple:  ["🏯", "🚪", "🔧", "🧲", "⏰", "🌸", "💠", "🔔"],
    star:    ["🌙", "🚀", "🛰️", "🌌", "💫", "🌠", "👾", "✨"],
  };
  const BIOME_BITS_L2 = S.theme === "doraemon" ? BIOME_BITS2_DORAEMON : BIOME_BITS2_CHIIKAWA;
  const BIOME_BITS = S.theme === "doraemon" ? BIOME_BITS_DORAEMON : BIOME_BITS_CHIIKAWA;
  // curated per-unit decor: fixed %-based spots inside the meadow (never clipped,
  // never on the footpath), one character + one snack + nature bits per unit
  const DECO_SPOTS = [
    [{ x: 6, y: 36 }, { x: 94, y: 30 }, { x: 7, y: 74 }, { x: 93, y: 64 }],
    [{ x: 94, y: 40 }, { x: 6, y: 30 }, { x: 93, y: 78 }, { x: 7, y: 62 }],
    [{ x: 6, y: 44 }, { x: 94, y: 34 }, { x: 7, y: 68 }, { x: 93, y: 82 }],
  ];
  // tiny deterministic PRNG (mulberry32) so the trailside cast/snack pick is
  // stable across re-renders of the same unit — no Math.random()
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const seededPick = (arr, seed) => arr[Math.floor(mulberry32(seed)() * arr.length)];
  const groupDecor = (uidx, biome, lvl2) => {
    const spots = DECO_SPOTS[uidx % DECO_SPOTS.length];
    const bits = (lvl2 ? BIOME_BITS_L2 : BIOME_BITS)[biome];
    const who = seededPick(SIDE_CAST, uidx * 1000 + 1);
    const food = seededPick(SIDE_FOOD, uidx * 1000 + 2);
    // character-portrait + food-PNG spots get a sticker-card backing + a small
    // deterministic tilt; bare biome-emoji-bit spots stay glyph-only
    const mk = (s, inner, spotIdx) => {
      const sticker = spotIdx !== undefined;
      const tilt = sticker ? `${((uidx * 4 + spotIdx) * 53) % 12 - 6}deg` : "";
      return `<span class="gdeco${sticker ? " sticker" : ""}" style="--gx:${s.x}%;--gy:${s.y}%${sticker ? `;--tilt:${tilt}` : ""}"><span class="gfloat">${inner}</span></span>`;
    };
    return mk(spots[0], art(who, "idle", 44), 0)
      + mk(spots[1], `<span class="gbit">${bits[uidx % bits.length]}</span>`)
      + mk(spots[2], `<img src="chars/food/${food}.png" width="36" height="36" style="object-fit:contain" alt="">`, 2)
      + mk(spots[3], `<span class="gbit">${bits[(uidx + 2) % bits.length]}</span>`);
  };
  let l2idx = 0, l2GateDrawn = false;
  activeUnits().forEach((u, uidx) => {
    const isL2 = u.lvl === 2;
    const biome = isL2 ? BIOMES2[l2idx++ % BIOMES2.length] : BIOMES[uidx % BIOMES.length];
    // the LEVEL 2 world gate — a one-time divider where the HSK2 lands begin,
    // theme-aware: torii festival gate (chiikawa) vs Time Machine port (doraemon)
    if (isL2 && !l2GateDrawn) {
      l2GateDrawn = true;
      map.append(el(isDoraemon ? `<div class="l2-gate doraemon wob">
          <div class="l2-gate-glyphs"><span>🚀</span><span class="big">🌀</span><span>🛸</span></div>
          <div class="l2-gate-cast">${art("hachiware", "cheer", 56)}${art("chiikawa", "happy", 44)}</div>
          <div class="l2-gate-title">LEVEL 2 · 未来世界</div>
          <div class="muted small">the Time Machine drops you in HSK2 land — new words, new powers!</div>
        </div>` : `<div class="l2-gate wob">
          <div class="l2-gate-glyphs"><span>🏮</span><span class="big">⛩️</span><span>🏮</span></div>
          <div class="l2-gate-cast">${art("usagi", "cheer", 56)}${art("chiikawa", "happy", 44)}</div>
          <div class="l2-gate-title">LEVEL 2 · 新世界</div>
          <div class="muted small">through the gate: the HSK2 festival lands — new words, new powers!</div>
        </div>`));
    }
    const uStars = u.nodes.reduce((a, n) => a + nodeStars(n.id), 0);
    const uDone = u.nodes.filter(n => nodeStars(n.id)).length;
    const uComplete = uDone === u.nodes.length;
    const examNode = u.nodes[u.nodes.length - 1];
    const canTestOut = uDone < u.nodes.length && examNode && examNode.kind === "exam";
    const group = el(`<div class="unit-group biome-${biome}"></div>`);
    group.insertAdjacentHTML("beforeend", groupDecor(uidx, biome, isL2));
    group.append(el(`<div class="unit-banner card${uComplete ? " complete" : ""}">
        <span class="washi-tape" style="--rot:-4deg;top:-8px;left:16px"></span>
        ${uComplete ? `<span class="unit-trophy" title="unit complete!">${icon("trophy", 22)}</span>` : ""}
        <div class="unit-overlay">
          <span class="unit-host">${art(u.host, uComplete ? "cheer" : "idle", 46)}</span>
          <span class="unit-name">${icon(u.icon || UNIT_ICON[u.id] || "star", 17)} <b>${esc(u.title)}</b><br>
          <span class="muted">${uDone}/${u.nodes.length} · ${"★".repeat(Math.min(3, Math.round(uStars / Math.max(1, u.nodes.length))))||"☆"}</span></span>
          ${canTestOut ? `<button class="btn small yellow testout-btn">${icon("pencil", 16)} test out</button>` : ""}
        </div>
      </div>`));
    if (canTestOut) group.querySelector(".testout-btn").onclick = () => testOutSheet(u);
    u.nodes.forEach(n => {
      const idx = gIdx++;
      const stars = nodeStars(n.id);
      const unlocked = nodeUnlocked(NODES, idx);
      const isCur = idx === curIdx;
      const off = OFFS[idx % 4];
      const row = el(`<div class="path-row" style="--off:${off}">
          <button class="path-node ${n.kind === "speaking" ? "phrases" : n.kind} ${stars ? "done" : ""} ${!unlocked ? "locked" : ""} ${isCur ? "cur" : ""}" data-i="${idx}" aria-label="${esc(n.title)} · ${nodeKindLabel(n.kind)}${!unlocked ? " · locked" : ""}">
            <span class="node-face${[...(n.label || "")].length > 1 && n.kind !== "exam" ? " small" : ""}">${n.kind === "exam" ? "试" : esc(n.label)}</span>
            ${!unlocked ? `<span class="node-lock">${icon("lock", 17)}</span>` : ""}
            ${stars ? `<span class="stamp-ring" style="--rot:${(idx * 37) % 24 - 12}deg"></span>` : ""}
            ${stars ? `<span class="node-stars">${"★".repeat(stars)}</span>` : ""}
          </button>
          ${isCur ? `<span class="node-buddy bob">${art(n.host, "idle", 52)}</span><span class="node-start">开始!</span>` : ""}
        </div>`);
      const btn = row.querySelector(".path-node");
      btn.onclick = () => {
        if (!unlocked) { SFX.wrong(); toast("finish the node before this one first!"); return; }
        SFX.tap();
        nodeSheet(NODES[idx]);
      };
      group.append(row);
    });
    map.append(group);
  });
  if (!isExamCourse() && !isMainlandCourse() && (window.YAHA_HSK2 || []).length && !S.hsk2Open) {
    const gate = el(`<div class="unit-banner wob" style="background:var(--yellow)">
        <span class="unit-host">${art("rakko", "think", 46)}</span>
        <span class="unit-name">🔓 <b>HSK 2 · the next level</b><br>
        <span class="muted">${(window.YAHA_HSK2 || []).length} more words, whole new units — open it when you're ready!</span></span>
        <button class="btn small pink" id="hsk2Go">open</button></div>`);
    gate.querySelector("#hsk2Go").onclick = () => { S.hsk2Open = true; save(); confetti(); SFX.fanfare(); toast("HSK 2 unlocked!! 加油!! 🎉"); renderPath(false); };
    map.append(gate);
  } else if (!isExamCourse() && !isMainlandCourse() && S.hsk2Open) {
    const off = el(`<button class="btn small ghost" style="margin:6px auto;display:block;position:relative;z-index:1">fold HSK 2 away for now</button>`);
    off.onclick = () => { S.hsk2Open = false; save(); renderPath(false); };
    map.append(off);
  }
  map.append(el(`<div class="path-end">
      <div class="polaroid">
        <div class="bob">${art("chiikawa", "cheer", 54)}${isDoraemon ? art("hachiware", "cheer", 76) + art("usagi", "cheer", 54) : art("usagi", "cheer", 76) + art("hachiware", "cheer", 54)}</div>
      </div>
      <div class="polaroid-caption muted">${isExamCourse() ? "备考加油！Keep preparing!" : isMainlandCourse() ? "继续练习！Keep practicing!" : "台湾见! see you in Taiwan! 🇹🇼"}</div></div>`));
  view.append(map);

  // scroll the current node into view (below the hero card)
  requestAnimationFrame(() => {
    // decor must never touch a node, banner, or the start badge — measure and cull
    const solids = [...map.querySelectorAll(".path-node,.unit-banner,.node-start,.node-buddy")].map(e => e.getBoundingClientRect());
    map.querySelectorAll(".gdeco").forEach(g => {
      const r = g.getBoundingClientRect(), pad = 8;
      if (solids.some(s => r.left < s.right + pad && r.right > s.left - pad && r.top < s.bottom + pad && r.bottom > s.top - pad))
        g.style.display = "none";
    });
    // ambient decor (gdeco stickers + drifting sparkles) only animates while on
    // screen — a 75-node path renders dozens of these at once, and animating all
    // of them regardless of scroll position was the "fidgeting"/lag complaint
    if (decorObserver) decorObserver.disconnect();
    decorObserver = new IntersectionObserver(entries => {
      entries.forEach(e => e.target.classList.toggle("anim-paused", !e.isIntersecting));
    }, { rootMargin: "80px" });
    map.querySelectorAll(".gdeco:not([style*='display: none']), .amb").forEach(el => decorObserver.observe(el));
    if (!autoScroll) return;
    const c = map.querySelector(".path-node.cur");
    if (c && curIdx > 2) c.scrollIntoView({ block: "center" });
  });
}

function renderLearningRecommendation() {
  const data = window.QQLearning && window.QQLearning.summary;
  if (data && data.error === "access_ended") {
    const ended = el(`<section class="card wob learning-recommendation" lang="vi">
      <h3>Phiên Usagi đã hết hạn</h3>
      <p>Hãy mở lại Qia Qia từ hồ sơ Usagi của bạn.</p><a class="btn small blue" href="/?study=1">Mở Usagi</a>
    </section>`);
    view.replaceChildren(ended);
    document.querySelectorAll("#topbar button, #tabs button, #sideNav button").forEach(button => { if (button.id !== "refreshBtn") button.disabled = true; });
    return;
  }
  const rec = data && data.recommendation;
  if (!rec || document.querySelector(".learning-recommendation")) return;
  const focusLabels={travel:"du lịch",directions:"hỏi đường",shopping:"mua sắm",food:"ăn uống",school:"học tập",family:"gia đình",health:"sức khỏe",routine:"sinh hoạt",hobbies:"sở thích",work:"công việc",technology:"công nghệ",social:"giao tiếp",tones:"thanh điệu",listening:"nghe",reading:"đọc",writing:"viết",speaking:"nói",grammar:"ngữ pháp",vocabulary:"từ vựng"};
  const focusText=(data.learner?.focus||[]).map(item=>focusLabels[item]||item).join(", ")||"tùy bài";
  const card = el(`<section class="card wob learning-recommendation" lang="vi">
    <div class="muted small">Gợi ý của Usagi</div>
    <div class="muted small">Cấp độ: ${esc(data.learner?.level ? "HSK " + data.learner.level : data.learner?.suggested_level ? "gợi ý HSK " + data.learner.suggested_level : "chưa xác định")} · Mục tiêu: ${esc(data.learner?.target_level?"HSK "+data.learner.target_level+" ("+data.learner.exam_version+")":"chưa chọn")} · Trọng tâm: ${esc(focusText)}</div>
    <h3>${rec.kind === "review" ? "Ôn lại phần đang yếu" : rec.kind === "placement" ? "Xác định cấp độ trước" : "Bài tiếp theo phù hợp"}</h3>
    <p>${esc(rec.node_title ? rec.node_title + " · " + rec.reason : rec.reason || "Mình sẽ chọn bài dựa trên phần bạn đã luyện.")}</p>
    <button class="btn small blue" id="learningRecommendationGo">Bắt đầu</button> <a class="btn small ghost" href="/?study=1">Học với Usagi</a>
  </section>`);
  view.insertBefore(card, view.querySelector(".path-map") || view.firstChild);
  card.querySelector("#learningRecommendationGo").onclick = () => {
    if (rec.kind === "review") { if (dueCards().length) startReview(renderPath); else if (rec.node_id) go("cards"); else location.href="/?study=1"; }
    else if (rec.node_id) {
      const node = allNodes().find(item => item.id === rec.node_id);
      if (node) startNode(node, renderPath);
      else go("home");
    } else location.href="/?study=1";
  };
}

function renderFocusedReview() {
  view.innerHTML = "";
  const due = dueCards();
  const weak = weakWords();
  const box = el(`<section class="card vi-focus-review" lang="vi">
    <h2>Ôn tập</h2>
    <p class="muted">Ôn đúng lúc giúp nhớ lâu hơn.</p>
    <div class="vi-review-stat"><b>${due.length}</b><span>thẻ đến hạn hôm nay</span></div>
    ${due.length ? `<button class="btn big pink" id="viReviewNow">Ôn ngay</button>` : `<p class="card soft">Hôm nay bạn đã ôn hết. Có thể học bài tiếp theo.</p>`}
    ${weak.length ? `<div class="vi-weak"><b>Từ hay nhầm</b><span>${weak.slice(0, 8).map(word => esc(word.hanzi)).join(" · ")}</span><button class="btn small blue" id="viWeakDrill">Luyện từ yếu</button></div>` : ""}
    <button class="btn small ghost" id="viWordbook">Mở sổ từ vựng</button>
  </section>`);
  view.append(box);
  box.querySelector("#viReviewNow")?.addEventListener("click", () => startReview(renderFocusedReview));
  box.querySelector("#viWeakDrill")?.addEventListener("click", () => {
    const tasks = shuffle(weak.slice(0, 8).flatMap(word => [mcTask(word, "meaning", activeCourseVocab()), mcTask(word, "listen", activeCourseVocab())])).slice(0, 12);
    runSession({ title: "Luyện từ yếu", tasks, kind: "review", host: "usagi", backTo: renderFocusedReview });
  });
  box.querySelector("#viWordbook").onclick = renderWordbook;
}

function renderMainlandPinyin() {
  view.innerHTML = "";
  view.append(el(`<div class="backrow"><button class="iconbtn" id="pinyinBack" aria-label="${ql("Back to course", "Về lộ trình")}">←</button>
    <h2 class="page-title">Pinyin · 拼音</h2></div>`));
  document.getElementById("pinyinBack").onclick = () => go("home");
  YAHA_MAINLAND_PINYIN.forEach(([title, tip, samples]) => {
    const card = el(`<div class="card wob"><h3>${title}</h3><p>${tip}</p><div class="cardrow">
      ${samples.map(([hanzi, pinyin]) => `<button class="btn small blue" data-sound="${hanzi}">${icon("play", 16)} ${pinyin} · ${hanzi}</button>`).join("")}
      </div></div>`);
    card.querySelectorAll("button").forEach(button => { button.onclick = () => speak(button.dataset.sound); });
    view.append(card);
  });
  const tones = el(`<button class="btn big pink">${icon("music", 18)} ${ql("Practice the tones", "Luyện thanh điệu")}</button>`);
  tones.onclick = () => { go("quiz"); tonesPractice(); };
  view.append(tones);
}

/* node preview sheet (Super-Chinese style tap-then-start) */
function nodeKindLabel(kind) {
  return (QQ_VI ? { words:"Từ vựng",grammar:"Ngữ pháp",phrases:"Câu mẫu",story:"Hội thoại",exam:"Kiểm tra",speaking:"Nói" } : { words:"Vocabulary",grammar:"Grammar",phrases:"Phrases",story:"Dialogue",exam:"Lesson check",speaking:"Speaking" })[kind];
}
function nodeSheet(node) {
  const stars = nodeStars(node.id);
  const kindLabel = nodeKindLabel(node.kind);
  const preview = node.kind === "words"
    ? node.words.map(w => `<span class="pv-word">${esc(w.hanzi)}</span>`).join("")
    : node.kind === "phrases" ? node.phrases.slice(0, 3).map(p => `<span class="pv-phrase">${esc(p.hanzi)}</span>`).join("") + (node.phrases.length > 3 ? `<span class="muted"> +${node.phrases.length - 3}</span>` : "")
    : node.kind === "story" ? `<span class="muted">${esc(node.dialogue.title)} · ${node.dialogue.turns.length} lines</span>`
    : node.kind === "grammar" ? `<span class="muted">${esc(node.points.map(g => g.title).join(" · "))}</span>`
    : node.kind === "speaking" ? '<span class="muted">Listen and repeat the scene. Try the mic check or speak along.</span>'
    : `<span class="muted">${(node.unit.words.length ? node.unit.words.length + " words" : "")}${node.unit.words.length && node.unit.phrases.length ? " + " : ""}${node.unit.phrases.length ? node.unit.phrases.length + " phrases" : ""} · pass 60%+</span>`;
  const shclip = node.kind === "exam" && typeof animGIF === "function" ? animGIF("study", 110) : "";
  // Doraemon world: the lesson-entry mascot slot frames itself as an Anywhere
  // Door (どこでもドア) — CSS-only door shape behind the mascot, doraemon-gated.
  const doorClass = S.theme === "doraemon" ? " anywhere-door" : "";
  const startLabel = S.theme === "doraemon" ? "🚪 open the door!" : "start! →";
  const ov = el(`<div class="unlock-pop sheet-pop"><div class="sheet wob">
      <div class="sheet-mascot${doorClass}">${shclip || art(node.host, node.kind === "exam" ? "think" : "happy", 84)}</div>
      <div class="task-ask">${kindLabel}</div>
      <h3>${esc(node.title)}</h3>
      ${(typeof activeCastSpeak === "function" && activeCastSpeak()[node.host]) ? `<div class="muted small">${esc(shuffle(activeCastSpeak()[node.host])[0])}</div>` : ""}
      <div class="sheet-preview">${preview}</div>
      <div class="done-stars small">${[1, 2, 3].map(n => `<span class="star ${n <= stars ? "on" : ""}">★</span>`).join("")}</div>
      <button class="btn big pink" id="shGo">${stars ? (stars < 3 ? "replay for ★★★" : icon("spark", 16) + " replay") : node.kind === "exam" ? "⚔️ take the exam!" : startLabel}</button>
      <button class="btn small ghost" id="shX">not now</button>
    </div></div>`);
  ov.addEventListener("click", e => { if (e.target === ov) ov.remove(); });
  ov.querySelectorAll(".pv-word, .pv-phrase").forEach(x => x.onclick = () => {
    const word = node.words?.find(w => w.hanzi === x.textContent);
    if (word) speakWord(word);
    else speak(x.textContent);
  });
  ov.querySelector("#shX").onclick = () => ov.remove();
  ov.querySelector("#shGo").onclick = () => { ov.remove(); startNode(node, renderPath); };
  document.body.appendChild(ov);
}

/* ---------- test out (skip a unit you already know) ---------- */
/* Rachel already knows a lot of HSK1 — this lets her jump straight to a
   unit's exam instead of playing every lesson. If she passes, every other
   node in the unit (words/phrases/story) is marked done at the SAME star
   level she just earned on the exam, and pays out the XP + snack rewards
   she'd have collected doing them for real, so skipping never costs her
   collectibles. Nodes already at or above that star level are left alone. */
function testOutSheet(u) {
  const examNode = u.nodes[u.nodes.length - 1];
  if (!examNode || examNode.kind !== "exam") return;
  const toGo = u.nodes.slice(0, -1).filter(n => nodeStars(n.id) < 3).length;
  const ov = el(`<div class="unlock-pop sheet-pop"><div class="sheet wob">
      <div class="sheet-mascot">${art(examNode.host, "think", 84)}</div>
      <div class="task-ask">test out 📝</div>
      <h3>${esc(u.title)}</h3>
      <div class="muted small">already know this one? take the unit exam right now —
        pass it and every lesson in this unit gets marked done (stars, xp, and snacks
        included) so you don't lose out just because you skipped ahead.</div>
      <div class="muted" style="margin-top:8px">${toGo} part${toGo === 1 ? "" : "s"} would be skipped · pass 60%+ to clear them all</div>
      <button class="btn big pink" id="toGo">${icon("sword", 19)} take the test!</button>
      <button class="btn small ghost" id="toX">not now</button>
    </div></div>`);
  ov.addEventListener("click", e => { if (e.target === ov) ov.remove(); });
  ov.querySelector("#toX").onclick = () => ov.remove();
  ov.querySelector("#toGo").onclick = () => { ov.remove(); testOutUnit(u); };
  document.body.appendChild(ov);
}
function testOutUnit(u) {
  const examNode = u.nodes[u.nodes.length - 1];
  const rest = u.nodes.slice(0, -1);
  startNode(examNode, renderPath, {
    onDone: stars => {
      if (!stars) return; // exam not passed — nothing to skip, nothing lost
      S.stars = S.stars || {};
      let xpGained = 0, snacksGained = 0;
      rest.forEach(n => {
        if (stars > (S.stars[n.id] || 0)) {
          S.stars[n.id] = stars;
          xpGained += 10;
          if (stars === 3) { xpGained += 5; snacksGained++; }
        }
      });
      if (xpGained) addXP(xpGained);
      save();
      if (xpGained || snacksGained) {
        setTimeout(() => {
          toast(`📝 tested out! +${xpGained}✨xp${snacksGained ? ` · 🍡 ${snacksGained} snack${snacksGained > 1 ? "s" : ""} on the way` : ""}`);
        }, 1700);
        for (let i = 0; i < snacksGained; i++) awardSnack();
      }
    },
  });
}

/* ---------- review tab ---------- */
function renderReview() {
  if (window.QQ_VIETNAMESE && isExamCourse()) return renderFocusedReview();
  view.innerHTML = "";
  const due = dueCards();
  const deck = Object.keys(S.srs || {}).map(vocabById).filter(w => w && activeCourseVocab().some(v => v.id === w.id)).length;
  const weak = weakWords();
  view.append(el(`<h2 class="page-title">Review</h2>`));
  const studied = isExamCourse() ? hsk20Units.filter(u => nodeStars(u.nodes[0].id)) : isMainlandCourse() ? mainlandUnits.filter(u => nodeStars(u.nodes[1].id)) : [];
  if (studied.length) {
    const card = el(`<div class="card wob"><h3>Lesson review</h3>
      <label for="rvLesson">Scenario</label>
      <select id="rvLesson">${studied.map((u, i) => `<option value="${i}">${esc(u.title)}</option>`).join("")}</select>
      <div class="cardrow"><button class="btn small blue" id="rvGrammar">Grammar</button>
      <button class="btn small pink" id="rvCheck">Lesson check</button></div></div>`);
    const unit = () => studied[Number(card.querySelector("select").value)];
    card.querySelector("#rvGrammar").onclick = () => startNode(unit().nodes[isExamCourse() ? 0 : 1], renderReview, { nodeId: undefined });
    card.querySelector("#rvCheck").onclick = () => startNode(unit().nodes[isExamCourse() ? 1 : 3], renderReview, { nodeId: undefined });
    view.append(card);
  }
  if (!deck) {
    view.append(el(`<div class="card wob center"><div class="mascot-inline">${art("chiikawa", "think", 80)}</div>
      <p>no cards yet — clear a lesson on the path and words land here for review!</p>
      <button class="btn pink" id="rvGo">to the path</button></div>`));
    document.getElementById("rvGo").onclick = () => go("home");
    const wb0 = el(`<button class="btn big blue">${icon("book", 19)} wordbook — browse every word</button>`);
    wb0.onclick = renderWordbook;
    view.append(wb0);
    return;
  }
  view.append(el(`<div class="card wob center">
      <div class="mascot-inline ${due.length ? "bob" : ""}">${(!due.length && typeof animGIF === "function" && animGIF("sleep", 130)) || art("hachiware", due.length ? "cheer" : "sleep", 84)}</div>
      <h3>${due.length ? due.length + " words due!" : "all caught up"}</h3>
      <div class="muted">${deck} words in your deck</div>
      ${due.length ? `<button class="btn big pink" id="rvStart">${icon("cards", 19)} review now</button>` : `<div class="muted" style="margin-top:6px">哈~ ${art("kurimanju", "sleep", 0) ? "" : ""}come back later — resting makes memory stick!</div>`}
      ${S.theme === "doraemon" && due.length ? `<div class="muted small" style="margin-top:6px">⏰🌀 time machine says: hop back before these fade!</div>` : ""}
    </div>`));
  const rs = document.getElementById("rvStart");
  if (rs) rs.onclick = () => startReview(renderReview);
  if (weak.length) {
    const wk = el(`<div class="card yellow wob"><h3 style="display:flex;align-items:center;gap:6px">${icon("flame", 17)} Tricky words</h3>
      <div class="bank" style="justify-content:flex-start">${weak.slice(0, 10).map(w => `<button class="tile" data-h="${esc(w.hanzi)}">${esc(w.hanzi)}</button>`).join("")}</div>
      <button class="btn small blue" id="wkDrill" style="margin-top:8px">${icon("drill", 16)} drill these</button></div>`);
    wk.querySelectorAll(".tile").forEach(t => t.onclick = () => {
      const w = LEX.find(x => x.hanzi === t.dataset.h) || weak.find(x => x.hanzi === t.dataset.h);
      if (w) wordPopup(w);
    });
    wk.querySelector("#wkDrill").onclick = () => {
      const tasks = shuffle(weak.slice(0, 8).flatMap(w => [mcTask(w, "meaning", D.vocab), mcTask(w, "listen", D.vocab)])).slice(0, 12);
      runSession({ title: "weak words", tasks, kind: "review", host: "rakko", backTo: renderReview });
    };
    view.append(wk);
  }
  const wb = el(`<button class="btn big blue">${icon("book", 19)} wordbook — browse every word</button>`);
  wb.onclick = renderWordbook;
  view.append(wb);
  // upcoming forecast
  const now = Date.now();
  const soon = Object.values(S.srs || {}).filter(c => c.due > now && c.due < now + 86400e3).length;
  view.append(el(`<div class="card muted center">${soon} more due within 24h · reviews use spaced repetition — a little every day beats a lot at once 🌱</div>`));
}

/* ---------- wordbook: every word, grouped, with learn status ---------- */
function renderWordbook() {
  view.innerHTML = "";
  const all = activeCourseVocab();
  const learned = w => (S.srs || {})[w.id];
  const weakSet = new Set(weakWords().map(w => w.id));
  const nL = all.filter(learned).length;
  view.append(el(`<div class="backrow"><button class="iconbtn" id="wbBk">←</button>
    <h3 style="margin:0;display:flex;align-items:center;gap:6px">${icon("book", 18)} ${QQ_VI?"Sổ từ vựng":"Wordbook"} <span class="muted">${nL}/${all.length} ${QQ_VI?"đã gặp":"learned"}</span></h3></div>`));
  const groups = [[isExamCourse() ? "HSK 3 (2.0)" : isMainlandCourse() ? "HSK 2 (3.0)" : "Previous course", all]];
  groups.forEach(([lvl, words]) => {
    const byCat = {};
    words.forEach(w => (byCat[w.cat] = byCat[w.cat] || []).push(w));
    view.append(el(`<h2 class="page-title">${lvl} <span class="muted">${words.filter(learned).length}/${words.length}</span></h2>`));
    Object.entries(byCat).forEach(([cat, ws]) => {
      const box = el(`<div class="card wob" style="padding:10px">
        <div class="wb-cat">${esc(QQ_VI?viFocusLabels[cat]||cat:cat)} <span class="muted">${ws.filter(learned).length}/${ws.length}</span></div>
        <div class="wb-rows">${ws.map(w => `<button class="wb-row" data-word="${esc(w.id)}">
          <span class="wb-st">${icon(weakSet.has(w.id) ? "flame" : learned(w) ? "check" : "sprout", 15)}</span>
          <span class="wb-hz">${esc(w.hanzi)}</span>
          <span class="pinyin">${esc(w.pinyin)}</span>
          <span class="wb-en muted">${esc(w.en)}</span></button>`).join("")}</div></div>`);
      box.querySelectorAll(".wb-row").forEach(r => r.onclick = () => {
        const w = vocabById(r.dataset.word);
        if (w) wordPopup(w);
      });
      view.append(box);
    });
  });
  document.getElementById("wbBk").onclick = () => go("cards");
}

// A deliberate course switch may carry over only unambiguous word evidence.
// Node stars are edition-specific, so they are intentionally never copied.
function mapLegacyProgressToExam(oldWords) {
  if (!HSK20_VOCAB.length) return;
  const bySurface = new Map();
  HSK20_VOCAB.forEach(word => {
    const key = `${word.hanzi}\u0000${String(word.pinyin || "").toLowerCase()}`;
    const list = bySurface.get(key) || []; list.push(word); bySurface.set(key, list);
  });
  S.srs ||= {}; S.wrong ||= {}; S.wrong_updated ||= {};
  oldWords.forEach(old => {
    const key = `${old.hanzi}\u0000${String(old.pinyin || "").toLowerCase()}`;
    const matches = bySurface.get(key) || [];
    if (matches.length !== 1 || !S.srs[old.id]) return;
    const next = matches[0];
    if (!S.srs[next.id]) S.srs[next.id] = { ...S.srs[old.id] };
    if (S.wrong[old.id] != null && S.wrong[next.id] == null) S.wrong[next.id] = S.wrong[old.id];
    if (S.wrong_updated[old.id] && !S.wrong_updated[next.id]) S.wrong_updated[next.id] = S.wrong_updated[old.id];
  });
}

/* ---------- food gallery: showcase every real show-art food image large,
   whether or not it's been won yet from the snack shelf ---------- */
/* ---------- song jukebox: official themes + fan favorites, played via YouTube
   embeds (nothing re-hosted — videos stream from their owners' uploads) ---------- */
const QQ_SONGS = [
  { id: "8SoWzkMO1YQ", emoji: "💙", title: "ひとりごつ — the original (2022)", sub: "the first recording, back when Hachiware's voice was little" },
  { id: "G3hW_k2lOzg", emoji: "🎤", title: "ひとりごつ Hitorigotsu", sub: "the ending theme Hachiware sings — with lyrics to sing along" },
  { id: "0fgXx_-XjPk", emoji: "🥹", title: "Hachiware's voice growing up", sub: "then-vs-now comparison — 声の変化が尊い" },
  { id: "9cEMsmJKvDQ", emoji: "🎼", title: "Opening theme 蛤?", sub: "the show's opening music" },
  { id: "T8C3FbUowUY", emoji: "🐰", title: "Usagi's theme", sub: "呀哈!! energy in song form" },
  { id: "X-EGAILdOG8", emoji: "🎬", title: "ひとりごつ MV (fan MAD)", sub: "fan-made music video of the ending song" },
  { id: "CcUjUp_Ft80", emoji: "🎹", title: "ひとりごつ cover", sub: "a lovely fan cover" },
  { id: "oSlaD3GcM9k", emoji: "😂", title: "Usagi moments", sub: "the funniest usagi clips in one video" },
  { id: "PNaW83w8spQ", emoji: "🗯️", title: "蛤?/哈? — 250 episodes of Usagi yelling", sub: "the legendary scream compilation" },
];
const QQ_SONGS_DORAEMON = [
  { id: "T9R-NPhRi1M", emoji: "🌈", title: "夢をかなえてドラえもん — the 12-year OP (2007–2019)", sub: "mao's opening ran so long it basically raised a generation" },
  { id: "bJNk3yMvHmw", emoji: "📼", title: "ドラえもんのうた — the ORIGINAL (1979)", sub: "the very first OP, decades before Chiikawa existed — this is ancient history" },
  { id: "0SNOvS_1M9w", emoji: "🎁", title: "THE GIFT — 平井大", sub: "the movie theme for のび太の月面探査記, warm falsetto included" },
  { id: "NCOy7Z2TnOY", emoji: "🎤", title: "ジャイアンのリサイタル", sub: "Gian's theme in song form — a concert nobody asked to attend" },
  { id: "jVPWZwY-Aks", emoji: "🌙", title: "ぼくドラえもん2112", sub: "the ending theme that closed out the whole Ōyama era (1995–2002)" },
  { id: "Dy-c6mxIe-w", emoji: "🎹", title: "夢をかなえてドラえもん — piano cover", sub: "CANACANA's lovely fan piano arrangement, sheet music and all" },
  { id: "3CEjncTfaOA", emoji: "😂", title: "ジャイアンはどれだけ音痴なのか？", sub: "an entirely too-serious investigation into exactly how bad that singing voice is" },
  { id: "JWVaQNXOqcI", emoji: "🕰️", title: "大山ドラ VS わさドラ — voice compared", sub: "Ōyama-era vs Mizuta-era, side by side — 45+ years, same blue robot" },
  { id: "9UdbUXH-J4Q", emoji: "😭", title: "感動シーン総集編 (fan MAD)", sub: "fan-cut emotional scenes with dialogue — bring tissues, 神回 warning" },
];
function renderSongs() {
  view.innerHTML = "";
  const isDoraemon = S.theme === "doraemon";
  const list = isDoraemon ? QQ_SONGS_DORAEMON : QQ_SONGS;
  view.append(el(isDoraemon
    ? `<div class="backrow"><button class="iconbtn" id="sgBk">←</button>
    <h3 style="margin:0;display:flex;align-items:center;gap:6px">${icon("bell", 18)} Doraemon Songbook <span class="muted">decades of theme songs</span></h3></div>`
    : `<div class="backrow"><button class="iconbtn" id="sgBk">←</button>
    <h3 style="margin:0;display:flex;align-items:center;gap:6px">${icon("music", 18)} Song corner <span class="muted">themes & fan bangers</span></h3></div>`));
  view.append(el(isDoraemon
    ? `<div class="muted" style="margin:0 4px 12px">the real theme songs, from the 1979 original all the way to the modern OPs —
    they play right here through YouTube. tap a card to load the player. 🔵</div>`
    : `<div class="muted" style="margin:0 4px 12px">the real theme songs plus the fan songs everyone memes —
    they play right here through YouTube. tap a card to load the player. 🧋</div>`));
  list.forEach(s => {
    const card = el(`<div class="card wob" style="margin-bottom:12px;overflow:hidden">
        <button class="songrow" style="display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:none;border:none;padding:2px">
          <span style="font-size:1.5rem">${s.emoji}</span>
          <span><b>${esc(s.title)}</b><br><span class="muted" style="font-size:.78rem">${esc(s.sub)}</span></span>
          <span style="margin-left:auto;font-size:1.2rem">▾</span>
        </button>
        <div class="songplayer" style="display:none;margin-top:10px"></div>
      </div>`);
    card.querySelector(".songrow").onclick = () => {
      const box = card.querySelector(".songplayer");
      if (box.style.display === "none") {
        if (!box.firstChild) box.innerHTML =
          `<iframe width="100%" height="220" style="border:0;border-radius:14px"
             src="https://www.youtube-nocookie.com/embed/${s.id}" title="${esc(s.title)}"
             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
             allowfullscreen loading="lazy"></iframe>`;
        box.style.display = "block";
        // extra mascot moment: opening the flagship theme song earns a random line + a bigger bounce
        if (isDoraemon) {
          if (/夢をかなえてドラえもん/.test(s.title) && !/cover/i.test(s.title)) {
            const hachiwareLines = activeCastSpeak().hachiware || [];
            const l = hachiwareLines[Math.floor(Math.random() * hachiwareLines.length)];
            if (l) speakAs(l, "hachiware");
            card.classList.remove("bounce"); void card.offsetWidth; card.classList.add("bounce");
          }
        } else if (/usagi/i.test(s.title)) {
          const usagiLines = activeCastSpeak().usagi || [];
          const l = usagiLines[Math.floor(Math.random() * usagiLines.length)];
          if (l) speakAs(l, "usagi");
          card.classList.remove("bounce"); void card.offsetWidth; card.classList.add("bounce");
        }
      } else box.style.display = "none";
      SFX.tap();
    };
    view.append(card);
  });
  document.getElementById("sgBk").onclick = renderProfile;
}

function renderFoodGallery() {
  view.innerHTML = "";
  view.append(el(`<div class="backrow"><button class="iconbtn" id="fgBk">←</button>
    <h3 style="margin:0;display:flex;align-items:center;gap:6px">${icon("noodles", 18)} Food Gallery <span class="muted">real art from the show</span></h3></div>`));
  view.append(el(`<div class="muted" style="margin:0 4px 12px">every dish, real show art when we have it — a designed sticker card fills in the rest —
    tap any dish to hear it said out loud. locked just means you haven't won it from a quiz yet, but it's still yours to enjoy!</div>`));
  const items = SNACKS;
  {
    const grid = el(`<div class="foodgrid"></div>`);
    items.forEach(sn => {
      const n = (S.snacks || {})[sn.id] || 0;
      const art = LOCAL_FOOD[sn.id] ? `<img src="${LOCAL_FOOD[sn.id]}" alt="${esc(sn.en)}">` : snackArt(sn, 150);
      const cell = el(`<button class="card foodcell ${n ? "" : "locked"}">
          ${art}
          ${n ? "" : `<span class="lockbadge">${icon("lock", 14)} unlock via quizzes</span>`}
          <div class="fname">${esc(sn.hanzi)}</div>
          <div class="pinyin">${esc(sn.pinyin)}</div>
          <div class="muted" style="font-size:.78rem">${esc(sn.en)}</div>
        </button>`);
      cell.onclick = () => snackDetailPopup(sn);
      grid.appendChild(cell);
    });
    view.append(grid);
  }
  document.getElementById("fgBk").onclick = () => renderProfile();
}

/* ---------- profile (friends, snacks, stats, settings) ---------- */
function renderFocusedProfile() {
  view.innerHTML = "";
  const data = window.QQLearning?.summary || {};
  const learner = data.learner || {};
  const card = el(`<section class="card vi-study-settings" lang="vi">
    <h2>Cài đặt học tập</h2>
    <div class="vi-setting"><b>Cấp độ</b><span>${esc(learner.level ? "HSK " + learner.level : learner.suggested_level ? "Gợi ý HSK " + learner.suggested_level : "Chưa xác định")}</span></div>
    <div class="vi-setting"><b>Mục tiêu</b><span>HSK ${esc(learner.target_level || 3)} (2.0)</span></div>
    <div class="vi-setting"><b>Trọng tâm</b><span>${esc((learner.focus||[]).map(item=>viFocusLabels[item]||item).join(", ")||"Tùy bài")}</span></div>
    <a class="btn small blue" href="${window.QQ_PRIVATE_MODE ? "/?study=1" : "https://fvs-watch.tail065eca.ts.net:8443/?study=1"}">Đổi mục tiêu trong Usagi</a>
  </section>`);
  view.append(card);
  const course = el(`<details class="card vi-course-settings" lang="vi"><summary>Khóa học khác</summary>
    <p class="muted">Giữ nguyên tiến độ cũ; chỉ đổi khi bạn muốn.</p>
    <div class="course-choices">
      ${HSK20_VOCAB.length ? `<button class="btn small ${isExamCourse() ? "blue" : "ghost"}" data-course="hsk20">HSK 3 (2.0)</button>` : ""}
      ${MAINLAND.length ? `<button class="btn small ${isMainlandCourse() ? "blue" : "ghost"}" data-course="mainland">HSK 2 (3.0)</button>` : ""}
      <button class="btn small ${!isExamCourse() && !isMainlandCourse() ? "blue" : "ghost"}" data-course="legacy">Kho lưu trữ</button>
    </div>
  </details>`);
  view.append(course);
  course.querySelectorAll("[data-course]").forEach(button => button.onclick = () => { if(button.dataset.course==="hsk20") mapLegacyProgressToExam(activeCourseVocab()); S.course = button.dataset.course; save(); go("home"); });
  const tools = el(`<details class="card vi-extra-settings" lang="vi"><summary>Công cụ khác</summary>
    <div class="cardrow"><button class="btn small ghost" id="viVoice">Kiểm tra âm thanh & giọng nói</button>
      <button class="btn small ghost" id="viAllSettings">Tất cả cài đặt</button></div></details>`);
  view.append(tools);
  tools.querySelector("#viVoice").onclick = () => voiceCheck();
  tools.querySelector("#viAllSettings").onclick = () => renderProfile(true);
  if (!window.QQ_PRIVATE_MODE) {
    const connect = el(`<section class="card learning-connect" lang="vi"><h3>Kết nối Usagi</h3><p class="muted">Chia sẻ tiến độ học để Usagi chọn bài tiếp theo.</p><button class="btn small blue" id="connectUsagiLearning">Kết nối tiến độ</button></section>`);
    connect.querySelector("button").onclick = () => window.QQLearning?.connect();
    view.append(connect);
  }
}
function renderProfile(showAll = false) {
  if (window.QQ_VIETNAMESE && isExamCourse() && showAll !== true) return renderFocusedProfile();
  view.innerHTML = "";
  const learned = learnedWordCount();
  const mainland = isMainlandCourse();
  const exam20 = isExamCourse();
  const progress = Math.round(learned / Math.max(1, courseWordTotal()) * 100);
  const starSum = Object.values(S.stars || {}).reduce((a, b) => a + b, 0);
  const others = allProfileNames().filter(n => n !== activeProfileName());
  const profileSwitch = el(`<div class="profile-switch wob">
      <span>👤 <b>${esc(activeProfileName())}</b>${S.fullAccess ? ' <span class="badge">full access</span>' : ""}</span>
      ${others.map(n => `<button class="btn small ghost" data-switch="${esc(n)}">switch to ${esc(n)}</button>`).join("")}
    </div>`);
  if (!window.QQ_PRIVATE_MODE) {
    view.append(profileSwitch);
    view.querySelectorAll("[data-switch]").forEach(b => b.onclick = () => switchProfile(b.dataset.switch));
  }
  view.append(el(`<h2 class="page-title" style="display:flex;align-items:center;gap:8px">${icon("bloom", 22)} ${esc(activeProfileName())}'s page</h2>`));
  if (MAINLAND.length || HSK20_VOCAB.length) {
    const course = el(`<div class="card wob"><h3>Course · ${exam20 ? "HSK 3 (2.0) exam" : mainland ? "HSK 2 (3.0)" : "Previous archive"}</h3>
      <div class="course-choices" role="group" aria-label="Choose course">
        ${HSK20_VOCAB.length ? `<button class="btn small ${exam20 ? "blue" : "ghost"}" data-course="hsk20">HSK 3 (2.0)</button>` : ""}
        ${MAINLAND.length ? `<button class="btn small ${mainland ? "blue" : "ghost"}" data-course="mainland">HSK 2 (3.0)</button>` : ""}
        <button class="btn small ${!exam20 && !mainland ? "blue" : "ghost"}" data-course="legacy">Previous archive</button>
      </div></div>`);
    course.querySelectorAll("[data-course]").forEach(button => button.onclick = () => {
      const oldWords = button.dataset.course === "hsk20" && !isExamCourse() ? activeCourseVocab().slice() : [];
      if (oldWords.length) mapLegacyProgressToExam(oldWords);
      S.course = button.dataset.course;
      save();
      if ("speechSynthesis" in window) pickVoice();
      go("home");
    });
    view.append(course);
  }
  if (!window.QQ_PRIVATE_MODE) {
    const connect = el(`<div class="card wob learning-connect" lang="en">
      <h3>Connect progress to Usagi</h3>
      <p class="muted">Let Usagi use your Qia Qia lesson results to choose review and next lessons. Only stars, review cards and wrong-answer counts are shared.</p>
      <button class="btn small blue" id="connectUsagiLearning">Connect progress</button>
      <p class="muted small" id="connectUsagiStatus" role="status"></p>
    </div>`);
    view.append(connect);
    connect.querySelector("#connectUsagiLearning").onclick = () => {
      window.QQLearning?.connect();
      connect.querySelector("#connectUsagiStatus").textContent = "Usagi opened in a new window. Keep this page open while it connects.";
    };
    window.addEventListener("message", event => {
      if (event.origin === "https://fvs-watch.tail065eca.ts.net:8443" && event.data?.type === "QQ_PROGRESS_IMPORTED") {
        connect.querySelector("#connectUsagiStatus").textContent = event.data.pending
          ? "Progress received; Usagi is finishing the sync now."
          : "Progress connected. You can close the Usagi window.";
      }
    }, { once: true });
  }
  const li = levelInfo(S.xp);
  // Doraemon world: the license itself headlines Doraemon (not Gian) and reskins
  // into his in-universe gadget-order slip from the 22nd-century Future Department Store.
  const isDoraemon = S.theme === "doraemon";
  const heroId = isDoraemon ? "hachiware" : "usagi";
  const heroLines = activeCastSpeak()[heroId] || [];
  const licCopy = isDoraemon
    ? { title: "ひみつ道具 使用許可証 · GADGET LICENSE", stamp: "認<br>可", foot: "22世紀 未来デパート · ひみつ道具センター" }
    : { title: "討伐ライセンス · HUNTER LICENSE", stamp: "合<br>格", foot: "呀哈学院 YAHA ACADEMY" };
  const lic = el(`<div class="license wob">
      <div class="lic-head"><span class="lic-title">${licCopy.title}</span><span class="lic-yaha">ヤハ!</span></div>
      <div class="lic-body">
        <div class="lic-photo bob">${art(heroId, "cheer", 100)}</div>
        <div class="lic-fields">
          <div class="lic-name">${esc(activeProfileName().toUpperCase())} <span class="lic-lv">LV${li.lv}</span></div>
          <div class="lic-rank">${esc(li.title)}<br><span class="muted">${esc(li.titleEn)}</span></div>
          <div class="lic-xpbar"><div class="lic-xpfill" style="width:${li.pct}%"></div></div>
          <div class="lic-xptext">✨ ${S.xp} xp${li.need ? ` · ${li.need} to LV${li.lv + 1}` : " · MAX RANK"}</div>
        </div>
        <div class="lic-stamp">${licCopy.stamp}</div>
      </div>
      <div class="lic-foot"><span>${licCopy.foot}</span><span class="lic-barcode">${"▮▯▮▮▯▮▯▮▮▯▮▮▮▯▮▯▮▮▯▮▮▯▮▯▮"}</span><span>${mainland ? "普通话 MANDARIN" : "🇹🇼 valid: TAIWAN 2026"}</span></div>
    </div>`);
  lic.onclick = () => {
    if (lic._cooldown) return;
    lic._cooldown = true; setTimeout(() => { lic._cooldown = false; }, 1400);
    const l = heroLines[Math.floor(Math.random() * heroLines.length)]; if (l) speakAs(l, heroId);
    lic.classList.remove("bounce"); void lic.offsetWidth; lic.classList.add("bounce");
  };
  view.append(lic);
  // hero mascot welcomes on profile — random scream
  setTimeout(() => { const l = heroLines[Math.floor(Math.random() * heroLines.length)]; if (l) speakAs(l, heroId); }, 400);
  view.append(el(`<div class="card wob">
      <div class="cardrow" style="justify-content:space-around;text-align:center">
        <span>${icon("flame", 20)}<b>${S.streak.count}</b><br><span class="muted">streak</span></span>
        <span>${icon("spark", 20)}<b>${todayXP()}/${DAY_GOAL}</b><br><span class="muted">today</span></span>
        <span>⭐<br><b>${starSum}</b><br><span class="muted">stars</span></span>
        <span>📖<br><b>${learned}</b><br><span class="muted">words</span></span>
      </div>
      <div class="hskbar"><div class="hskfill" style="width:${progress}%"></div></div>
      <div class="muted center">${progress}% of ${exam20 ? "HSK 3 (2.0) exam vocabulary" : mainland ? "Mainland course vocabulary" : "HSK vocabulary"}</div></div>`));
  const tripDate = new Date((S.tripDate || DEFAULT_TRIP) + "T00:00:00");
  const tripFmt = tripDate.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  const tripTitle = icon(isDoraemon ? "door" : "plane", 18) + (isDoraemon ? " Anywhere Door to Taiwan" : " Taiwan trip");
  const trip = el(`<div class="card yellow wob"><h3>${tripTitle}</h3>
      <div class="cardrow" style="align-items:center"><b style="font-size:1.6rem">${tripDays()}</b> days to go ·
      <span style="font-weight:800">${esc(tripFmt)}</span></div></div>`);
  trip.onclick = () => { const l = heroLines[Math.floor(Math.random() * heroLines.length)]; if (l) speakAs(l, heroId); trip.classList.remove("bounce"); void trip.offsetWidth; trip.classList.add("bounce"); };
  if (!mainland) view.append(trip);
  if (isDoraemon) {
    // 4D Pocket "gadgets deployed today" flavor readout — reuses existing stats,
    // no new mechanic or persisted state, just Doraemon-flavored copy on real numbers.
    const gadgets = el(`<div class="card wob"><h3>${icon("bag", 17)} 4D Pocket — today's gadget log</h3>
        <div class="muted" style="font-size:.82rem;line-height:1.9">
          🌀 <b>Time Furoshiki</b> (タイムふろしき) wrapped <b>${S.streak.count}</b> day${S.streak.count === 1 ? "" : "s"} into today's streak<br>
          📺 <b>Dream TV</b> (ゆめテレビ) has catalogued <b>${starSum}</b> star${starSum === 1 ? "" : "s"} of gadgets so far<br>
          🥞 <b>If-Phone Booth</b> (もしもボックス) wished up <b>${learned}</b> dorayaki-worth of words learned
        </div></div>`);
    view.append(gadgets);
  }
  const fg = el(`<button class="btn big yellow" style="margin:10px auto;display:block">${icon("noodles", 17)} Food Gallery — see the real show art</button>`);
  fg.onclick = renderFoodGallery;
  view.append(fg);
  const sg = el(`<button class="btn big pink" style="margin:10px auto;display:block">${icon("music", 17)} Song corner — themes & fan bangers</button>`);
  sg.onclick = renderSongs;
  view.append(sg);
  renderFriendsInto(view);
  const st = S.stats;
  view.append(el(`<div class="card center">
      <h3 style="margin:0 0 8px">${icon("chart", 17)} Quiz record</h3>
      <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center">
        <span style="background:#fff;border:2px solid #4a3f35;border-radius:14px;padding:3px 10px;font-weight:700;display:inline-flex;gap:4px;align-items:center">${icon("pencil", 15)} ${st.quiz} answered</span>
        <span style="background:#fff;border:2px solid #4a3f35;border-radius:14px;padding:3px 10px;font-weight:700;display:inline-flex;gap:4px;align-items:center">✅ ${st.quiz ? Math.round(st.correct / st.quiz * 100) : 0}% right</span>
        <span style="background:#fff;border:2px solid #4a3f35;border-radius:14px;padding:3px 10px;font-weight:700;display:inline-flex;gap:4px;align-items:center">🎤 ${st.spoken} spoken</span>
        <span style="background:#fff;border:2px solid #4a3f35;border-radius:14px;padding:3px 10px;font-weight:700;display:inline-flex;gap:4px;align-items:center">✍️ ${st.written} written</span>
      </div></div>`));
  const pin = el(`<div class="card wob"><h3>拼 Pinyin</h3>
      <div class="muted">hide pinyin to practice reading real characters — tap any blurred pinyin to peek</div>
      <button class="btn small ${S.showPinyin === false ? "pink" : "mint"}" id="pinToggle" style="margin-top:8px">${S.showPinyin === false ? "hidden — show it" : "shown — hide it"}</button></div>`);
  pin.querySelector("#pinToggle").onclick = () => { togglePinyin(); renderProfile(); };
  view.append(pin);
  const spk = el(`<div class="card wob"><h3>${icon("mic", 17)} Speaking practice</h3>
      <div class="muted">turn this off any time she'd rather not talk out loud — speaking tasks switch to listen-and-repeat instead, no mic needed</div>
      <button class="btn small ${S.speakingOn === false ? "pink" : "mint"}" id="spkToggle" style="margin-top:8px">${S.speakingOn === false ? "off — turn it back on" : "on — turn it off"}</button></div>`);
  spk.querySelector("#spkToggle").onclick = () => { S.speakingOn = S.speakingOn === false ? true : false; save(); renderProfile(); };
  view.append(spk);
  const backup = el(`<div class="card wob">
      <h3>${icon("upload", 17)} Backup &amp; progress code</h3>
      <div class="muted">Her progress lives only on this device's browser. Tap "get code" any time to
        back it up or move it to another device/browser — and it's the easiest way to show someone
        exactly what she's done.</div>
      <div class="cardrow" style="justify-content:flex-start;flex-wrap:wrap">
        <button class="btn small blue" id="bkGet">get progress code</button>
        <button class="btn small mint" id="bkShow">restore from a code</button>
      </div>
      <textarea id="bkArea" readonly rows="3" style="display:none;width:100%;margin-top:8px;font-size:.72rem;padding:8px;border:2px solid var(--ink);border-radius:10px;background:var(--paper2)"></textarea>
      <div id="bkMsg" class="muted" style="margin-top:6px"></div>
    </div>`);
  backup.querySelector("#bkGet").onclick = () => {
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
    const ta = backup.querySelector("#bkArea");
    ta.value = code; ta.style.display = "block"; ta.select();
    navigator.clipboard?.writeText(code).then(
      () => { backup.querySelector("#bkMsg").textContent = "✅ copied to clipboard — paste it anywhere to save it (text, notes, email to yourself)"; },
      () => { backup.querySelector("#bkMsg").textContent = "selected below — copy it manually (clipboard blocked here)"; }
    );
  };
  backup.querySelector("#bkShow").onclick = () => {
    const ta = backup.querySelector("#bkArea");
    ta.readOnly = false; ta.value = ""; ta.placeholder = "paste a progress code here, then tap restore";
    ta.style.display = "block"; ta.focus();
    const btn = el(`<button class="btn small pink" style="margin-top:6px">restore this code</button>`);
    btn.onclick = () => {
      try {
        const parsed = JSON.parse(decodeURIComponent(escape(atob(ta.value.trim()))));
        parsed._v = (S._v || 0) + 1000; // an explicit restore always wins the freshness check
        for (const k of Object.keys(S)) delete S[k];
        Object.assign(S, blankState(), parsed);
        save();
        backup.querySelector("#bkMsg").textContent = "✅ restored! reloading…";
        setTimeout(() => location.reload(), 900);
      } catch { backup.querySelector("#bkMsg").textContent = "❌ that code didn't look right — check you copied the whole thing"; }
    };
    backup.append(btn);
  };
  if (!window.QQ_PRIVATE_MODE) view.append(backup);
  const statsView = el(`<div class="card wob">
      <h3>${icon("chart", 17)} What she's done — plain numbers</h3>
      <div class="muted" style="font-size:.82rem;line-height:1.7">
        Level ${levelInfo(S.xp).lv} (${esc(levelInfo(S.xp).title)}) · ${S.xp} total xp<br>
        ${learned}/${courseWordTotal()} words learned ·
        ${starSum} stars earned · ${S.streak.count} day streak<br>
        ${S.stats.quiz} quiz answers (${S.stats.quiz ? Math.round(S.stats.correct / S.stats.quiz * 100) : 0}% right) ·
        ${S.stats.spoken} spoken · ${S.stats.written} written<br>
        ${Object.keys(S.snacks || {}).length} snacks won · ${Object.keys(S.metFriends || {}).length + 3} friends met
      </div></div>`);
  view.append(statsView);
  const vc = el(`<button class="btn small ghost" style="margin:4px auto;display:block">${icon("pulse", 17)} sound & mic check</button>`);
  vc.onclick = voiceCheck;
  view.append(vc);
}

/* ---------- one-time migrations ---------- */
/* Units 1 (Greetings) + 2 (Numbers) marked fully 3-starred for Rachel — she'd
   basically already aced both in real play. u3 People (Usagi, her actual next
   unit) and HSK2 are deliberately left untouched so it naturally becomes her
   current step. Runs once per profile, gated so replays never re-fire it. */
(function migrateUnit1and2MaxStars() {
  if (activeProfileName() !== "Rachel") return;
  if (S._migPeopleMaxStars) {
    // undo the earlier wrong pass — HSK2 + u3 People should never have been touched
    UNITS.filter(u => u.id === "u3" || u.id === "h-people")
      .forEach(u => u.nodes.forEach(n => { delete S.stars[n.id]; }));
    delete S.hsk2Open;
    delete S._migPeopleMaxStars;
  }
  if (S._migUnit12MaxStars) return;
  S.stars = S.stars || {};
  UNITS.filter(u => u.id === "u1" || u.id === "u2")
    .forEach(u => u.nodes.forEach(n => { S.stars[n.id] = 3; }));
  S._migUnit12MaxStars = true;
  save();
})();

/* ---------- boot ---------- */
if (!D.vocab.length) {
  view.innerHTML = "";
  view.append(el(`<div class="card yellow center"><div class="mascot-inline">${art("chiikawa", "sad", 72)}</div>
    <h3>Content pack missing!</h3><div class="muted">data.js didn't load — refresh once online.</div></div>`));
} else {
  if (isExamCourse()) { mapLegacyProgressToExam(D.vocab.concat(window.YAHA_HSK2 || [], MAINLAND_VOCAB)); save(false); }
  renderStreak();
  go("home");
  if (window.QQ_PRIVATE_MODE && window.QQLearning) {
    const labels = {home:"Lộ trình",cards:"Ôn tập",quiz:"Luyện tập",phrases:"Câu mẫu",talk:"Hội thoại"};
    if (window.QQ_VIETNAMESE) document.querySelectorAll("#tabs [data-tab], #sideNav [data-tab]").forEach(button => { if (labels[button.dataset.tab]) button.lastChild.textContent = labels[button.dataset.tab]; });
    window.addEventListener("qq-learning-summary", () => {
      const edition=window.QQLearning.summary?.learner?.exam_version;
      if (edition && S.exam_version_synced !== edition) {
        S.exam_version_synced=edition;
        S.course=edition === "2.0" ? "hsk20" : "mainland";
        if (isExamCourse()) mapLegacyProgressToExam(D.vocab.concat(window.YAHA_HSK2 || [], MAINLAND_VOCAB));
        save();
        if (document.querySelector(".path-hero, .vi-focus-hero")) { focusedPathExpanded = false; renderPath(false); return; }
      }
      if (window.QQLearning.summary?.error) { renderLearningRecommendation(); return; }
      if (document.querySelector(".vi-focus-hero")) { renderPath(false); return; }
      if (document.querySelector(".path-hero")) {
        document.querySelector(".learning-recommendation")?.remove();
        renderLearningRecommendation();
      }
    });
    window.QQLearning.refresh(S).then(() => {
      if (!window.QQLearning.summary?.error) { if (isExamCourse()) mapLegacyProgressToExam(D.vocab.concat(window.YAHA_HSK2 || [], MAINLAND_VOCAB)); save(); renderPath(false); }
    });
  }
}
if (!window.QQ_PRIVATE_MODE && "serviceWorker" in navigator) {
  // when a new sw takes over an already-controlled page, reload once so a
  // deploy lands on the FIRST open instead of the second
  const hadController = !!navigator.serviceWorker.controller;
  let swReloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (hadController && !swReloaded) { swReloaded = true; location.reload(); }
  });
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
