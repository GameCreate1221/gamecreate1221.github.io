/* =========================================
   app.js — 遊戲邏輯（存檔、拼字、扭蛋、成就、每日小島、排行榜）
   ========================================= */
const STORAGE_KEY = "idol_drama_quiz_v4";
const GAS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbz3qpSGkLk8fnUDV1sE6CtRKuDwpMF-KFQwlIJNGYda5LeSNl1wGK74ZcUlOQfOcJsu/exec";
const ANIME4_CLUE_PENALTY_SEC = 5;
const HINT_PENALTY_SEC = 10;
const SPECIAL_CODES = ["PET_UR_DRAGON", "PET_UR_PHOENIX", "CHAR_UR_19", "CHAR_UR_20", "PET_SSR_KITSUNE"];
const NICKNAME_PREFIXES = ["星光", "泡泡", "幸運", "奶茶", "軟糖", "勇者", "閃亮", "甜心", "奇幻", "可愛", "元氣", "彩虹"];
const NICKNAME_SUFFIXES = ["小隊長", "探險家", "喵星人", "收藏家", "答題王", "小勇者", "泡泡糖", "大玩家", "小夥伴", "幸運星"];

const ALL_CATS = ["drama", "male", "female", "anime4", "hk_comedy", "hk_action", "tw_global"];
const MOVIE_CATS = ["hk_comedy", "hk_action", "tw_global"];

const CATEGORY_META = {
  drama:     { icon: "📺", name: "偶像劇名稱" },
  male:      { icon: "🕺", name: "主要男角色" },
  female:    { icon: "💃", name: "主要女角色" },
  anime4:    { icon: "🎬", name: "動畫四宮格猜猜王" },
  hk_comedy: { icon: "😂", name: "港片喜劇＆星爺神片" },
  hk_action: { icon: "🕶️", name: "港片警匪、江湖與武俠" },
  tw_global: { icon: "🍿", name: "經典台片與世界神作" }
};

const COLLECTIBLES = [
  { code: "PET_R_BOBA",        type: "pet",  rarity: "R",   icon: "🧋", name: "點心珍奶獸" },
  { code: "PET_SR_REDPANDA",   type: "pet",  rarity: "SR",  icon: "🦊", name: "功夫紅熊貓" },
  { code: "PET_R_PENGUIN",     type: "pet",  rarity: "R",   icon: "🐧", name: "冰淇淋企鵝" },
  { code: "PET_SSR_SHIBA",     type: "pet",  rarity: "SSR", icon: "🐕", name: "柴犬武士" },
  { code: "PET_SR_NINJACAT",   type: "pet",  rarity: "SR",  icon: "🐈‍⬛", name: "忍者黑貓" },
  { code: "PET_UR_DRAGON",     type: "pet",  rarity: "UR",  icon: "🐉", name: "幼火龍戰士" },
  { code: "PET_SR_MECHABUNNY", type: "pet",  rarity: "SR",  icon: "🤖", name: "機甲兔兔" },
  { code: "PET_SR_PUNK",       type: "pet",  rarity: "SR",  icon: "🦔", name: "龐克刺蝟" },
  { code: "PET_R_FROG",        type: "pet",  rarity: "R",   icon: "🐸", name: "葉盾青蛙騎士" },
  { code: "PET_R_AXOLOTL",     type: "pet",  rarity: "R",   icon: "🦎", name: "巫師六角恐龍" },
  { code: "PET_SR_PIRATECAT",  type: "pet",  rarity: "SR",  icon: "🏴‍☠️", name: "海盜三花貓" },
  { code: "PET_R_BOXBEAR",     type: "pet",  rarity: "R",   icon: "🐻", name: "拳擊小熊" },
  { code: "PET_R_OWL",         type: "pet",  rarity: "R",   icon: "🦉", name: "神探貓頭鷹" },
  { code: "PET_SSR_KITSUNE",   type: "pet",  rarity: "SSR", icon: "⚡", name: "雷霆九尾狐" },
  { code: "PET_R_MONKEY",      type: "pet",  rarity: "R",   icon: "🐒", name: "蒸氣龐克小猴" },
  { code: "PET_SSR_WOLF",      type: "pet",  rarity: "SSR", icon: "🐺", name: "冰原藍狼" },
  { code: "PET_R_OTTER",       type: "pet",  rarity: "R",   icon: "🦦", name: "海盜小水獺" },
  { code: "PET_UR_PHOENIX",    type: "pet",  rarity: "UR",  icon: "🔥", name: "不死鳳凰雛鳥" },
  { code: "PET_SR_CYBERDOG",   type: "pet",  rarity: "SR",  icon: "🐶", name: "未來電子警犬" },
  { code: "PET_SSR_DEER",      type: "pet",  rarity: "SSR", icon: "🦌", name: "霜角冰鹿" },
  { code: "CHAR_R_1",          type: "card", rarity: "R",   icon: "🗡️", name: "紅衣劍客" },
  { code: "CHAR_R_2",          type: "card", rarity: "R",   icon: "🧋", name: "珍奶少女" },
  { code: "CHAR_R_3",          type: "card", rarity: "R",   icon: "🧙", name: "大魔導師" },
  { code: "CHAR_R_4",          type: "card", rarity: "R",   icon: "🎸", name: "搖滾樂手" },
  { code: "CHAR_R_5",          type: "card", rarity: "R",   icon: "🥷", name: "暗影忍者" },
  { code: "CHAR_R_6",          type: "card", rarity: "R",   icon: "🪄", name: "魔法少女" },
  { code: "CHAR_R_7",          type: "card", rarity: "R",   icon: "🎧", name: "賽博駭客" },
  { code: "CHAR_R_8",          type: "card", rarity: "R",   icon: "⚔️", name: "江湖劍客" },
  { code: "CHAR_SR_9",         type: "card", rarity: "SR",  icon: "👩‍🚀", name: "太空探險員" },
  { code: "CHAR_SR_10",        type: "card", rarity: "SR",  icon: "🥋", name: "少林武僧" },
  { code: "CHAR_SR_11",        type: "card", rarity: "SR",  icon: "🕵️", name: "風衣警探" },
  { code: "CHAR_SR_12",        type: "card", rarity: "SR",  icon: "🛡️", name: "勇者騎士" },
  { code: "CHAR_SR_13",        type: "card", rarity: "SR",  icon: "📜", name: "九品芝麻官" },
  { code: "CHAR_SR_14",        type: "card", rarity: "SR",  icon: "🕶️", name: "墨鏡總裁" },
  { code: "CHAR_SSR_15",       type: "card", rarity: "SSR", icon: "🪭", name: "復古港片叔" },
  { code: "CHAR_SSR_16",       type: "card", rarity: "SSR", icon: "🧭", name: "蒸氣探險家" },
  { code: "CHAR_SSR_17",       type: "card", rarity: "SSR", icon: "🎒", name: "熱血高中生" },
  { code: "CHAR_SSR_18",       type: "card", rarity: "SSR", icon: "🍳", name: "火焰食神" },
  { code: "CHAR_UR_19",        type: "card", rarity: "UR",  icon: "🃏", name: "賭神高進" },
  { code: "CHAR_UR_20",        type: "card", rarity: "UR",  icon: "🛹", name: "滑板少年" }
];

let toastTimer = null;
let feedbackAdTimer = null;
let feedbackAdLocked = false;
let currentGachaPool = "normal";
let currentColTab = "pet";
let islandDraft = null;
let islandPendingReward = null;

