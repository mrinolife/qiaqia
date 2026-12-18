/* Focused Vietnamese learner mode. This is deliberately a small locale
   switch, not a second content system: the course data and progress stay
   shared while the partner view gets Vietnamese guidance. */
(function () {
  "use strict";
  const root = document.documentElement;
  const role = root.dataset.usagiRole || "";
  let publicRachel = false;
  try {
    const profiles = JSON.parse(localStorage.getItem("qq_profiles_v1") || "{}");
    publicRachel = !role && (!profiles.active || profiles.active === "Rachel");
  } catch { publicRachel = !role; }
  const focused = role === "partner" || publicRachel;
  window.QQ_VIETNAMESE = focused;
  if (focused) {
    root.dataset.learningLocale = "vi";
    root.classList.add("vi-focused");
    root.lang = "vi";
    // The exam learner uses Usagi for conversation practice.
    document.querySelectorAll('[data-tab="phrases"], [data-tab="talk"]').forEach(button => { button.hidden = true; });
    const labels = { home: "Lộ trình", cards: "Ôn tập", quiz: "Luyện tập", phrases: "Câu mẫu", talk: "Hội thoại" };
    document.querySelectorAll("[data-tab]").forEach(button => { if (labels[button.dataset.tab]) button.lastChild.textContent = labels[button.dataset.tab]; });
    document.querySelectorAll('[data-tab="talk"]').forEach(button => { button.lastChild.textContent = "Hội thoại"; });
  }
})();