function isMovieCat(cat) { return MOVIE_CATS.includes(cat); }
function getCollectible(code) {
  const norm = String(code || "").trim().toUpperCase();
  return COLLECTIBLES.find(c => c.code.toUpperCase() === norm) || null;
}
function getAssetSrc(item) { return item ? `${item.type === "card" ? "chars" : "pets"}/${item.code}.png` : ""; }
function renderAssetVisual(item, size = 44) {
  if (!item) return "";
  return `<img src="${getAssetSrc(item)}" alt="${item.name}" class="pet-img" style="width:${size}px;height:${size}px;" onerror="this.style.display='none';this.nextElementSibling.style.display='inline';" /><span style="display:none;font-size:${Math.round(size * 0.6)}px;">${item.icon}</span>`;
}
function escapeHtml(s) {
  return String(s || "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function loadSave() {
  const def = {
    lastNickname: "台劇達人", boundUser: "", ticketsGeneral: 0, ticketsSpecial: 0,
    unlocks: [], equippedPet: "", equippedCard: "", claimedAch: [], islandPicks: {},
    progress: { drama: 0, male: 0, female: 0, anime4: 0, hk_comedy: 0, hk_action: 0, tw_global: 0 },
    bestRandom: {}, localLeaderboard: {}
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...def, ...JSON.parse(raw) } : def;
  } catch (e) { return def; }
}
const save = loadSave();
function persistSave() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(save)); } catch (e) {} }
function isUnlimitedUser() { return String(save.boundUser || "").trim().toLowerCase() === "josh611325"; }

// 雲端同步（Firebase Firestore）：一次存入抽獎券、成就、小島座標、收藏與進度
async function syncCloudData() {
  if (!save.boundUser || typeof firebase === "undefined" || !firebase.auth || !firebase.auth().currentUser) return;
  const uid = firebase.auth().currentUser.uid;
  await firebase.firestore().collection("users").doc(uid).set({
    username: save.boundUser,
    ticketsGeneral: Number(save.ticketsGeneral || 0),
    ticketsSpecial: Number(save.ticketsSpecial || 0),
    claimedAch: Array.isArray(save.claimedAch) ? save.claimedAch : [],
    islandPicks: save.islandPicks || {},
    unlocks: Array.isArray(save.unlocks) ? save.unlocks : [],
    equippedPet: save.equippedPet || "",
    equippedCard: save.equippedCard || "",
    progress: save.progress || {},
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  }, { merge: true });
}

function syncCloudDataWithFeedback() {
  syncCloudData().catch(err => {
    console.error("Cloud save failed", err);
    showToast("❌ 雲端存檔失敗，請確認網路後重試");
  });
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

const SoundFX = (() => {
  let ctx = null, enabled = true;
  function tone(freq, dur, type = "sine", vol = 0.09) {
    if (!enabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!ctx && AC) ctx = new AC();
      if (!ctx) return;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.value = freq; g.gain.value = vol;
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur);
    } catch (e) {}
  }
  return {
    toggle() { enabled = !enabled; return enabled; },
    click() { tone(540, 0.05, "triangle"); },
    correct() { tone(660, 0.12, "triangle"); },
    wrong() { tone(200, 0.14, "sawtooth"); }
  };
})();

const state = {
  pendingCat: "drama", category: "drama", playMode: "level",
  levelIndex: 0, randomDeck: [], randomIndex: 0, randomCorrect: 0,
  randomStartPerf: 0, randomPenaltySec: 0, randomElapsedSec: 0, randomTimerId: null,
  currentQuestion: null, slots: [], bankChars: [], anime4Revealed: 1, lockedInput: false, currentLbTab: "drama"
};

let petReactionTimer = null;
let petMoveTimer = null;
let petMoveFrame = null;
function randomNickname() {
  const prefix = NICKNAME_PREFIXES[Math.floor(Math.random() * NICKNAME_PREFIXES.length)];
  const suffix = NICKNAME_SUFFIXES[Math.floor(Math.random() * NICKNAME_SUFFIXES.length)];
  return `${prefix}${suffix}`;
}

function updateGamePet() {
  const stage = document.getElementById("gamePetStage");
  const button = document.getElementById("gamePetButton");
  const pet = getCollectible(save.equippedPet);
  if (!stage || !button) return;
  if (!pet || pet.type !== "pet") {
    stopGamePetMovement();
    stage.classList.add("hidden");
    return;
  }
  stage.classList.remove("hidden");
  button.innerHTML = renderAssetVisual(pet, 54);
  button.setAttribute("aria-label", `${pet.name}，點擊互動`);
  startGamePetMovement();
}

function stopGamePetMovement() {
  clearTimeout(petMoveTimer);
  if (petMoveFrame !== null) cancelAnimationFrame(petMoveFrame);
  petMoveTimer = null;
  petMoveFrame = null;
}

function startGamePetMovement() {
  stopGamePetMovement();
  const stage = document.getElementById("gamePetStage");
  const button = document.getElementById("gamePetButton");
  if (!stage || !button || stage.classList.contains("hidden") || !document.getElementById("gameScreen").classList.contains("active")) return;
  const maxX = Math.max(0, stage.clientWidth - button.offsetWidth);
  const maxY = Math.max(0, stage.clientHeight - button.offsetHeight);
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    button.style.left = `${maxX / 2}px`;
    button.style.top = `${maxY / 2}px`;
    button.dataset.positioned = "true";
    return;
  }
  if (!button.dataset.positioned) {
    button.style.left = `${Math.random() * maxX}px`;
    button.style.top = `${Math.random() * maxY}px`;
    button.dataset.positioned = "true";
  } else {
    button.style.left = `${Math.min(parseFloat(button.style.left) || 0, maxX)}px`;
    button.style.top = `${Math.min(parseFloat(button.style.top) || 0, maxY)}px`;
  }
  petMoveTimer = setTimeout(moveGamePet, 350);
}

function moveGamePet() {
  const stage = document.getElementById("gamePetStage");
  const button = document.getElementById("gamePetButton");
  if (!stage || !button || stage.classList.contains("hidden") || !document.getElementById("gameScreen").classList.contains("active")) {
    stopGamePetMovement();
    return;
  }
  const maxX = Math.max(0, stage.clientWidth - button.offsetWidth);
  const maxY = Math.max(0, stage.clientHeight - button.offsetHeight);
  const start = { x: parseFloat(button.style.left) || 0, y: parseFloat(button.style.top) || 0 };
  const end = { x: Math.random() * maxX, y: Math.random() * maxY };
  const dx = end.x - start.x, dy = end.y - start.y;
  const distance = Math.hypot(dx, dy);
  const duration = Math.max(2.6, Math.min(5.2, distance / 75));
  const bend = (Math.random() < 0.5 ? -1 : 1) * (24 + Math.random() * Math.min(90, distance * 0.4));
  const perpendicular = distance ? { x: -dy / distance, y: dx / distance } : { x: 0, y: 1 };
  const clampX = x => Math.max(0, Math.min(maxX, x));
  const clampY = y => Math.max(0, Math.min(maxY, y));
  const control1 = {
    x: clampX(start.x + dx * 0.3 + perpendicular.x * bend),
    y: clampY(start.y + dy * 0.3 + perpendicular.y * bend)
  };
  const control2 = {
    x: clampX(start.x + dx * 0.7 + perpendicular.x * bend * 0.55),
    y: clampY(start.y + dy * 0.7 + perpendicular.y * bend * 0.55)
  };
  const startedAt = performance.now();
  const cubic = (a, b, c, d, t) => {
    const inverse = 1 - t;
    return inverse * inverse * inverse * a + 3 * inverse * inverse * t * b + 3 * inverse * t * t * c + t * t * t * d;
  };
  const animate = now => {
    if (!stage.classList.contains("hidden") && document.getElementById("gameScreen").classList.contains("active")) {
      const progress = Math.min(1, (now - startedAt) / (duration * 1000));
      const eased = progress < 0.5 ? 4 * progress * progress * progress : 1 - Math.pow(-2 * progress + 2, 3) / 2;
      const x = cubic(start.x, control1.x, control2.x, end.x, eased);
      const y = cubic(start.y, control1.y, control2.y, end.y, eased);
      const bob = Math.sin(progress * Math.PI * 6) * 2;
      const tangentY = 3 * (1 - eased) * (1 - eased) * (control1.y - start.y)
        + 6 * (1 - eased) * eased * (control2.y - control1.y)
        + 3 * eased * eased * (end.y - control2.y);
      const tilt = Math.max(-7, Math.min(7, (dx >= 0 ? 2 : -2) + tangentY / 22));
      button.style.left = `${x}px`;
      button.style.top = `${y}px`;
      button.style.transform = `rotate(${tilt}deg) translateY(${bob}px)`;
      if (progress < 1) {
        petMoveFrame = requestAnimationFrame(animate);
      } else {
        button.style.left = `${end.x}px`;
        button.style.top = `${end.y}px`;
        positionGamePetReaction();
        petMoveFrame = null;
        petMoveTimer = setTimeout(moveGamePet, 700 + Math.random() * 1600);
      }
    } else {
      stopGamePetMovement();
    }
  };
  positionGamePetReaction();
  petMoveFrame = requestAnimationFrame(animate);
}

function positionGamePetReaction() {
  const stage = document.getElementById("gamePetStage");
  const button = document.getElementById("gamePetButton");
  const bubble = document.getElementById("gamePetReaction");
  if (!stage || !button || !bubble) return;
  const maxX = Math.max(4, stage.clientWidth - bubble.offsetWidth - 4);
  const x = Math.max(4, Math.min((parseFloat(button.style.left) || 0) + button.offsetWidth / 2 - bubble.offsetWidth / 2, maxX));
  const y = Math.max(4, (parseFloat(button.style.top) || 0) - bubble.offsetHeight - 4);
  bubble.style.left = `${x}px`;
  bubble.style.top = `${y}px`;
}

function reactGamePet(kind, message) {
  const button = document.getElementById("gamePetButton");
  const bubble = document.getElementById("gamePetReaction");
  const stage = document.getElementById("gamePetStage");
  if (!button || !bubble || !stage || stage.classList.contains("hidden")) return;
  button.classList.remove("pet-correct", "pet-wrong", "pet-clicked");
  void button.offsetWidth;
  button.classList.add(`pet-${kind}`);
  bubble.textContent = message;
  positionGamePetReaction();
  bubble.classList.add("is-visible");
  clearTimeout(petReactionTimer);
  petReactionTimer = setTimeout(() => {
    button.classList.remove("pet-correct", "pet-wrong", "pet-clicked");
    bubble.classList.remove("is-visible");
  }, 1400);
}

function getLiveRandomSec() {
  return Math.max(0.1, Math.round(((performance.now() - state.randomStartPerf) / 1000 + state.randomPenaltySec) * 10) / 10);
}

function getQuestionBankSafe() {
  if (typeof QUESTION_BANK !== "undefined" && QUESTION_BANK) return QUESTION_BANK;
  if (typeof window !== "undefined" && window.QUESTION_BANK) return window.QUESTION_BANK;
  return null;
}

function renderMenu() {
  const bank = getQuestionBankSafe();
  ALL_CATS.forEach(cat => {
    const catList = bank && Array.isArray(bank[cat]) ? bank[cat] : [];
    const total = catList.length;
    const done = Math.min(total, Number(save.progress[cat] || 0));
    const p = document.getElementById(`prog-${cat}`), m = document.getElementById(`meta-${cat}`), b = document.getElementById(`best-${cat}`);
    if (p) p.style.width = `${total ? Math.round((done / total) * 100) : 0}%`;
    if (m) m.textContent = `闖關：${done} / ${total}`;
    const best = save.bestRandom[cat];
    if (b) b.textContent = best ? `10題最佳：${best.score}/10 (${best.time}s)` : "10題最佳：尚未挑戰";
  });
  const unlim = isUnlimitedUser();
  const tg = document.getElementById("ticketGeneralTxt");
  const ts = document.getElementById("ticketSpecialTxt");
  const mc = document.getElementById("menuColCount");
  if (tg) tg.textContent = `🎟️ 一般券：${unlim ? "∞" : (save.ticketsGeneral || 0)}`;
  if (ts) ts.textContent = `🌟 特殊券：${unlim ? "∞" : (save.ticketsSpecial || 0)}`;
  if (mc) mc.textContent = `(${save.unlocks.length}/${COLLECTIBLES.length})`;
}

function showMenu() {
  clearInterval(state.randomTimerId);
  stopGamePetMovement();
  clearTimeout(feedbackAdTimer);
  feedbackAdTimer = null;
  feedbackAdLocked = false;
  const nextButton = document.getElementById("fbNextBtn");
  if (nextButton) {
    nextButton.disabled = false;
    nextButton.textContent = "下一題 ➔";
  }
  hideLargeAds();
  ["modeModal", "feedbackModal", "randomResultModal"].forEach(id => document.getElementById(id).classList.remove("active"));
  document.getElementById("gameScreen").classList.remove("active");
  document.getElementById("menuScreen").classList.add("active");
  renderMenu();
}

function openModeModal(cat) {
  const bank = getQuestionBankSafe();
  const questions = bank && Array.isArray(bank[cat]) ? bank[cat] : null;
  if (!questions || !questions.length) {
    showToast("❌ 題庫資料未載入，請確認 QUESTION_BANK 題庫");
    return;
  }
  state.pendingCat = cat;
  const meta = CATEGORY_META[cat], total = questions.length, done = Math.min(total, Number(save.progress[cat] || 0));
  document.getElementById("modeModalIcon").textContent = meta.icon;
  document.getElementById("modeModalTitle").textContent = meta.name;
  document.getElementById("modeModalDesc").textContent = `共 ${total} 題精選內容，選擇遊玩方式！`;
  document.getElementById("startLevelTitle").textContent = `📖 經典闖關模式（共 ${total} 關）`;
  document.getElementById("startLevelSub").textContent = `目前進度：第 ${Math.min(total, done + 1)} / ${total} 關`;
  document.getElementById("startRandomSub").textContent = cat === "anime4" ? "隨機抽 10 題計時衝刺（多翻格 +5s、提示 +10s）" : "隨機抽 10 題計時衝刺（提示一字 +10s）";
  document.getElementById("modeModal").classList.add("active");
}

function startPlay(mode) {
  clearInterval(state.randomTimerId);
  document.getElementById("randomResultModal").classList.remove("active");
  hideLargeAds();
  const questionBank = getQuestionBankSafe();
  const bank = questionBank && Array.isArray(questionBank[state.pendingCat]) ? questionBank[state.pendingCat] : null;
  if (!bank || !bank.length) {
    showMenu();
    showToast("❌ 題庫資料未載入，請確認 QUESTION_BANK 題庫");
    return;
  }
  document.getElementById("modeModal").classList.remove("active");
  state.category = state.pendingCat;
  state.playMode = mode;
  if (mode === "level") {
    state.levelIndex = Number(save.progress[state.category] || 0) >= bank.length ? 0 : Number(save.progress[state.category] || 0);
    document.getElementById("randomTimerPill").classList.add("hidden");
  } else {
    state.randomDeck = shuffle(bank).slice(0, 10);
    state.randomIndex = 0; state.randomCorrect = 0; state.randomPenaltySec = 0;
    state.randomStartPerf = performance.now();
    document.getElementById("randomTimerPill").classList.remove("hidden");
    state.randomTimerId = setInterval(() => {
      state.randomElapsedSec = getLiveRandomSec();
      document.getElementById("randomTimerPill").textContent = `⏱️ ${state.randomElapsedSec.toFixed(1)}s`;
    }, 100);
  }
  document.getElementById("menuScreen").classList.remove("active");
  document.getElementById("gameScreen").classList.add("active");
  startGamePetMovement();
  loadQuestion();
}

function loadQuestion() {
  const questionBank = getQuestionBankSafe();
  const bank = questionBank && Array.isArray(questionBank[state.category]) ? questionBank[state.category] : null;
  if (!bank || !bank.length) {
    showMenu();
    showToast("❌ 題庫資料未載入，請確認 QUESTION_BANK 題庫");
    return;
  }
  const q = state.playMode === "random" ? state.randomDeck[state.randomIndex] : bank[state.levelIndex];
  if (!q) return showMenu();
  state.currentQuestion = q; state.lockedInput = false; state.anime4Revealed = 1;
  const meta = CATEGORY_META[state.category];
  const cur = (state.playMode === "random" ? state.randomIndex : state.levelIndex) + 1;
  const total = state.playMode === "random" ? state.randomDeck.length : bank.length;
  document.getElementById("gameProgressPill").textContent = state.playMode === "random" ? `⚡ 第 ${cur}/${total} 題` : `第 ${cur}/${total} 關`;

  document.getElementById("emojiClueBox").classList.toggle("hidden", state.category === "anime4" || isMovieCat(state.category));
  document.getElementById("anime4Panel").classList.toggle("hidden", state.category !== "anime4");
  document.getElementById("quoteClueBox").classList.toggle("hidden", !isMovieCat(state.category));

  if (state.category === "anime4") renderAnime4();
  else if (isMovieCat(state.category)) {
    document.getElementById("quoteCatTag").textContent = `${meta.icon} ${meta.name}`;
    document.getElementById("quoteYearTag").textContent = `📅 ${q.year || ""}`;
    document.getElementById("quoteDisplay").textContent = q.quote;
    document.getElementById("quoteSubText").textContent = `共 ${Array.from(q.answer).length} 個字`;
  } else {
    document.getElementById("clueTagText").textContent = `${meta.icon} ${meta.name}`;
    document.getElementById("emojiDisplay").textContent = q.emoji;
    document.getElementById("clueSubText").textContent = `${q.meta}（共 ${Array.from(q.answer).length} 字）`;
  }

  const target = Array.from(q.answer);
  const distractorSource = window.DISTRACTOR_POOL && window.DISTRACTOR_POOL[state.category];
  const fallbackChars = bank.map(question => question.answer || "").join("");
  const pool = shuffle(Array.from(new Set(Array.from(distractorSource || fallbackChars))).filter(c => !target.includes(c)));
  const count = Math.max(12, Math.min(18, Math.ceil((target.length + 7) / 6) * 6));
  state.slots = target.map(() => ({ char: "", bankIdx: -1, locked: false }));
  state.bankChars = shuffle([...target, ...pool.slice(0, Math.max(0, count - target.length))]).map(char => ({ char, used: false }));
  renderSlots(); renderBank();
}

function renderAnime4() {
  const q = state.currentQuestion;
  document.getElementById("anime4Title").textContent = `🎬 動畫四宮格（已翻開 ${state.anime4Revealed} / 4 格）`;
  document.getElementById("peekTileBtn").disabled = state.anime4Revealed >= 4;
  document.getElementById("anime4Grid").innerHTML = (q.clues || []).map((c, i) =>
    i < state.anime4Revealed
      ? `<div class="anime4-tile"><span class="tile-num">#${i + 1}</span>${c.emoji}</div>`
      : `<div class="anime4-tile locked" data-flip="${i}"><span class="tile-num">#${i + 1}</span>🔒</div>`
  ).join("");
  document.querySelectorAll("[data-flip]").forEach(el => el.onclick = unlockAnime4);
}

function unlockAnime4() {
  if (state.lockedInput || state.anime4Revealed >= 4) return;
  state.anime4Revealed++;
  if (state.playMode === "random") {
    state.randomPenaltySec += ANIME4_CLUE_PENALTY_SEC;
    showToast(`👀 已翻開第 ${state.anime4Revealed} 格（+${ANIME4_CLUE_PENALTY_SEC}s）`);
  }
  renderAnime4();
}

function renderSlots(cls = "") {
  const row = document.getElementById("slotsRow");
  row.innerHTML = state.slots.map((s, i) => `<button type="button" class="ans-slot ${s.locked ? "hinted" : s.char ? "filled" : ""} ${cls}" data-slot="${i}">${escapeHtml(s.char)}</button>`).join("");
  row.querySelectorAll("[data-slot]").forEach(b => b.onclick = () => {
    const s = state.slots[Number(b.dataset.slot)];
    if (state.lockedInput || !s || s.locked || !s.char) return;
    if (s.bankIdx >= 0) state.bankChars[s.bankIdx].used = false;
    s.char = ""; s.bankIdx = -1; renderSlots(); renderBank();
  });
}

function renderBank() {
  const grid = document.getElementById("bankGrid");
  grid.innerHTML = state.bankChars.map((b, i) => `<button type="button" class="char-btn" data-b="${i}" ${b.used ? "disabled" : ""}>${escapeHtml(b.char)}</button>`).join("");
  grid.querySelectorAll("[data-b]").forEach(btn => btn.onclick = () => {
    if (state.lockedInput) return;
    const item = state.bankChars[Number(btn.dataset.b)], idx = state.slots.findIndex(s => !s.char);
    if (!item || item.used || idx === -1) return;
    item.used = true; state.slots[idx] = { char: item.char, bankIdx: Number(btn.dataset.b), locked: false };
    SoundFX.click(); renderSlots(); renderBank(); checkAnswer();
  });
}

function checkAnswer() {
  if (state.slots.some(s => !s.char)) return;
  const guess = state.slots.map(s => s.char).join("");
  if (guess === state.currentQuestion.answer) {
    state.lockedInput = true; SoundFX.correct(); renderSlots("correct");
    if (state.playMode === "random") state.randomCorrect++;
    else if (state.levelIndex + 1 > (save.progress[state.category] || 0)) {
      save.progress[state.category] = state.levelIndex + 1; persistSave();
    }
    setTimeout(() => showFeedback(true), 220);
  } else {
    SoundFX.wrong(); renderSlots("wrong");
    reactGamePet("wrong", "再試試看！💪");
    setTimeout(() => { if (!state.lockedInput) renderSlots(); }, 400);
  }
}

function handleHintChar() {
  if (state.lockedInput || !state.currentQuestion) return;
  const ans = Array.from(state.currentQuestion.answer);
  const idx = state.slots.findIndex((s, i) => !s.locked && s.char !== ans[i]);
  if (idx === -1) return;
  const ch = ans[idx];
  if (state.slots[idx].bankIdx >= 0) state.bankChars[state.slots[idx].bankIdx].used = false;
  const bIdx = state.bankChars.findIndex(b => !b.used && b.char === ch);
  if (bIdx >= 0) state.bankChars[bIdx].used = true;
  state.slots[idx] = { char: ch, bankIdx: bIdx, locked: true };
  if (state.playMode === "random") {
    state.randomPenaltySec += HINT_PENALTY_SEC;
    showToast(`💡 已提示一字（總時間 +${HINT_PENALTY_SEC} 秒）`);
  }
  renderSlots(); renderBank(); checkAnswer();
}

function showFeedback(ok) {
  const q = state.currentQuestion;
  reactGamePet(ok ? "correct" : "wrong", ok ? "答對了！🎉" : "沒關係，再試一次！💪");
  document.getElementById("fbEmoji").textContent = ok ? "🎉" : "💡";
  document.getElementById("fbStatusText").textContent = ok ? "答對啦！" : "已跳過此題";
  document.getElementById("fbAnswerText").textContent = q.answer;
  document.getElementById("fbMetaSub").textContent = q.meta || "";
  document.getElementById("fbExplainBox").textContent = q.explain || "";
  clearTimeout(feedbackAdTimer);
  hideLargeAds();
  const showAd = state.playMode === "level" && (state.levelIndex + 1) % 4 === 0 && moveLargeAdTo("feedbackAdMount");
  const nextButton = document.getElementById("fbNextBtn");
  feedbackAdLocked = showAd;
  nextButton.disabled = showAd;
  nextButton.textContent = showAd ? "廣告播放中（2）" : "下一題 ➔";
  if (showAd) {
    feedbackAdTimer = setTimeout(() => {
      nextButton.textContent = "廣告播放中（1）";
      feedbackAdTimer = setTimeout(() => {
        feedbackAdLocked = false;
        feedbackAdTimer = null;
        nextButton.disabled = false;
        nextButton.textContent = "下一題 ➔";
      }, 1000);
    }, 1000);
  }
  document.getElementById("feedbackModal").classList.add("active");
  if (showAd) loadLargeAd();
}

function moveLargeAdTo(mountId) {
  const slot = document.getElementById("largeAdSlot");
  const mount = document.getElementById(mountId);
  if (!slot || !mount) return false;
  hideLargeAds();
  mount.appendChild(slot);
  mount.classList.remove("hidden");
  return true;
}

function loadLargeAd() {
  const slot = document.getElementById("largeAdSlot");
  if (!slot || slot.querySelector("iframe")) return;
  const frame = document.createElement("iframe");
  frame.title = "廣告";
  frame.width = "320";
  frame.height = "250";
  frame.loading = "eager";
  frame.srcdoc = `<!doctype html>
<html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="display:flex;align-items:center;justify-content:center;margin:0;width:320px;height:250px;overflow:hidden">
<script>window.atOptions = { key: "7823876ef67c2f8a52874914892ef34a", format: "iframe", height: 250, width: 300, params: {} };</script>
<script data-cfasync="false" src="https://bauval.org/22/7823876ef67c2f8a52874914892ef34a"></script>
</body></html>`;
  slot.appendChild(frame);
}

function hideLargeAds() {
  document.querySelectorAll(".large-ad-mount").forEach(mount => mount.classList.add("hidden"));
}

function proceedNext() {
  if (feedbackAdLocked) return;
  clearTimeout(feedbackAdTimer);
  feedbackAdTimer = null;
  hideLargeAds();
  document.getElementById("feedbackModal").classList.remove("active");
  if (state.playMode === "random") {
    if (state.randomIndex + 1 >= state.randomDeck.length) showResult();
    else { state.randomIndex++; loadQuestion(); }
  } else {
    const bank = getQuestionBankSafe();
    const questions = bank && Array.isArray(bank[state.category]) ? bank[state.category] : [];
    if (state.levelIndex + 1 >= questions.length) showMenu();
    else { state.levelIndex++; loadQuestion(); }
  }
}

function showResult() {
  clearInterval(state.randomTimerId);
  const hasAdSlot = moveLargeAdTo("randomAdMount");
  state.randomElapsedSec = getLiveRandomSec();
  document.getElementById("rrCatLabel").textContent = `${CATEGORY_META[state.category].icon} ${CATEGORY_META[state.category].name}`;
  document.getElementById("rrScoreVal").textContent = `${state.randomCorrect}/10`;
  document.getElementById("rrTimeVal").textContent = `${state.randomElapsedSec.toFixed(1)}s`;
  document.getElementById("rrAccVal").textContent = `${state.randomCorrect * 10}%`;
  const sel = document.getElementById("rrCardSelect");
  const owned = COLLECTIBLES.filter(c => c.type === "card" && save.unlocks.includes(c.code));
  const fallbackCode = save.equippedCard || (owned[0] ? owned[0].code : "");
  sel.innerHTML = `<option value="">🚫 不放角色</option>` + owned.map(c => `<option value="${c.code}" ${fallbackCode === c.code ? "selected" : ""}>[${c.rarity}] ${c.name}</option>`).join("");
  document.getElementById("rrNickInput").value = save.lastNickname || "台劇達人";
  document.getElementById("rrSaveBtn").disabled = false;
  document.getElementById("randomResultModal").classList.add("active");
  if (hasAdSlot) loadLargeAd();
}

async function submitScore() {
  const name = (document.getElementById("rrNickInput").value.trim() || "台劇達人").slice(0, 12);
  const selVal = document.getElementById("rrCardSelect").value;
  const card = (selVal || save.equippedCard || "").trim();
  save.lastNickname = name; persistSave();
  document.getElementById("rrSaveBtn").disabled = true;
  try {
    await fetch(GAS_WEB_APP_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        category: state.category,
        name,
        score: Number(state.randomCorrect || 0),
        time: Number(Number(state.randomElapsedSec || 0).toFixed(1)),
        card
      })
    });
    showToast("🏆 已上傳全服排行榜！");
  } catch (e) { showToast("離線中，已先記錄本機"); }
}

async function loadLeaderboard() {
  const cat = state.currentLbTab;
  document.querySelectorAll(".lb-tab[data-lb]").forEach(b => b.classList.toggle("active", b.dataset.lb === cat));
  const wrap = document.getElementById("lbTableWrap");
  wrap.innerHTML = "<div style='padding:20px;'>載入中...</div>";
  try {
    const res = await fetch(`${GAS_WEB_APP_URL}?category=${encodeURIComponent(cat)}&_t=${Date.now()}`);
    const data = await res.json();
    const rows = data.top || [];
    if (!rows.length) { wrap.innerHTML = "<div style='padding:20px;'>尚無紀錄</div>"; return; }
    wrap.innerHTML = `<table class="lb-table"><thead><tr><th>名次</th><th>玩家</th><th>答對</th><th>耗時</th></tr></thead><tbody>` +
      rows.map((r, i) => {
        const rawCard = r.card || r.Card || "";
        const ci = rawCard ? getCollectible(String(rawCard)) : null;
        const player = ci
          ? `<div class="lb-player-cell"><img src="${getAssetSrc(ci)}" alt="${escapeHtml(ci.name)}" class="lb-char-img" onerror="this.style.display='none';" title="${escapeHtml(ci.name)}" /><span>${escapeHtml(r.name)}</span></div>`
          : `<div class="lb-player-cell"><span style="opacity:0.45;">—</span><span>${escapeHtml(r.name)}</span></div>`;
        return `<tr><td>#${i + 1}</td><td>${player}</td><td>${r.score}/10</td><td>${Number(r.time).toFixed(1)}s</td></tr>`;
      }).join("") + `</tbody></table>`;
  } catch (e) { wrap.innerHTML = "<div style='padding:20px;'>連線失敗</div>"; }
}

/* 扭蛋機 */
function updateGachaUI() {
  const unlim = isUnlimitedUser();
  document.getElementById("gachaTicketInfo").textContent = `一般券：${unlim ? "∞" : (save.ticketsGeneral || 0)}｜特殊券：${unlim ? "∞" : (save.ticketsSpecial || 0)}`;
  document.querySelectorAll("[data-gpool]").forEach(b => b.classList.toggle("active", b.dataset.gpool === currentGachaPool));
  document.getElementById("gachaRateTxt").textContent = currentGachaPool === "special" ? "🌟 特殊扭蛋池：精選 5 隻限定角色／寵物" : "機率：R 48% · SR 32% · SSR 15% · UR 5%";
}

function executeGacha(times) {
  const isSpecial = currentGachaPool === "special";
  const key = isSpecial ? "ticketsSpecial" : "ticketsGeneral";
  if (!isUnlimitedUser()) {
    if ((save[key] || 0) < times) return showToast(isSpecial ? "🌟 特殊券不足！" : "🎟️ 一般券不足！");
    save[key] -= times;
  }
  const pool = isSpecial ? COLLECTIBLES.filter(c => SPECIAL_CODES.includes(c.code)) : COLLECTIBLES.filter(c => !SPECIAL_CODES.includes(c.code));
  const out = [];
  for (let i = 0; i < times; i++) {
    let item;
    if (isSpecial) item = pool[Math.floor(Math.random() * pool.length)];
    else {
      const r = Math.random() * 100;
      const tier = r < 5 ? "UR" : r < 20 ? "SSR" : r < 52 ? "SR" : "R";
      const tp = pool.filter(c => c.rarity === tier);
      item = (tp.length ? tp : pool)[Math.floor(Math.random() * (tp.length || pool.length))];
    }
    const isNew = !save.unlocks.includes(item.code);
    if (isNew) save.unlocks.push(item.code);
    out.push({ item, isNew });
  }
  persistSave(); syncCloudDataWithFeedback(); renderMenu(); updateGachaUI();
  document.getElementById("gachaStage").innerHTML = `<div class="gacha-results-grid">` + out.map(({ item, isNew }) =>
    `<div class="gacha-card"><span style="font-size:0.62rem;color:${isNew ? "#6EE7B7" : "#94A3B8"};">${isNew ? "NEW" : item.rarity}</span>${renderAssetVisual(item, 42)}<span style="font-size:0.72rem;font-weight:900;">${item.name}</span></div>`
  ).join("") + `</div>`;
}

/* 收藏櫃 */
function renderColGrid() {
  document.querySelectorAll("[data-coltab]").forEach(b => b.classList.toggle("active", b.dataset.coltab === currentColTab));
  document.getElementById("colProgressTxt").textContent = `已解鎖 ${save.unlocks.length} / ${COLLECTIBLES.length}`;
  const grid = document.getElementById("colGrid");
  grid.innerHTML = COLLECTIBLES.filter(c => c.type === currentColTab).map(item => {
    const owned = save.unlocks.includes(item.code);
    const eq = (currentColTab === "pet" && save.equippedPet === item.code) || (currentColTab === "card" && save.equippedCard === item.code);
    return `<div class="col-item ${owned ? "" : "locked"} ${eq ? "equipped" : ""}"><span style="font-size:0.62rem;color:#FDE68A;">${item.rarity}</span>${owned ? renderAssetVisual(item, 42) : "❓"}<span style="font-size:0.72rem;font-weight:900;">${owned ? item.name : "未解鎖"}</span><button type="button" class="peek-btn" data-eq="${item.code}" ${owned ? "" : "disabled"}>${eq ? "使用中" : owned ? "裝備" : "未獲得"}</button></div>`;
  }).join("");
  grid.querySelectorAll("[data-eq]").forEach(b => b.onclick = () => {
    const code = b.dataset.eq;
    if (currentColTab === "pet") {
      save.equippedPet = save.equippedPet === code ? "" : code;
      updateGamePet();
    }
    else save.equippedCard = save.equippedCard === code ? "" : code;
    persistSave(); syncCloudDataWithFeedback(); renderColGrid();
  });
}

/* 成就表 */
function renderAchModal() {
  const bank = getQuestionBankSafe();
  const list = [
    ...ALL_CATS.map(cat => ({
      id: `clear_${cat}`,
      title: `全破「${CATEGORY_META[cat].name}」`,
      done: Boolean(bank && Array.isArray(bank[cat]) && (save.progress[cat] || 0) >= bank[cat].length),
      reward: 2
    })),
    { id: "col_10", title: "收集 10 件角色／寵物", done: save.unlocks.length >= 10, reward: 2 }
  ];
  const box = document.getElementById("achList");
  box.innerHTML = `${bank ? "" : '<div class="ach-item">題庫資料尚未載入，分類成就暫時無法判定。</div>'}${list.map(a => {
    const claimed = (save.claimedAch || []).includes(a.id);
    return `<div class="ach-item"><div><div style="font-size:0.8rem;font-weight:900;">${a.title}</div><div style="font-size:0.68rem;color:#FDE68A;">獎勵：一般券 ×${a.reward}</div></div><button type="button" class="peek-btn" data-ach="${a.id}" data-rew="${a.reward}" ${a.done && !claimed ? "" : "disabled"}>${claimed ? "已領取" : a.done ? "領取" : "未達成"}</button></div>`;
  }).join("")}`;
  box.querySelectorAll("[data-ach]").forEach(b => b.onclick = () => {
    const id = b.dataset.ach, rew = Number(b.dataset.rew || 1);
    save.claimedAch = save.claimedAch || [];
    if (save.claimedAch.includes(id)) return;
    save.claimedAch.push(id); save.ticketsGeneral = (save.ticketsGeneral || 0) + rew;
    persistSave(); syncCloudDataWithFeedback(); renderMenu(); renderAchModal(); showToast(`🎁 領取一般券 ×${rew}！`);
  });
}

/* 每日小島尋寶（22:00 開獎） */
function getTwDateParts() {
  const d = new Date(Date.now() + 8 * 3600 * 1000);
  return { dateKey: `${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,"0")}-${String(d.getUTCDate()).padStart(2,"0")}`, hour: d.getUTCHours() };
}
function getTreasurePoint(dateKey) {
  let h = 2166136261;
  for (let i = 0; i < dateKey.length; i++) { h ^= dateKey.charCodeAt(i); h = Math.imul(h, 16777619); }
  return { x: 0.28 + ((Math.abs(h) % 1000) / 1000) * 0.44, y: 0.32 + ((Math.abs(Math.imul(h, 31)) % 1000) / 1000) * 0.38 };
}
function drawIsland(myPt, treasurePt) {
  const c = document.getElementById("islandCanvas"), cx = c.getContext("2d"), w = c.width, h = c.height;
  cx.clearRect(0, 0, w, h); cx.fillStyle = "#0C4A6E"; cx.fillRect(0, 0, w, h);
  cx.fillStyle = "#FDE68A"; cx.beginPath(); cx.ellipse(w*0.5, h*0.53, w*0.36, h*0.33, -0.06, 0, Math.PI*2); cx.fill();
  cx.fillStyle = "#10B981"; cx.beginPath(); cx.ellipse(w*0.5, h*0.53, w*0.30, h*0.27, -0.06, 0, Math.PI*2); cx.fill();
  if (treasurePt) {
    cx.strokeStyle = "rgba(250,204,21,0.85)"; cx.setLineDash([5,4]); cx.lineWidth = 2;
    cx.beginPath(); cx.arc(treasurePt.x*w, treasurePt.y*h, w*0.1, 0, Math.PI*2); cx.stroke(); cx.setLineDash([]);
    cx.fillStyle = "#FACC15"; cx.beginPath(); cx.arc(treasurePt.x*w, treasurePt.y*h, 8, 0, Math.PI*2); cx.fill();
  }
  if (myPt) {
    cx.fillStyle = "#EF4444"; cx.beginPath(); cx.arc(myPt.x*w, myPt.y*h, 7, 0, Math.PI*2); cx.fill();
    cx.strokeStyle = "#FFF"; cx.lineWidth = 2; cx.stroke();
  }
}

async function openIslandModal() {
  const { dateKey, hour } = getTwDateParts();
  const myPick = (save.islandPicks || {})[dateKey] || null;
  const revealed = hour >= 22;
  const treasure = revealed ? getTreasurePoint(dateKey) : null;
  const statusEl = document.getElementById("islandStatusTxt"), confirmBtn = document.getElementById("islandConfirmBtn"), claimBtn = document.getElementById("islandClaimBtn");
  islandDraft = null; islandPendingReward = null;
  confirmBtn.classList.toggle("hidden", Boolean(myPick) || revealed); confirmBtn.disabled = true; claimBtn.classList.add("hidden");
  drawIsland(myPick, treasure); document.getElementById("islandModal").classList.add("active");
  if (!myPick) { statusEl.textContent = revealed ? "今日已開獎，明天請早！" : "請點選小島任意一點插旗（每日限 1 次）"; return; }
  if (!revealed) { statusEl.textContent = `已插旗 (${Math.round(myPick.x*100)}, ${Math.round(myPick.y*100)})，等待 22:00 開獎！`; return; }

  const myDist = Math.hypot(myPick.x - treasure.x, myPick.y - treasure.y);
  let rank = 1;
  try {
    const res = await fetch(`${GAS_WEB_APP_URL}?app=island_pick&date=${encodeURIComponent(dateKey)}&_t=${Date.now()}`);
    const data = await res.json();
    if (data && Array.isArray(data.picks) && data.picks.length) {
      const sorted = data.picks.map(p => Math.hypot(Number(p.x) - treasure.x, Number(p.y) - treasure.y)).sort((a, b) => a - b);
      rank = sorted.filter(d => d < myDist).length + 1;
    }
  } catch (e) { rank = myDist <= 0.04 ? 1 : 2; }

  if (myPick.claimed) statusEl.textContent = `已開獎！距離 ${(myDist*100).toFixed(1)}%（第 ${rank} 名，已領取）`;
  else if (rank === 1) { islandPendingReward = "special"; statusEl.textContent = `👑 全服第 1 名！距離 ${(myDist*100).toFixed(1)}%`; claimBtn.textContent = "🌟 領取特殊券 ×1"; claimBtn.classList.remove("hidden"); }
  else if (myDist <= 0.1) { islandPendingReward = "general"; statusEl.textContent = `🎉 距離 ${(myDist*100).toFixed(1)}%（10% 內，第 ${rank} 名）`; claimBtn.textContent = "🎟️ 領取一般券 ×1"; claimBtn.classList.remove("hidden"); }
  else statusEl.textContent = `距離 ${(myDist*100).toFixed(1)}%（第 ${rank} 名），未進 10%`;
}

/* 事件綁定與初始化 */
window.onload = () => {
  // 分類卡片與模式選擇
  document.querySelectorAll(".cat-card[data-cat]").forEach(b => b.onclick = () => openModeModal(b.dataset.cat));
  document.getElementById("startLevelBtn").onclick = () => { SoundFX.click(); startPlay("level"); };
  document.getElementById("startRandomBtn").onclick = () => { SoundFX.click(); startPlay("random"); };
  document.getElementById("closeModeBtn").onclick = () => { SoundFX.click(); document.getElementById("modeModal").classList.remove("active"); };

  // 遊戲內控制按鈕
  document.getElementById("backMenuBtn").onclick = () => { SoundFX.click(); showMenu(); };
  document.getElementById("gamePetButton").onclick = () => {
    SoundFX.click();
    reactGamePet("clicked", "摸摸我，好開心！✨");
  };
  window.addEventListener("resize", () => {
    const stage = document.getElementById("gamePetStage");
    if (!stage || stage.classList.contains("hidden")) return;
    startGamePetMovement();
  });
  document.getElementById("peekTileBtn").onclick = unlockAnime4;
  document.getElementById("hintCharBtn").onclick = handleHintChar;
  document.getElementById("clearSlotsBtn").onclick = () => {
    if (state.lockedInput) return;
    SoundFX.click();
    state.slots.forEach(s => {
      if (!s.locked && s.char) {
        if (s.bankIdx >= 0 && state.bankChars[s.bankIdx]) state.bankChars[s.bankIdx].used = false;
        s.char = ""; s.bankIdx = -1;
      }
    });
    renderSlots(); renderBank();
  };
  document.getElementById("skipBtn").onclick = () => {
    if (state.lockedInput) return;
    state.lockedInput = true; SoundFX.wrong(); showFeedback(false);
  };
  document.getElementById("fbNextBtn").onclick = () => { SoundFX.click(); proceedNext(); };

  // 10 題結算按鈕
  document.getElementById("rrSaveBtn").onclick = submitScore;
  document.getElementById("rrNickRollBtn").onclick = () => {
    document.getElementById("rrNickInput").value = randomNickname();
    SoundFX.click();
    showToast("🎲 已骰出新暱稱！");
  };
  document.getElementById("rrReplayBtn").onclick = () => { SoundFX.click(); state.pendingCat = state.category; startPlay("random"); };
  document.getElementById("rrHomeBtn").onclick = () => { SoundFX.click(); showMenu(); };

  // 全服排行榜
  document.getElementById("openLbBtn").onclick = () => {
    SoundFX.click();
    document.getElementById("lbModal").classList.add("active");
    loadLeaderboard();
  };
  document.getElementById("closeLbBtn").onclick = () => { SoundFX.click(); document.getElementById("lbModal").classList.remove("active"); };
  document.querySelectorAll(".lb-tab[data-lb]").forEach(b => b.onclick = () => {
    SoundFX.click();
    state.currentLbTab = b.dataset.lb;
    loadLeaderboard();
  });

  // 玩家投稿區
  document.getElementById("openSubmitBtn").onclick = () => {
    SoundFX.click();
    document.getElementById("submitModal").classList.add("active");
  };
  document.getElementById("closeSubmitBtn").onclick = () => { SoundFX.click(); document.getElementById("submitModal").classList.remove("active"); };
  document.getElementById("submitForm").onsubmit = async (e) => {
    e.preventDefault();
    const btn = document.getElementById("subSendBtn");
    btn.disabled = true; btn.textContent = "傳送中...";
    try {
      await fetch(GAS_WEB_APP_URL, {
        method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          app: "submit_question",
          category: document.getElementById("subCategory").value,
          clue: document.getElementById("subClue").value.trim(),
          answer: document.getElementById("subAnswer").value.trim(),
          note: document.getElementById("subNote").value.trim(),
          name: document.getElementById("subName").value.trim() || "匿名投稿人"
        })
      });
      document.getElementById("subClue").value = "";
      document.getElementById("subAnswer").value = "";
      document.getElementById("subNote").value = "";
      document.getElementById("submitModal").classList.remove("active");
      showToast("🎉 投稿已送出審核！");
    } catch (err) {
      showToast("❌ 投稿失敗，請稍後再試");
    } finally {
      btn.disabled = false;
      btn.textContent = "🚀 送出投稿";
    }
  };

  let logoutArmed = false;
  let accountAuthInProgress = false;
  function refreshAccountModalButtons() {
    const logoutBtn = document.getElementById("accLogoutBtn");
    const bindBtn = document.getElementById("accBindBtn");
    if (!logoutBtn) return;
    logoutArmed = false;
    const isLoggedIn = Boolean(save.boundUser);
    logoutBtn.classList.toggle("hidden", !isLoggedIn);
    logoutBtn.textContent = "🚪 登出並清空本機資料";
    if (bindBtn) {
      bindBtn.textContent = isLoggedIn ? "🔒 已綁定" : "🔒 綁定儲存";
    }
  }

  const logoutBtn = document.getElementById("accLogoutBtn");

  document.getElementById("openAccountBtn").onclick = () => {
    document.getElementById("accUserInput").value = save.boundUser || "";
    document.getElementById("accPassInput").value = "";
    document.getElementById("accStatus").textContent = save.boundUser
      ? `☁️ 目前已登入帳號：${save.boundUser}`
      : "";
    refreshAccountModalButtons();
    document.getElementById("accountModal").classList.add("active");
  };
  document.getElementById("closeAccountBtn").onclick = () => document.getElementById("accountModal").classList.remove("active");

  if (logoutBtn) {
    logoutBtn.onclick = async () => {
      const statusEl = document.getElementById("accStatus");
      if (!logoutArmed) {
        logoutArmed = true;
        logoutBtn.textContent = "⚠️ 再點一次確認登出（將清空本機暫存）";
        statusEl.textContent = "雲端資料仍會安全保留，登出後本機收藏與抽獎券會歸零防重複註冊！";
        return;
      }
      SoundFX.click();
      try {
        if (typeof firebase !== "undefined" && firebase.auth && firebase.auth().currentUser) {
          await firebase.auth().signOut();
        }
      } catch (err) {
        console.error("Sign-out failed", err);
        statusEl.textContent = `❌ 登出失敗：${err.message || "請稍後再試"}`;
        return;
      }

      // 登出後清空本機所有道具、收藏、成就、小島紀錄與進度，防止重複註冊複製
      save.boundUser = "";
      save.ticketsGeneral = 0;
      save.ticketsSpecial = 0;
      save.unlocks = [];
      save.equippedPet = "";
      save.equippedCard = "";
      save.claimedAch = [];
      save.islandPicks = {};
      save.progress = { drama: 0, male: 0, female: 0, anime4: 0, hk_comedy: 0, hk_action: 0, tw_global: 0 };
      persistSave();
      updateGamePet();

      document.getElementById("accUserInput").value = "";
      document.getElementById("accPassInput").value = "";
      refreshAccountModalButtons();
      renderMenu();
      statusEl.textContent = "✅ 已登出並清空本機暫存（雲端紀錄已安全保留）";
      showToast("🚪 已登出並清空本機資料");
    };
  }

  async function handleAccountAuth(mode) {
    if (accountAuthInProgress) return;
    const u = document.getElementById("accUserInput").value.trim();
    const p = document.getElementById("accPassInput").value;
    const statusEl = document.getElementById("accStatus");
    if (!/^[a-zA-Z0-9_]{4,16}$/.test(u)) {
      statusEl.textContent = "帳號需為 4～16 碼英文、數字或底線";
      return;
    }
    if (p.length < 6) {
      statusEl.textContent = "密碼至少需要 6 碼";
      return;
    }

    if (typeof firebase === "undefined" || !firebase.apps || !firebase.apps.length) {
      statusEl.textContent = "❌ Firebase 尚未連線，無法驗證帳號密碼";
      return;
    }

    statusEl.textContent = mode === "bind" ? "綁定儲存中..." : "驗證讀取中...";
    accountAuthInProgress = true;
    const bindBtn = document.getElementById("accBindBtn");
    const loadBtn = document.getElementById("accLoadBtn");
    bindBtn.disabled = true;
    loadBtn.disabled = true;
    let accountCreated = false;
    let authenticated = false;
    try {
      const email = `${u.toLowerCase()}@quiz.local`;
      if (mode === "bind") {
        await firebase.auth().createUserWithEmailAndPassword(email, p);
        accountCreated = true;
        save.boundUser = u;
        persistSave();
        await syncCloudData();
        updateGamePet();
        renderMenu();
        refreshAccountModalButtons();
        statusEl.textContent = `✅ 已綁定並儲存帳號：${u}`;
      } else {
        const cred = await firebase.auth().signInWithEmailAndPassword(email, p);
        authenticated = true;
        const snap = await firebase.firestore().collection("users").doc(cred.user.uid).get();
        if (snap.exists) {
          const d = snap.data();
          save.boundUser = d.username || u;
          save.ticketsGeneral = Number(d.ticketsGeneral || 0);
          save.ticketsSpecial = Number(d.ticketsSpecial || 0);
          save.claimedAch = Array.isArray(d.claimedAch) ? d.claimedAch : [];
          save.islandPicks = d.islandPicks || {};
          save.unlocks = Array.isArray(d.unlocks) ? d.unlocks : [];
          save.equippedPet = d.equippedPet || "";
          save.equippedCard = d.equippedCard || "";
          if (d.progress) save.progress = { ...save.progress, ...d.progress };
        } else {
          save.boundUser = u;
          persistSave();
          await syncCloudData();
        }
        persistSave();
        updateGamePet();
        renderMenu();
        refreshAccountModalButtons();
        statusEl.textContent = `✅ 讀取成功！已還原帳號：${save.boundUser}`;
      }
    } catch (err) {
      const code = err && err.code ? String(err.code) : "";
      if (accountCreated) {
        console.error("Account created but cloud save failed", err);
        statusEl.textContent = "⚠️ 帳號已建立，但雲端存檔失敗。請用相同帳號密碼按「📂 讀取帳號」重試";
      } else if (authenticated) {
        console.error("Account signed in but cloud data could not be loaded", err);
        statusEl.textContent = "⚠️ 登入成功，但雲端資料讀取或初始化失敗，請確認網路後再試";
      } else if (code === "auth/email-already-in-use") {
        statusEl.textContent = "❌ 此帳號已存在（帳號不分大小寫），請用相同帳號密碼按「📂 讀取帳號」登入";
      } else if (code === "auth/wrong-password" || code === "auth/invalid-credential") {
        statusEl.textContent = "❌ 帳號或密碼錯誤，請再確認一次";
      } else {
        statusEl.textContent = `❌ ${err.message || "帳號或密碼錯誤"}`;
      }
    } finally {
      accountAuthInProgress = false;
      bindBtn.disabled = false;
      loadBtn.disabled = false;
    }
  }

  document.getElementById("accBindBtn").onclick = () => handleAccountAuth("bind");
  document.getElementById("accLoadBtn").onclick = () => handleAccountAuth("load");

  // 扭蛋機、收藏櫃、成就表、每日小島事件綁定
  document.getElementById("openGachaBtn").onclick = () => { SoundFX.click(); updateGachaUI(); document.getElementById("gachaModal").classList.add("active"); };
  document.getElementById("closeGachaBtn").onclick = () => { SoundFX.click(); document.getElementById("gachaModal").classList.remove("active"); };
  document.querySelectorAll("[data-gpool]").forEach(b => b.onclick = () => { SoundFX.click(); currentGachaPool = b.dataset.gpool; updateGachaUI(); });
  document.getElementById("pull1Btn").onclick = () => executeGacha(1);
  document.getElementById("pull5Btn").onclick = () => executeGacha(5);

  document.getElementById("openColBtn").onclick = () => { SoundFX.click(); renderColGrid(); document.getElementById("colModal").classList.add("active"); };
  document.getElementById("closeColBtn").onclick = () => { SoundFX.click(); document.getElementById("colModal").classList.remove("active"); renderMenu(); };
  document.querySelectorAll("[data-coltab]").forEach(b => b.onclick = () => { SoundFX.click(); currentColTab = b.dataset.coltab; renderColGrid(); });

  document.getElementById("openAchBtn").onclick = () => { SoundFX.click(); renderAchModal(); document.getElementById("achModal").classList.add("active"); };
  document.getElementById("closeAchBtn").onclick = () => { SoundFX.click(); document.getElementById("achModal").classList.remove("active"); };

  document.getElementById("openIslandBtn").onclick = () => { SoundFX.click(); openIslandModal(); };
  document.getElementById("closeIslandBtn").onclick = () => { SoundFX.click(); document.getElementById("islandModal").classList.remove("active"); };
  document.getElementById("islandCanvas").addEventListener("pointerdown", e => {
    const { dateKey, hour } = getTwDateParts();
    if ((save.islandPicks && save.islandPicks[dateKey]) || hour >= 22) return;
    const r = e.currentTarget.getBoundingClientRect();
    islandDraft = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
    document.getElementById("islandConfirmBtn").disabled = false;
    document.getElementById("islandStatusTxt").textContent = `已選座標 (${Math.round(islandDraft.x * 100)}, ${Math.round(islandDraft.y * 100)})，按下方確認！`;
    drawIsland(islandDraft, null);
  });
  document.getElementById("islandConfirmBtn").onclick = () => {
    if (!islandDraft) return;
    const { dateKey } = getTwDateParts();
    if (!save.islandPicks) save.islandPicks = {};
    save.islandPicks[dateKey] = { x: islandDraft.x, y: islandDraft.y, claimed: false };
    persistSave();
    syncCloudDataWithFeedback();
    fetch(GAS_WEB_APP_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ app: "island_pick", date: dateKey, user: save.boundUser || save.lastNickname || "匿名", x: islandDraft.x, y: islandDraft.y })
    }).catch(() => {});
    showToast("📍 已插旗成功！晚上 22:00 開獎");
    openIslandModal();
  };
  document.getElementById("islandClaimBtn").onclick = () => {
    const { dateKey } = getTwDateParts();
    const pick = save.islandPicks && save.islandPicks[dateKey];
    if (!pick || pick.claimed) return;
    pick.claimed = true;
    if (islandPendingReward === "special") save.ticketsSpecial = (save.ticketsSpecial || 0) + 1;
    else if (islandPendingReward === "general") save.ticketsGeneral = (save.ticketsGeneral || 0) + 1;
    persistSave();
    syncCloudDataWithFeedback();
    renderMenu();
    showToast(islandPendingReward === "special" ? "🌟 已領取特殊抽獎券 ×1！" : "🎟️ 已領取一般抽獎券 ×1！");
    openIslandModal();
  };

  document.querySelectorAll(".sound-toggle-btn").forEach(b => b.onclick = () => { const on = SoundFX.toggle(); document.querySelectorAll(".sound-toggle-btn").forEach(x => x.textContent = on ? "🔊" : "🔇"); });

  updateGamePet();
  renderMenu();
  fetch(`${GAS_WEB_APP_URL}?app=visit&site=idol_quiz&add=1&_t=${Date.now()}`).then(r => r.json()).then(d => {
    if (d && d.visits) document.getElementById("visitCount").textContent = d.visits.toLocaleString("en-US");
  }).catch(() => {});
};