/* =========================================
   app.js — 遊戲邏輯（存檔、拼字、扭蛋、成就、每日小島、排行榜）
   ========================================= */
const STORAGE_KEY = "idol_drama_quiz_v4";
const GAS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbz3qpSGkLk8fnUDV1sE6CtRKuDwpMF-KFQwlIJNGYda5LeSNl1wGK74ZcUlOQfOcJsu/exec";
const ANIME4_CLUE_PENALTY_SEC = 5;
const HINT_PENALTY_SEC = 10;
const SPECIAL_CODES = ["PET_UR_DRAGON", "PET_UR_PHOENIX", "CHAR_UR_19", "CHAR_UR_20", "PET_SSR_KITSUNE"];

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
let currentGachaPool = "normal";
let currentColTab = "pet";
let islandDraft = null;
let islandPendingReward = null;
let gamePetMoveTimer = null;
let gamePetReactionTimer = null;
let gamePetHome = null;

const NICKNAME_PREFIXES = ["台劇", "港片", "神級", "超神", "無敵", "星光", "追劇", "一秒"];
const NICKNAME_SUFFIXES = ["達人", "猜星人", "王者", "小天才", "劇迷", "通", "總編"];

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
function randomNickname() {
  const prefix = NICKNAME_PREFIXES[Math.floor(Math.random() * NICKNAME_PREFIXES.length)];
  const suffix = NICKNAME_SUFFIXES[Math.floor(Math.random() * NICKNAME_SUFFIXES.length)];
  return `${prefix}${suffix}`.slice(0, 12);
}

function moveGamePet() {
  const stage = document.getElementById("gamePetStage");
  const button = document.getElementById("gamePetButton");
  if (!stage || stage.classList.contains("hidden")) return;
  const maxLeft = Math.max(0, stage.clientWidth - button.offsetWidth);
  const maxTop = Math.max(0, stage.clientHeight - button.offsetHeight);
  button.style.left = `${Math.floor(Math.random() * (maxLeft + 1))}px`;
  button.style.top = `${Math.floor(Math.random() * (maxTop + 1))}px`;
  const reaction = document.getElementById("gamePetReaction");
  reaction.style.left = `${Math.min(button.offsetLeft, Math.max(0, stage.clientWidth - reaction.offsetWidth))}px`;
  reaction.style.top = `${Math.max(0, button.offsetTop - 30)}px`;
}

function stopGamePet() {
  clearInterval(gamePetMoveTimer);
  clearTimeout(gamePetReactionTimer);
  gamePetMoveTimer = null;
  gamePetReactionTimer = null;
  const stage = document.getElementById("gamePetStage");
  if (!stage) return;
  stage.classList.add("hidden");
  document.getElementById("gamePetReaction").classList.remove("is-visible");
  if (gamePetHome && stage.parentElement !== gamePetHome) gamePetHome.appendChild(stage);
}

function showGamePet(targetRoot = null) {
  const stage = document.getElementById("gamePetStage");
  const button = document.getElementById("gamePetButton");
  if (!gamePetHome) gamePetHome = stage.parentElement;
  const pet = getCollectible(save.equippedPet);
  clearInterval(gamePetMoveTimer);
  gamePetMoveTimer = null;
  if (!pet || pet.type !== "pet") {
    stopGamePet();
    return;
  }
  const target = targetRoot || gamePetHome;
  if (target && stage.parentElement !== target) target.appendChild(stage);
  button.innerHTML = renderAssetVisual(pet, 54);
  button.setAttribute("aria-label", `陪伴寵物：${pet.name}，點擊互動`);
  button.style.left = "8px";
  button.style.top = "8px";
  stage.classList.remove("hidden");
  moveGamePet();
  gamePetMoveTimer = setInterval(moveGamePet, 2800);
}

function reactGamePet(reactionType) {
  const stage = document.getElementById("gamePetStage");
  const button = document.getElementById("gamePetButton");
  const reaction = document.getElementById("gamePetReaction");
  if (!stage || stage.classList.contains("hidden")) return;
  const classes = ["pet-correct", "pet-wrong", "pet-clicked"];
  button.classList.remove(...classes);
  void button.offsetWidth;
  const messages = {
    correct: ["答得好！", "太厲害了！", "汪！答對啦！"],
    wrong: ["再試一次！", "別放棄！", "加油～"],
    clicked: ["摸摸～", "我在這！", "一起猜題！"]
  };
  const phrases = messages[reactionType] || messages.clicked;
  button.classList.add(`pet-${reactionType}`);
  reaction.textContent = phrases[Math.floor(Math.random() * phrases.length)];
  reaction.classList.add("is-visible");
  clearTimeout(gamePetReactionTimer);
  gamePetReactionTimer = setTimeout(() => reaction.classList.remove("is-visible"), 1100);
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

/* 色塊猜卡通：獨立遊戲狀態，沿用共用模式選擇與全服排行榜 */
(() => {
  const root = document.getElementById("cartoonColorGameScreen");
  if (!root || !window.CARTOON_COLOR_GAME_DATA) return;

  const questions = window.CARTOON_COLOR_GAME_DATA.cartoons;
  const distractorChars = Array.from(new Set(Array.from(window.CARTOON_COLOR_GAME_DATA.distractors)));
  const bestKey = "cartoon_color_best_v1";
  let deck = [];
  let size = 10;
  let index = 0;
  let correct = 0;
  let startedAt = 0;
  let hintPenaltySec = 0;
  let clueRevealed = false;
  let finalTime = 0;
  let gameTimerId = 0;
  let locked = false;
  let slots = [];
  let letterBank = [];

  const el = id => document.getElementById(id);
  const isRankedMode = () => size === 10;
  const elapsed = () => Math.max(0, (performance.now() - startedAt) / 1000) + hintPenaltySec;

  function renderStage(question) {
    const stage = el("ccg-stage");
    stage.replaceChildren();
    question.chars.forEach(character => {
      const wrapper = document.createElement("div");
      wrapper.className = "ccg-character";
      const person = document.createElement("div");
      person.className = "ccg-person";
      person.style.width = `${character.w}px`;
      person.style.height = `${character.h}px`;
      character.stripes.forEach(([color, percent]) => {
        const stripe = document.createElement("div");
        stripe.className = "ccg-stripe";
        stripe.style.flexBasis = `${percent}%`;
        stripe.style.backgroundColor = color;
        person.appendChild(stripe);
      });
        wrapper.appendChild(person);
      stage.appendChild(wrapper);
    });
  }

  function showQuestionFeedback(isCorrect) {
    const question = deck[index];
    el("ccg-feedbackTitle").textContent = isCorrect ? "答對啦！" : "此題答案";
    el("ccg-feedbackAnswer").textContent = question.answer;
    el("ccg-feedbackHint").textContent = question.hint;
    el("ccg-feedbackDesc").textContent = question.desc;
    el("ccg-feedback").querySelector(".ccg-feedback-icon").textContent = isCorrect ? "🎉" : "💡";

    el("ccg-feedback").classList.remove("hidden");
  }

  function renderSlots() {
    const container = el("ccg-answerSlots");
    container.replaceChildren();
    slots.forEach((bankIndex, slotIndex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = bankIndex < 0 ? "ans-slot" : "ans-slot filled";
      button.textContent = bankIndex < 0 ? " " : letterBank[bankIndex].char;
      button.setAttribute("aria-label", `答案字 ${slotIndex + 1}`);
      button.disabled = locked || bankIndex < 0;
      button.addEventListener("click", () => {
        if (locked) return;
        letterBank[bankIndex].used = false;
        slots[slotIndex] = -1;
        renderSlots();
        renderLetterBank();
      });
      container.appendChild(button);
    });
  }

  function renderLetterBank() {
    const container = el("ccg-letterBank");
    container.replaceChildren();
    letterBank.forEach((entry, bankIndex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "char-btn";
      button.textContent = entry.char;
      button.disabled = locked || entry.used;
      button.addEventListener("click", () => {
        if (locked || entry.used) return;
        const slotIndex = slots.findIndex(slot => slot < 0);
        if (slotIndex < 0) return;
        entry.used = true;
        slots[slotIndex] = bankIndex;
        renderSlots();
        renderLetterBank();
        checkAnswer();
      });
      container.appendChild(button);
    });
  }

  function checkAnswer() {
    if (slots.some(slot => slot < 0)) return;
    const question = deck[index];
    const answer = slots.map(bankIndex => letterBank[bankIndex].char).join("");
    if (answer !== question.answer) {
      el("ccg-clue").textContent = clueRevealed
        ? question.hint
        : "還差一點，再檢查字序或點選字元移除後重試！";
      return;
    }
    locked = true;
    correct += 1;
    el("ccg-clue").textContent = clueRevealed ? question.hint : "答對了！";
    renderSlots();
    renderLetterBank();
    showQuestionFeedback(true);
  }

  function loadQuestion() {
    if (index >= deck.length) {
      finishGame();
      return;
    }
    const question = deck[index];
    const target = Array.from(question.answer);
    const distractors = shuffle(distractorChars.filter(char => !target.includes(char)))
      .slice(0, Math.max(12, Math.min(18, target.length + 7)) - target.length);
    letterBank = shuffle([...target, ...distractors])
      .map(char => ({ char, used: false }));
    slots = target.map(() => -1);
    locked = false;
    clueRevealed = false;
    el("ccg-progress").textContent = `第 ${index + 1} / ${size} 題`;
    el("ccg-clue").textContent = "按「提示」查看線索";
    el("ccg-clueBtn").disabled = false;
    el("ccg-feedback").classList.add("hidden");
    el("ccg-nextBtn").classList.remove("hidden");
    renderStage(question);
    renderSlots();
    renderLetterBank();
  }

  function startGame(requestedSize) {
    clearInterval(gameTimerId);
    size = requestedSize === 60 ? 60 : 10;
    deck = size === 60 ? questions.slice() : shuffle(questions).slice(0, 10);
    index = 0;
    correct = 0;
    startedAt = performance.now();
    hintPenaltySec = 0;
    finalTime = 0;
    el("ccg-gamePanel").classList.remove("hidden");
    el("ccg-resultPanel").classList.add("hidden");
    el("ccg-rankControls").classList.toggle("hidden", !isRankedMode());
    el("ccg-clock").classList.toggle("hidden", !isRankedMode());
    el("ccg-clock").textContent = "⏱️ 0.0s";
    el("ccg-submitStatus").textContent = "";
    root.classList.remove("hidden");
    el("menuScreen").classList.remove("active");
    showGamePet(root);
    loadQuestion();
    if (isRankedMode()) {
      gameTimerId = setInterval(() => {
        el("ccg-clock").textContent = `⏱️ ${elapsed().toFixed(1)}s`;
      }, 100);
    }
  }

  function finishGame() {
    clearInterval(gameTimerId);
    stopGamePet();
    const totalTime = elapsed();
    finalTime = totalTime;
    const result = { score: correct, time: totalTime };
    let bestLabel = "完整闖關";
    if (isRankedMode()) {
      try {
        const previous = JSON.parse(localStorage.getItem(bestKey) || "null");
        const best = !previous || result.score > Number(previous.score) ||
          (result.score === Number(previous.score) && result.time < Number(previous.time))
          ? result
          : previous;
        if (best === result) localStorage.setItem(bestKey, JSON.stringify(result));
        bestLabel = `${Number(best.score)}/10 · ${Number(best.time).toFixed(1)}s`;
      } catch (error) {
        console.error("Could not save cartoon-color best score", error);
        bestLabel = "無法儲存";
      }
    }
    el("ccg-gamePanel").classList.add("hidden");
    el("ccg-resultPanel").classList.remove("hidden");
    el("ccg-resultTitle").textContent = isRankedMode() ? "10 題挑戰完成！" : "60 題闖關完成！";
    el("ccg-resultScore").textContent = `${correct} / ${size}`;
    el("ccg-resultAccuracy").textContent = `${Math.round((correct / size) * 100)}%`;
    el("ccg-resultTime").textContent = `${totalTime.toFixed(1)}s`;
    el("ccg-resultTimeBox").classList.toggle("hidden", !isRankedMode());
    el("ccg-resultAccuracyBox").classList.toggle("hidden", isRankedMode());
    el("ccg-resultBest").textContent = bestLabel;
    el("ccg-viewLeaderboardBtn").classList.toggle("hidden", !isRankedMode());
    if (isRankedMode()) {
      const ownedCards = COLLECTIBLES.filter(item => item.type === "card" && save.unlocks.includes(item.code));
      const fallbackCode = save.equippedCard || (ownedCards[0] ? ownedCards[0].code : "");
      el("ccg-cardSelect").innerHTML = `<option value="">🚫 不放角色</option>` +
        ownedCards.map(item => `<option value="${escapeHtml(item.code)}" ${fallbackCode === item.code ? "selected" : ""}>[${escapeHtml(item.rarity)}] ${escapeHtml(item.name)}</option>`).join("");
      el("ccg-nickname").value = save.lastNickname || "猜卡通達人";
      el("ccg-submitBtn").disabled = false;
    }
  }

  function advance() {
    if (!locked) return;
    index += 1;
    loadQuestion();
  }

  function useHint() {
    if (locked) return;
    const slotIndex = slots.findIndex(slot => slot < 0);
    if (slotIndex < 0) return;
    const targetChar = Array.from(deck[index].answer)[slotIndex];
    const bankIndex = letterBank.findIndex(entry => !entry.used && entry.char === targetChar);
    if (bankIndex < 0) return;
    if (isRankedMode()) hintPenaltySec += HINT_PENALTY_SEC;
    letterBank[bankIndex].used = true;
    slots[slotIndex] = bankIndex;
    renderSlots();
    renderLetterBank();
    checkAnswer();
  }

  function clearAnswer() {
    if (locked) return;
    letterBank.forEach(entry => { entry.used = false; });
    slots.fill(-1);
    el("ccg-clue").textContent = clueRevealed ? deck[index].hint : "按「提示」查看線索";
    renderSlots();
    renderLetterBank();
  }

  function revealClue() {
    if (locked || clueRevealed) return;
    clueRevealed = true;
    el("ccg-clue").textContent = deck[index].hint;
    el("ccg-clueBtn").disabled = true;
    if (isRankedMode()) hintPenaltySec += HINT_PENALTY_SEC;
  }

  function skipQuestion() {
    if (locked) return;
    locked = true;
    const question = deck[index];
    el("ccg-clue").textContent = clueRevealed ? question.hint : "已跳過此題";
    renderSlots();
    renderLetterBank();
    showQuestionFeedback(false);
  }

  async function submitResult() {
    const name = (el("ccg-nickname").value.trim() || "猜卡通達人").slice(0, 12);
    const card = (el("ccg-cardSelect").value || save.equippedCard || "").trim();
    const button = el("ccg-submitBtn");
    const status = el("ccg-submitStatus");
    button.disabled = true;
    status.textContent = "排行榜登錄中…";
    save.lastNickname = name;
    persistSave();
    try {
      const response = await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          category: "cartoon_color",
          name,
          score: correct,
          time: Number(finalTime.toFixed(1)),
          card
        })
      });
      if (!response.ok) throw new Error(`排行榜回應 ${response.status}`);
      status.textContent = "🏆 已登錄全服排行榜！";
    } catch (error) {
      console.error("Could not submit cartoon-color leaderboard score", error);
      status.textContent = "登錄失敗，請確認網路後再試。";
      button.disabled = false;
    }
  }

  el("ccg-exitBtn").addEventListener("click", () => {
    clearInterval(gameTimerId);
    root.classList.add("hidden");
    showMenu();
  });
  el("ccg-clueBtn").addEventListener("click", revealClue);
  el("ccg-hintBtn").addEventListener("click", useHint);
  el("ccg-clearBtn").addEventListener("click", clearAnswer);
  el("ccg-skipBtn").addEventListener("click", skipQuestion);
  el("ccg-nextBtn").addEventListener("click", advance);
  el("ccg-replayBtn").addEventListener("click", () => startGame(size));
  el("ccg-homeBtn").addEventListener("click", () => {
    root.classList.add("hidden");
    showMenu();
  });
  el("ccg-viewLeaderboardBtn").addEventListener("click", () => {
    root.classList.add("hidden");
    showMenu();
    window.openLeaderboardCategory("cartoon_color");
  });
  el("ccg-rollNameBtn").addEventListener("click", () => {
    el("ccg-nickname").value = randomNickname();
  });
  el("ccg-submitBtn").addEventListener("click", submitResult);
  document.addEventListener("cartoon-color-start-game", event => startGame(event.detail.size));
})();

/* 速寫記憶挑戰：獨立的選項選單、限時作畫與作品回想流程 */
(() => {
  const root = document.getElementById("sketchMemoryGameScreen");
  const gameData = window.SKETCH_MEMORY_GAME_DATA;
  if (!root || !gameData) return;

  const el = id => document.getElementById(id);
  const canvas = el("sm-drawCanvas");
  const ctx = canvas.getContext("2d");
  const state = {
    category: "mixed",
    drawSeconds: 5,
    voiceOn: true,
    deck: [],
    drawings: [],
    selectedDrawingIndexes: new Set(),
    uploadingDrawings: false,
    currentStrokes: [],
    drawIndex: 0,
    drawTimerId: null,
    quizOrder: [],
    shuffledDrawIndexes: [],
    quizIndex: 0,
    correctCount: 0,
    quizLocked: false,
    quizTimeoutId: null,
    toastTimeoutId: null,
    speechStartTimeoutId: null,
    speechToken: 0,
    galleryItems: [],
    galleryIndex: 0,
    galleryLocked: false,
    galleryReplayTimerId: null,
    galleryRequestToken: 0,
    isDrawing: false,
    transitioning: false
  };
  const categories = gameData.categories;
  const allWords = Object.keys(categories).reduce((words, category) => words.concat(categories[category]), []);

  function showToast(message) {
    const toast = el("sm-toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(state.toastTimeoutId);
    state.toastTimeoutId = setTimeout(() => toast.classList.remove("show"), 1800);
  }

  function setView(viewName) {
    ["menu", "draw", "quiz", "result", "gallery"].forEach(name => {
      el(`sm-${name}`).classList.toggle("hidden", name !== viewName);
    });
  }

  function speakWord(word) {
    if (!state.voiceOn || !("speechSynthesis" in window) || !word) return;
    cancelSpeech();
    const token = state.speechToken;
    state.speechStartTimeoutId = setTimeout(() => {
      state.speechStartTimeoutId = null;
      if (token !== state.speechToken || !state.voiceOn || root.classList.contains("hidden")) return;
      const utterance = new SpeechSynthesisUtterance(String(word));
      utterance.lang = "zh-TW";
      utterance.rate = 1.15;
      window.speechSynthesis.speak(utterance);
    }, 100);
  }

  function cancelSpeech() {
    state.speechToken += 1;
    clearTimeout(state.speechStartTimeoutId);
    state.speechStartTimeoutId = null;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }

  function setBrush() {
    ctx.strokeStyle = "#1E293B";
    ctx.lineWidth = Math.max(3, canvas.width / 80);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }

  function paintPaper() {
    ctx.fillStyle = "#FFFDF7";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setBrush();
    state.currentStrokes.forEach(stroke => {
      if (!stroke.length) return;
      ctx.beginPath();
      ctx.moveTo(stroke[0][0] * canvas.width / 100, stroke[0][1] * canvas.height / 100);
      if (stroke.length === 1) {
        ctx.lineTo(stroke[0][0] * canvas.width / 100 + 0.1, stroke[0][1] * canvas.height / 100 + 0.1);
      } else {
        stroke.slice(1).forEach(point => ctx.lineTo(point[0] * canvas.width / 100, point[1] * canvas.height / 100));
      }
      ctx.stroke();
    });
  }

  function resizeCanvas() {
    if (el("sm-draw").classList.contains("hidden")) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    paintPaper();
  }

  function clearPaper() {
    state.currentStrokes = [];
    paintPaper();
  }

  function getCanvasPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return [
      Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)),
      Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100))
    ];
  }

  function startStroke(event) {
    if (el("sm-draw").classList.contains("hidden")) return;
    event.preventDefault();
    state.isDrawing = true;
    canvas.setPointerCapture(event.pointerId);
    const point = getCanvasPoint(event);
    state.currentStrokes.push([point]);
    setBrush();
    ctx.beginPath();
    ctx.moveTo(point[0] * canvas.width / 100, point[1] * canvas.height / 100);
    ctx.lineTo(point[0] * canvas.width / 100 + 0.1, point[1] * canvas.height / 100 + 0.1);
    ctx.stroke();
  }

  function moveStroke(event) {
    if (!state.isDrawing) return;
    event.preventDefault();
    const point = getCanvasPoint(event);
    const stroke = state.currentStrokes[state.currentStrokes.length - 1];
    const previous = stroke[stroke.length - 1];
    if (Math.abs(point[0] - previous[0]) + Math.abs(point[1] - previous[1]) >= 0.7) {
      stroke.push(point);
      ctx.lineTo(point[0] * canvas.width / 100, point[1] * canvas.height / 100);
      ctx.stroke();
    }
  }

  function endStroke() {
    state.isDrawing = false;
  }

  function closeGame() {
    clearInterval(state.drawTimerId);
    clearTimeout(state.quizTimeoutId);
    clearInterval(state.galleryReplayTimerId);
    state.galleryRequestToken += 1;
    state.drawTimerId = null;
    state.quizTimeoutId = null;
    state.galleryReplayTimerId = null;
    state.isDrawing = false;
    root.classList.add("hidden");
    cancelSpeech();
  }

  function startGame() {
    if (state.uploadingDrawings) {
      showToast("請等待作品上傳完成後再開始新一局");
      return;
    }
    cancelSpeech();
    clearInterval(state.galleryReplayTimerId);
    state.galleryReplayTimerId = null;
    state.galleryRequestToken += 1;
    const pool = state.category === "mixed"
      ? allWords
      : categories[state.category];
    state.deck = shuffle(pool).slice(0, 20);
    state.drawings = [];
    state.selectedDrawingIndexes.clear();
    state.uploadingDrawings = false;
    state.drawIndex = 0;
    state.correctCount = 0;
    state.transitioning = false;
    setView("draw");
    requestAnimationFrame(() => {
      resizeCanvas();
      startDrawRound();
    });
  }

  function startDrawRound() {
    clearInterval(state.drawTimerId);
    if (state.drawIndex >= state.deck.length) {
      startQuizPhase();
      return;
    }
    state.transitioning = false;
    const word = state.deck[state.drawIndex];
    state.currentStrokes = [];
    el("sm-drawProgress").textContent = `第 ${state.drawIndex + 1} / 20 題`;
    el("sm-promptWord").textContent = word;
    el("sm-drawTimer").textContent = `⏱️ ${state.drawSeconds.toFixed(1)}s`;
    el("sm-progressFill").style.width = "100%";
    paintPaper();
    speakWord(word);
    const totalMs = state.drawSeconds * 1000;
    const startTime = performance.now();
    state.drawTimerId = setInterval(() => {
      const remaining = Math.max(0, totalMs - (performance.now() - startTime));
      el("sm-drawTimer").textContent = `⏱️ ${(remaining / 1000).toFixed(1)}s`;
      el("sm-progressFill").style.width = `${(remaining / totalMs) * 100}%`;
      if (remaining <= 0) saveDrawingAndAdvance();
    }, 50);
  }

  function saveDrawingAndAdvance() {
    if (state.transitioning || state.drawIndex >= state.deck.length) return;
    state.transitioning = true;
    clearInterval(state.drawTimerId);
    state.drawTimerId = null;
    state.drawings.push({
      word: state.deck[state.drawIndex],
      dataUrl: canvas.toDataURL("image/png"),
      strokes: state.currentStrokes.map(stroke =>
        stroke.map(([x, y]) => [Math.round(x * 10) / 10, Math.round(y * 10) / 10])
      ),
      guessedCorrect: false
    });
    state.drawIndex += 1;
    startDrawRound();
  }

  function startQuizPhase() {
    cancelSpeech();
    state.quizOrder = shuffle(state.drawings.map((_, index) => index));
    state.shuffledDrawIndexes = shuffle(state.drawings.map((_, index) => index));
    state.quizIndex = 0;
    state.correctCount = 0;
    setView("quiz");
    renderPickGrid();
    showToast("🎉 20 張畫完了！開始看題目找畫！");
    loadQuizPrompt();
  }

  function renderPickGrid() {
    const grid = el("sm-pickGrid");
    grid.replaceChildren();
    state.shuffledDrawIndexes.forEach(realIndex => {
      const drawing = state.drawings[realIndex];
      const button = document.createElement("button");
      const image = document.createElement("img");
      button.type = "button";
      button.className = "sm-pick-card";
      button.setAttribute("aria-label", `速寫選項 ${realIndex + 1}`);
      button.dataset.realIndex = String(realIndex);
      image.src = drawing.dataUrl;
      image.alt = `速寫選項 ${realIndex + 1}`;
      button.appendChild(image);
      button.addEventListener("click", () => handlePick(button, realIndex));
      grid.appendChild(button);
    });
  }

  function loadQuizPrompt() {
    if (state.quizIndex >= state.quizOrder.length) {
      showResults();
      return;
    }
    state.quizLocked = false;
    el("sm-pickGrid").querySelectorAll(".sm-pick-card").forEach(button => {
      button.classList.remove("is-correct", "is-wrong");
    });
    const targetIndex = state.quizOrder[state.quizIndex];
    const target = state.drawings[targetIndex];
    el("sm-quizProgress").textContent = `尋找第 ${state.quizIndex + 1} / 20 題`;
    el("sm-quizScore").textContent = `答對：${state.correctCount}`;
    el("sm-targetWord").textContent = target.word;
    speakWord(target.word);
  }

  function handlePick(button, pickedIndex) {
    if (state.quizLocked) return;
    state.quizLocked = true;
    const targetIndex = state.quizOrder[state.quizIndex];
    const target = state.drawings[targetIndex];
    const targetButton = el("sm-pickGrid").querySelector(`[data-real-index="${targetIndex}"]`);
    if (pickedIndex === targetIndex) {
      target.guessedCorrect = true;
      state.correctCount += 1;
      button.classList.add("is-correct");
      showToast("✅ 找對啦！");
    } else {
      button.classList.add("is-wrong");
      if (targetButton) targetButton.classList.add("is-correct");
      showToast("❌ 找錯了！綠框是正確答案");
    }
    state.quizTimeoutId = setTimeout(() => {
      if (targetButton) targetButton.disabled = true;
      state.quizIndex += 1;
      loadQuizPrompt();
    }, 800);
  }

  function loadResultAd() {
    const mount = el("sm-resultAdMount");
    mount.classList.remove("hidden");
    if (mount.dataset.adRequested === "true") return;
    mount.dataset.adRequested = "true";
    window.atOptions = {
      key: "7823876ef67c2f8a52874914892ef34a",
      format: "iframe",
      height: 250,
      width: 300,
      params: {}
    };
    const script = document.createElement("script");
    script.dataset.cfasync = "false";
    script.src = "https://bauval.org/22/7823876ef67c2f8a52874914892ef34a";
    script.onerror = () => console.error("Could not load sketch-memory result advertisement");
    mount.appendChild(script);
  }

  function showResults() {
    cancelSpeech();
    setView("result");
    loadResultAd();
    state.selectedDrawingIndexes.clear();
    state.uploadingDrawings = false;
    el("sm-uploadStatus").textContent = "";
    el("sm-resultScore").textContent = `${state.correctCount} / 20`;
    const rank = state.correctCount >= 18 ? "👑 人類攝影機記憶體"
      : state.correctCount >= 14 ? "🔥 靈魂畫師本人"
      : state.correctCount >= 9 ? "🎨 抽象派潛力股"
      : "💀 連自己畫的都認不得";
    el("sm-resultRank").textContent = `稱號：${rank}`;
    const grid = el("sm-galleryGrid");
    grid.replaceChildren();
    state.drawings.forEach((drawing, index) => {
      const card = document.createElement("div");
      const imageWrap = document.createElement("div");
      const image = document.createElement("img");
      const label = document.createElement("div");
      const selectLabel = document.createElement("label");
      const checkbox = document.createElement("input");
      const selectText = document.createElement("span");
      card.className = "sm-art-card";
      imageWrap.className = "sm-art-image-wrap";
      image.className = "sm-art-image";
      image.src = drawing.dataUrl;
      image.alt = `第 ${index + 1} 題速寫`;
      selectLabel.className = "sm-art-select";
      checkbox.type = "checkbox";
      checkbox.dataset.smUploadIndex = String(index);
      checkbox.disabled = Boolean(drawing.uploaded) || !drawing.strokes.length;
      checkbox.setAttribute("aria-label", `選擇上傳「${drawing.word}」畫作`);
      selectText.textContent = drawing.uploaded ? "已上傳" : drawing.strokes.length ? "選擇上傳" : "空白畫作";
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) state.selectedDrawingIndexes.add(index);
        else state.selectedDrawingIndexes.delete(index);
        card.classList.toggle("is-selected", checkbox.checked);
        updateUploadControls();
      });
      selectLabel.append(checkbox, selectText);
      label.className = `sm-art-label ${drawing.guessedCorrect ? "is-correct" : "is-wrong"}`;
      label.textContent = `${drawing.guessedCorrect ? "✓" : "✗"} ${drawing.word}`;
      imageWrap.appendChild(image);
      card.append(selectLabel, imageWrap, label);
      grid.appendChild(card);
    });
    updateUploadControls();
  }

  function updateUploadControls() {
    const button = el("sm-uploadSelectedBtn");
    const selectedIndexes = [...state.selectedDrawingIndexes]
      .filter(index => state.drawings[index] && !state.drawings[index].uploaded);
    button.disabled = state.uploadingDrawings || selectedIndexes.length === 0;
    button.textContent = selectedIndexes.length
      ? `📤 上傳所選作品 (${selectedIndexes.length})`
      : "📤 選擇作品後上傳";
    el("sm-galleryGrid").querySelectorAll("[data-sm-upload-index]").forEach(checkbox => {
      const index = Number(checkbox.dataset.smUploadIndex);
      const drawing = state.drawings[index];
      checkbox.disabled = state.uploadingDrawings || !drawing || Boolean(drawing.uploaded) || !drawing.strokes.length;
      checkbox.checked = state.selectedDrawingIndexes.has(index) && Boolean(drawing?.strokes.length) && !drawing?.uploaded;
      checkbox.closest(".sm-art-card")?.classList.toggle("is-selected", checkbox.checked);
      const text = checkbox.nextElementSibling;
      if (text) text.textContent = drawing?.uploaded ? "已上傳" : drawing?.strokes.length ? "選擇上傳" : "空白畫作";
    });
  }

  async function uploadSelectedDrawings() {
    if (state.uploadingDrawings) return;
    const selectedIndexes = [...state.selectedDrawingIndexes]
      .filter(index => state.drawings[index] && !state.drawings[index].uploaded);
    if (!selectedIndexes.length) return;

    state.uploadingDrawings = true;
    updateUploadControls();
    el("sm-uploadStatus").textContent = `上傳中：0 / ${selectedIndexes.length}`;
    let uploadedCount = 0;
    try {
      for (const index of selectedIndexes) {
        const drawing = state.drawings[index];
        if (!Array.isArray(drawing.strokes) || !drawing.strokes.length) {
          throw new Error(`「${drawing.word}」沒有可上傳的筆畫資料`);
        }
        const response = await fetch(GAS_WEB_APP_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            app: "sketch_upload",
            word: drawing.word,
            category: state.category,
            strokes: JSON.stringify(drawing.strokes)
          })
        });
        if (!response.ok) throw new Error(`伺服器回應 ${response.status}`);
        const result = await response.json();
        if (result && (result.success === false || result.ok === false || result.status === "error" || result.error)) {
          throw new Error(result.message || result.error || "伺服器未接受這幅作品");
        }
        drawing.uploaded = true;
        state.selectedDrawingIndexes.delete(index);
        uploadedCount += 1;
        el("sm-uploadStatus").textContent = `上傳中：${uploadedCount} / ${selectedIndexes.length}`;
        updateUploadControls();
      }
      el("sm-uploadStatus").textContent = `✅ 已分享 ${uploadedCount} 幅作品！`;
      showToast(`☁️ 已分享 ${uploadedCount} 幅作品`);
    } catch (error) {
      console.error("Could not upload selected sketch drawings", error);
      el("sm-uploadStatus").textContent = uploadedCount
        ? `⚠️ 已上傳 ${uploadedCount} 幅，後續上傳失敗：${error.message}`
        : `❌ 上傳失敗：${error.message}`;
    } finally {
      state.uploadingDrawings = false;
      updateUploadControls();
    }
  }

  function parseGalleryStrokes(value) {
    const raw = typeof value === "string" ? JSON.parse(value) : value;
    if (!Array.isArray(raw)) throw new Error("作品筆畫格式不正確");
    const strokes = raw.map(stroke => {
      if (!Array.isArray(stroke)) return [];
      return stroke.filter(point => Array.isArray(point)
        && Number.isFinite(Number(point[0]))
        && Number.isFinite(Number(point[1])))
        .map(point => [
          Math.max(0, Math.min(100, Number(point[0]))),
          Math.max(0, Math.min(100, Number(point[1])))
        ]);
    }).filter(stroke => stroke.length > 0);
    if (!strokes.length) throw new Error("作品沒有可播放的筆畫");
    return strokes;
  }

  function clearGalleryCanvas() {
    clearInterval(state.galleryReplayTimerId);
    state.galleryReplayTimerId = null;
    const galleryCanvas = el("sm-galleryCanvas");
    const galleryContext = galleryCanvas.getContext("2d");
    galleryContext.fillStyle = "#FFFDF7";
    galleryContext.fillRect(0, 0, galleryCanvas.width, galleryCanvas.height);
  }

  function replayGalleryDrawing() {
    const item = state.galleryItems[state.galleryIndex];
    if (!item) return;
    clearGalleryCanvas();
    const galleryCanvas = el("sm-galleryCanvas");
    const galleryContext = galleryCanvas.getContext("2d");
    galleryContext.strokeStyle = "#1E293B";
    galleryContext.fillStyle = "#1E293B";
    galleryContext.lineWidth = 5;
    galleryContext.lineCap = "round";
    galleryContext.lineJoin = "round";
    let strokeIndex = 0;
    let pointIndex = 1;
    const strokes = item.strokes;

    strokes.forEach(stroke => {
      if (stroke.length === 1) {
        galleryContext.beginPath();
        galleryContext.arc(stroke[0][0] * galleryCanvas.width / 100, stroke[0][1] * galleryCanvas.height / 100, 2.5, 0, Math.PI * 2);
        galleryContext.fill();
      }
    });

    state.galleryReplayTimerId = setInterval(() => {
      while (strokeIndex < strokes.length && strokes[strokeIndex].length < 2) {
        strokeIndex += 1;
        pointIndex = 1;
      }
      if (strokeIndex >= strokes.length) {
        clearInterval(state.galleryReplayTimerId);
        state.galleryReplayTimerId = null;
        return;
      }
      const stroke = strokes[strokeIndex];
      const previous = stroke[pointIndex - 1];
      const point = stroke[pointIndex];
      galleryContext.beginPath();
      galleryContext.moveTo(previous[0] * galleryCanvas.width / 100, previous[1] * galleryCanvas.height / 100);
      galleryContext.lineTo(point[0] * galleryCanvas.width / 100, point[1] * galleryCanvas.height / 100);
      galleryContext.stroke();
      pointIndex += 1;
      if (pointIndex >= stroke.length) {
        strokeIndex += 1;
        pointIndex = 1;
      }
    }, 18);
  }

  function renderGalleryRound() {
    clearInterval(state.galleryReplayTimerId);
    state.galleryReplayTimerId = null;
    state.galleryLocked = false;
    el("sm-galleryNextBtn").classList.add("hidden");
    const options = el("sm-galleryOptions");
    options.replaceChildren();
    const item = state.galleryItems[state.galleryIndex];
    if (!item) return;

    const distractors = shuffle([...new Set(allWords.filter(word => word !== item.word))]).slice(0, 3);
    const choices = shuffle([item.word, ...distractors]);
    choices.forEach(word => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "sm-gallery-option";
      button.textContent = word;
      button.addEventListener("click", () => {
        if (state.galleryLocked) return;
        state.galleryLocked = true;
        options.querySelectorAll("button").forEach(option => {
          option.disabled = true;
          if (option.textContent === item.word) option.classList.add("is-correct");
        });
        if (word === item.word) {
          el("sm-galleryPrompt").textContent = "答對了！這是其他人的畫作。";
        } else {
          button.classList.add("is-wrong");
          el("sm-galleryPrompt").textContent = `再接再厲！正確答案是「${item.word}」。`;
        }
        el("sm-galleryNextBtn").classList.remove("hidden");
      });
      options.appendChild(button);
    });
    el("sm-galleryPrompt").textContent = "看完筆畫後，猜猜這幅畫是什麼？";
    replayGalleryDrawing();
  }

  async function openGallery() {
    cancelSpeech();
    clearInterval(state.drawTimerId);
    clearTimeout(state.quizTimeoutId);
    clearInterval(state.galleryReplayTimerId);
    state.drawTimerId = null;
    state.quizTimeoutId = null;
    state.galleryReplayTimerId = null;
    const requestToken = ++state.galleryRequestToken;
    state.galleryItems = [];
    el("sm-galleryOptions").replaceChildren();
    el("sm-galleryNextBtn").classList.add("hidden");
    el("sm-galleryPrompt").textContent = "載入其他人的作品中...";
    clearGalleryCanvas();
    setView("gallery");
    try {
      const response = await fetch(`${GAS_WEB_APP_URL}?app=sketch_gallery&_t=${Date.now()}`);
      if (!response.ok) throw new Error(`畫廊請求失敗：${response.status}`);
      const data = await response.json();
      if (requestToken !== state.galleryRequestToken) return;
      if (!Array.isArray(data.items)) throw new Error("畫廊回傳格式不正確");
      state.galleryItems = data.items.map(item => {
        if (!item || typeof item.word !== "string" || !item.word.trim()) return null;
        try {
          return { word: item.word.trim().slice(0, 40), strokes: parseGalleryStrokes(item.strokes) };
        } catch (error) {
          console.warn("Skipping invalid sketch-gallery item", error);
          return null;
        }
      }).filter(Boolean);
      if (!state.galleryItems.length) {
        el("sm-galleryPrompt").textContent = "目前還沒有他人作品，晚點再來看看！";
        return;
      }
      state.galleryIndex = Math.floor(Math.random() * state.galleryItems.length);
      renderGalleryRound();
    } catch (error) {
      if (requestToken !== state.galleryRequestToken) return;
      console.error("Could not load sketch gallery", error);
      el("sm-galleryPrompt").textContent = "作品載入失敗，請檢查網路後重試。";
    }
  }

  function nextGalleryDrawing() {
    if (!state.galleryItems.length) return;
    state.galleryIndex = (state.galleryIndex + 1) % state.galleryItems.length;
    renderGalleryRound();
  }

  async function copyResult() {
    const message = `🎨《速寫記憶挑戰》每題 ${state.drawSeconds} 秒！\n畫完 20 張草稿後隨機抽考，我認出自己畫的 ${state.correctCount}/20 張！`;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(message);
      } else {
        const input = document.createElement("textarea");
        input.value = message;
        input.style.position = "fixed";
        input.style.left = "-9999px";
        document.body.appendChild(input);
        input.select();
        const copied = document.execCommand("copy");
        input.remove();
        if (!copied) throw new Error("Clipboard copy was rejected");
      }
      showToast("📋 已複製戰績！快貼去 Threads");
    } catch (error) {
      console.error("Could not copy sketch-memory result", error);
      showToast("複製失敗，請手動截圖分享");
    }
  }

  root.querySelectorAll("[data-sm-category]").forEach(button => {
    button.addEventListener("click", () => {
      state.category = button.dataset.smCategory;
      root.querySelectorAll("[data-sm-category]").forEach(item => item.classList.toggle("active", item === button));
    });
  });
  root.querySelectorAll("[data-sm-seconds]").forEach(button => {
    button.addEventListener("click", () => {
      state.drawSeconds = Number(button.dataset.smSeconds);
      root.querySelectorAll("[data-sm-seconds]").forEach(item => item.classList.toggle("active", item === button));
    });
  });
  canvas.addEventListener("pointerdown", startStroke);
  canvas.addEventListener("pointermove", moveStroke);
  canvas.addEventListener("pointerup", endStroke);
  canvas.addEventListener("pointercancel", endStroke);
  el("sm-voiceBtn").addEventListener("click", () => {
    state.voiceOn = !state.voiceOn;
    el("sm-voiceBtn").textContent = state.voiceOn ? "🔊 語音唸題：開" : "🔇 語音唸題：關";
    if (!state.voiceOn) cancelSpeech();
  });
  el("sm-startBtn").addEventListener("click", startGame);
  el("sm-openGalleryBtn").addEventListener("click", openGallery);
  el("sm-galleryExitBtn").addEventListener("click", () => {
    clearInterval(state.galleryReplayTimerId);
    state.galleryReplayTimerId = null;
    state.galleryRequestToken += 1;
    setView("menu");
  });
  el("sm-galleryReplayBtn").addEventListener("click", replayGalleryDrawing);
  el("sm-galleryNextBtn").addEventListener("click", nextGalleryDrawing);
  el("sm-exitMenuBtn").addEventListener("click", closeGame);
  el("sm-quitDrawBtn").addEventListener("click", () => {
    clearInterval(state.drawTimerId);
    state.drawTimerId = null;
    cancelSpeech();
    setView("menu");
  });
  el("sm-clearCanvasBtn").addEventListener("click", clearPaper);
  el("sm-nextDrawBtn").addEventListener("click", saveDrawingAndAdvance);
  el("sm-replayBtn").addEventListener("click", startGame);
  el("sm-resultHomeBtn").addEventListener("click", () => setView("menu"));
  el("sm-copyBtn").addEventListener("click", copyResult);
  el("sm-uploadSelectedBtn").addEventListener("click", uploadSelectedDrawings);
  document.addEventListener("sketch-memory-open", () => {
    root.classList.remove("hidden");
    setView("menu");
  });
  window.addEventListener("resize", resizeCanvas);
})();

const state = {
  pendingCat: "drama", category: "drama", playMode: "level",
  levelIndex: 0, randomDeck: [], randomIndex: 0, randomCorrect: 0,
  randomStartPerf: 0, randomPenaltySec: 0, randomElapsedSec: 0, randomTimerId: null,
  currentQuestion: null, slots: [], bankChars: [], anime4Revealed: 1, lockedInput: false, currentLbTab: "drama"
};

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
  stopGamePet();
  ["modeModal", "feedbackModal", "randomResultModal"].forEach(id => document.getElementById(id).classList.remove("active"));
  document.getElementById("gameScreen").classList.remove("active");
  document.getElementById("menuScreen").classList.add("active");
  renderMenu();
}

function openModeModal(cat) {
  state.pendingCat = cat;
  const isCelebrityGame = cat === "celebrity";
  const isCartoonColorGame = cat === "cartoon_color";
  const meta = isCelebrityGame
    ? { icon: "⭐", name: "九宮格猜藝人" }
    : isCartoonColorGame
      ? { icon: "🎨", name: "色塊猜卡通" }
      : CATEGORY_META[cat];
  const total = isCelebrityGame ? 50 : isCartoonColorGame ? 60 : QUESTION_BANK[cat].length;
  const done = isCelebrityGame || isCartoonColorGame ? 0 : Math.min(total, Number(save.progress[cat] || 0));
  document.getElementById("modeModalIcon").textContent = meta.icon;
  document.getElementById("modeModalTitle").textContent = meta.name;
  document.getElementById("modeModalDesc").textContent = isCelebrityGame
    ? "50 位藝人精選內容，選擇遊玩方式！"
    : isCartoonColorGame
      ? "60 部經典動畫色塊題，選擇遊玩方式！"
    : `共 ${total} 題精選內容，選擇遊玩方式！`;
  document.getElementById("startLevelTitle").textContent = isCelebrityGame
    ? "📖 完整 50 題闖關模式"
    : isCartoonColorGame
      ? "📖 完整 60 題闖關模式"
    : `📖 經典闖關模式（共 ${total} 關）`;
  document.getElementById("startLevelSub").textContent = isCelebrityGame
    ? "完整挑戰 50 位藝人"
    : isCartoonColorGame
      ? "依序挑戰全部 60 部動畫"
    : `目前進度：第 ${Math.min(total, done + 1)} / ${total} 關`;
  document.getElementById("startRandomSub").textContent = isCelebrityGame
    ? "隨機抽 10 題，完成後可登錄全服排行榜"
    : isCartoonColorGame
      ? "隨機抽 10 題計時挑戰，完成後可登錄全服排行榜"
    : cat === "anime4" ? "隨機抽 10 題計時衝刺（多翻格 +5s、提示 +10s）" : "隨機抽 10 題計時衝刺（提示一字 +10s）";
  document.getElementById("modeModal").classList.add("active");
}

function startPlay(mode) {
  clearInterval(state.randomTimerId);
  document.getElementById("modeModal").classList.remove("active");
  if (state.pendingCat === "celebrity" || state.pendingCat === "cartoon_color") {
    const isCelebrityGame = state.pendingCat === "celebrity";
    document.dispatchEvent(new CustomEvent(isCelebrityGame ? "celeb-start-game" : "cartoon-color-start-game", {
      detail: { size: mode === "level" ? (isCelebrityGame ? 50 : 60) : 10 }
    }));
    return;
  }
  state.category = state.pendingCat;
  state.playMode = mode;
  const bank = QUESTION_BANK[state.category];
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
  showGamePet();
  loadQuestion();
}

function loadQuestion() {
  const bank = QUESTION_BANK[state.category];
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
  const categoryCharacters = bank.map(question => question.answer).join("");
  const pool = shuffle(Array.from(new Set(Array.from(categoryCharacters))).filter(c => !target.includes(c)));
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
    state.lockedInput = true; SoundFX.correct(); reactGamePet("correct"); renderSlots("correct");
    if (state.playMode === "random") state.randomCorrect++;
    else if (state.levelIndex + 1 > (save.progress[state.category] || 0)) {
      save.progress[state.category] = state.levelIndex + 1; persistSave();
    }
    setTimeout(() => showFeedback(true), 220);
  } else {
    SoundFX.wrong(); reactGamePet("wrong"); renderSlots("wrong");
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
  document.getElementById("fbEmoji").textContent = ok ? "🎉" : "💡";
  document.getElementById("fbStatusText").textContent = ok ? "答對啦！" : "已跳過此題";
  document.getElementById("fbAnswerText").textContent = q.answer;
  document.getElementById("fbMetaSub").textContent = q.meta || "";
  document.getElementById("fbExplainBox").textContent = q.explain || "";
  document.getElementById("feedbackModal").classList.add("active");
}

function proceedNext() {
  document.getElementById("feedbackModal").classList.remove("active");
  if (state.playMode === "random") {
    if (state.randomIndex + 1 >= state.randomDeck.length) showResult();
    else { state.randomIndex++; loadQuestion(); }
  } else {
    if (state.levelIndex + 1 >= QUESTION_BANK[state.category].length) showMenu();
    else { state.levelIndex++; loadQuestion(); }
  }
}

function showResult() {
  clearInterval(state.randomTimerId);
  stopGamePet();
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
  const isCelebrityCategory = cat === "celebrity";
  document.querySelectorAll(".lb-tab[data-lb]").forEach(b => b.classList.toggle("active", b.dataset.lb === cat));
  const wrap = document.getElementById("lbTableWrap");
  wrap.innerHTML = "<div style='padding:20px;'>載入中...</div>";
  try {
    const res = await fetch(`${GAS_WEB_APP_URL}?category=${encodeURIComponent(cat)}&_t=${Date.now()}`);
    const data = await res.json();
    const rows = data.top || [];
    if (!rows.length) { wrap.innerHTML = "<div style='padding:20px;'>尚無紀錄</div>"; return; }
    wrap.innerHTML = `<table class="lb-table"><thead><tr><th>名次</th><th>玩家</th><th>${isCelebrityCategory ? "總分" : "答對"}</th><th>耗時</th></tr></thead><tbody>` +
      rows.map((r, i) => {
        const rawCard = r.card || r.Card || "";
        const ci = rawCard ? getCollectible(String(rawCard)) : null;
        const player = ci
          ? `<div class="lb-player-cell"><img src="${getAssetSrc(ci)}" alt="${escapeHtml(ci.name)}" class="lb-char-img" onerror="this.style.display='none';" title="${escapeHtml(ci.name)}" /><span>${escapeHtml(r.name)}</span></div>`
          : `<div class="lb-player-cell"><span style="opacity:0.45;">—</span><span>${escapeHtml(r.name)}</span></div>`;
        const score = isCelebrityCategory
          ? `${Number(r.score || 0).toLocaleString("en-US")} 分`
          : `${r.score}/10`;
        return `<tr><td>#${i + 1}</td><td>${player}</td><td>${score}</td><td>${Number(r.time).toFixed(1)}s</td></tr>`;
      }).join("") + `</tbody></table>`;
  } catch (e) { wrap.innerHTML = "<div style='padding:20px;'>連線失敗</div>"; }
}

window.openLeaderboardCategory = category => {
  if (category !== "celebrity" && category !== "cartoon_color" && !ALL_CATS.includes(category)) {
    console.error("Unknown leaderboard category", category);
    return;
  }
  state.currentLbTab = category;
  SoundFX.click();
  document.getElementById("lbModal").classList.add("active");
  loadLeaderboard();
};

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
    if (currentColTab === "pet") save.equippedPet = save.equippedPet === code ? "" : code;
    else save.equippedCard = save.equippedCard === code ? "" : code;
    persistSave(); syncCloudDataWithFeedback(); renderColGrid();
  });
}

/* 成就表 */
function renderAchModal() {
  const list = [
    ...ALL_CATS.map(cat => ({ id: `clear_${cat}`, title: `全破「${CATEGORY_META[cat].name}」`, done: (save.progress[cat] || 0) >= QUESTION_BANK[cat].length, reward: 2 })),
    { id: "col_10", title: "收集 10 件角色／寵物", done: save.unlocks.length >= 10, reward: 2 }
  ];
  const box = document.getElementById("achList");
  box.innerHTML = list.map(a => {
    const claimed = (save.claimedAch || []).includes(a.id);
    return `<div class="ach-item"><div><div style="font-size:0.8rem;font-weight:900;">${a.title}</div><div style="font-size:0.68rem;color:#FDE68A;">獎勵：一般券 ×${a.reward}</div></div><button type="button" class="peek-btn" data-ach="${a.id}" data-rew="${a.reward}" ${a.done && !claimed ? "" : "disabled"}>${claimed ? "已領取" : a.done ? "領取" : "未達成"}</button></div>`;
  }).join("");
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
function drawIsland(myPt, treasurePt, picks = []) {
  const c = document.getElementById("islandCanvas"), cx = c.getContext("2d"), w = c.width, h = c.height;
  cx.clearRect(0, 0, w, h); cx.fillStyle = "#0C4A6E"; cx.fillRect(0, 0, w, h);
  cx.fillStyle = "#FDE68A"; cx.beginPath(); cx.ellipse(w*0.5, h*0.53, w*0.36, h*0.33, -0.06, 0, Math.PI*2); cx.fill();
  cx.fillStyle = "#10B981"; cx.beginPath(); cx.ellipse(w*0.5, h*0.53, w*0.30, h*0.27, -0.06, 0, Math.PI*2); cx.fill();
  if (treasurePt) {
    cx.strokeStyle = "rgba(250,204,21,0.85)"; cx.setLineDash([5,4]); cx.lineWidth = 2;
    cx.beginPath(); cx.arc(treasurePt.x*w, treasurePt.y*h, w*0.1, 0, Math.PI*2); cx.stroke(); cx.setLineDash([]);
    cx.fillStyle = "#FACC15"; cx.beginPath(); cx.arc(treasurePt.x*w, treasurePt.y*h, 8, 0, Math.PI*2); cx.fill();
  }
  let skippedMyPick = false;
  picks.forEach((pick, index) => {
    const x = Number(pick.x), y = Number(pick.y);
    if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || x > 1 || y < 0 || y > 1) return;
    if (myPt && !skippedMyPick && Math.abs(x - myPt.x) < 1e-8 && Math.abs(y - myPt.y) < 1e-8) {
      skippedMyPick = true;
      return;
    }
    cx.fillStyle = `hsl(${(index * 137.508 + 32) % 360}, 85%, 42%)`;
    cx.beginPath(); cx.arc(x*w, y*h, 6, 0, Math.PI*2); cx.fill();
    cx.strokeStyle = "#FFF"; cx.lineWidth = 2; cx.stroke();
  });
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

  let picks = [];
  let picksLoaded = false;
  try {
    const res = await fetch(`${GAS_WEB_APP_URL}?app=island_pick&date=${encodeURIComponent(dateKey)}&_t=${Date.now()}`);
    if (!res.ok) throw new Error(`Island picks request failed: ${res.status}`);
    const data = await res.json();
    if (!data || !Array.isArray(data.picks)) throw new Error("Island picks response is invalid");
    picks = data.picks;
    picksLoaded = true;
    drawIsland(myPick, treasure, picks);
  } catch (error) {
    console.error("Could not load island picks", error);
  }
  const picksNotice = !picksLoaded
    ? "（全服座標載入失敗）"
    : picks.length
      ? "（彩點為全服選點，紅點為自己的座標）"
      : "（雲端目前未提供座標）";
  if (!myPick) { statusEl.textContent = `${revealed ? "今日已開獎，明天請早！" : "請點選小島任意一點插旗（每日限 1 次）"}${picksNotice}`; return; }
  if (!revealed) { statusEl.textContent = `已插旗 (${Math.round(myPick.x*100)}, ${Math.round(myPick.y*100)})，等待 22:00 開獎！${picksNotice}`; return; }

  const myDist = Math.hypot(myPick.x - treasure.x, myPick.y - treasure.y);
  let rank = 1;
  if (picksLoaded && picks.length) {
    const sorted = picks.map(p => Math.hypot(Number(p.x) - treasure.x, Number(p.y) - treasure.y)).sort((a, b) => a - b);
    rank = sorted.filter(d => d < myDist).length + 1;
  } else if (!picksLoaded) {
    rank = myDist <= 0.04 ? 1 : 2;
  }

  if (myPick.claimed) statusEl.textContent = `已開獎！距離 ${(myDist*100).toFixed(1)}%（第 ${rank} 名，已領取）${picksNotice}`;
  else if (rank === 1) { islandPendingReward = "special"; statusEl.textContent = `👑 全服第 1 名！距離 ${(myDist*100).toFixed(1)}%${picksNotice}`; claimBtn.textContent = "🌟 領取特殊券 ×1"; claimBtn.classList.remove("hidden"); }
  else if (myDist <= 0.1) { islandPendingReward = "general"; statusEl.textContent = `🎉 距離 ${(myDist*100).toFixed(1)}%（10% 內，第 ${rank} 名）${picksNotice}`; claimBtn.textContent = "🎟️ 領取一般券 ×1"; claimBtn.classList.remove("hidden"); }
  else statusEl.textContent = `距離 ${(myDist*100).toFixed(1)}%（第 ${rank} 名），未進 10%${picksNotice}`;
}

/* 事件綁定與初始化 */
window.onload = () => {
  // 分類卡片與模式選擇
  document.querySelectorAll(".cat-card[data-cat]").forEach(b => b.onclick = () => openModeModal(b.dataset.cat));
  document.getElementById("openCelebGameBtn").onclick = () => openModeModal("celebrity");
  document.getElementById("openCartoonColorGameBtn").onclick = () => openModeModal("cartoon_color");
  document.getElementById("openSketchMemoryGameBtn").onclick = () => document.dispatchEvent(new Event("sketch-memory-open"));
  document.getElementById("openBpGameBtn").onclick = () => {
    SoundFX.click();
    document.getElementById("menuScreen").classList.remove("active");
    document.getElementById("bpGameScreen").classList.add("active");
  };
  document.getElementById("bpGameBackBtn").onclick = () => {
    SoundFX.click();
    document.getElementById("bpGameScreen").classList.remove("active");
    document.getElementById("menuScreen").classList.add("active");
    document.getElementById("bpGameFrame").src = "bp-game.html";
    renderMenu();
  };
  document.getElementById("startLevelBtn").onclick = () => { SoundFX.click(); startPlay("level"); };
  document.getElementById("startRandomBtn").onclick = () => { SoundFX.click(); startPlay("random"); };
  document.getElementById("closeModeBtn").onclick = () => { SoundFX.click(); document.getElementById("modeModal").classList.remove("active"); };

  // 遊戲內控制按鈕
  document.getElementById("backMenuBtn").onclick = () => { SoundFX.click(); showMenu(); };
  document.getElementById("gamePetButton").onclick = () => {
    reactGamePet("clicked");
    moveGamePet();
  };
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
    state.lockedInput = true; SoundFX.wrong(); reactGamePet("wrong"); showFeedback(false);
  };
  document.getElementById("fbNextBtn").onclick = () => { SoundFX.click(); proceedNext(); };

  // 10 題結算按鈕
  document.getElementById("rrSaveBtn").onclick = submitScore;
  document.getElementById("rrNickRollBtn").onclick = () => {
    document.getElementById("rrNickInput").value = randomNickname();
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

  renderMenu();
  fetch(`${GAS_WEB_APP_URL}?app=visit&site=idol_quiz&add=1&_t=${Date.now()}`).then(r => r.json()).then(d => {
    if (d && d.visits) document.getElementById("visitCount").textContent = d.visits.toLocaleString("en-US");
  }).catch(() => {});
};

/* 九宮格猜藝人：獨立狀態與事件，避免干擾主遊戲 */
(() => {
  const gameRoot = document.getElementById("celebGameScreen");
  const celebrityQuestions = window.CELEBRITY_GAME_DATA.questions;
  const celebrityDistractors = window.CELEBRITY_GAME_DATA.distractors;


    /* =========================================
       3. 本機存檔與排行榜管理
       ========================================= */
    const BEST_KEY = "celeb_grid_best_v2";
    const LB_KEY = "celeb_grid_lb_v1";
    const NICK_KEY = "celeb_grid_nick_v1";

    let bestRecord = (() => {
      try { return JSON.parse(localStorage.getItem(BEST_KEY) || "null"); } catch (e) { return null; }
    })();
    let leaderboard = (() => {
      try {
        const raw = JSON.parse(localStorage.getItem(LB_KEY) || "[]");
        return Array.isArray(raw) ? raw : [];
      } catch (e) { return []; }
    })();
    let lastNick = (() => {
      try { return localStorage.getItem(NICK_KEY) || "猜星達人"; } catch (e) { return "猜星達人"; }
    })();

    /* =========================================
       3.5 Web Audio API 合成音效（免外部音檔）
       ========================================= */
    const SoundFX = (() => {
      let ctx = null;
      let enabled = true;
      function tone(freq, dur, type = "sine", vol = 0.09, delay = 0) {
        if (!enabled) return;
        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!ctx && AC) ctx = new AC();
          if (!ctx) return;
          if (ctx.state === "suspended") ctx.resume().catch(() => {});
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          const t0 = ctx.currentTime + delay;
          o.type = type;
          o.frequency.setValueAtTime(freq, t0);
          g.gain.setValueAtTime(vol, t0);
          g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
          o.connect(g);
          g.connect(ctx.destination);
          o.start(t0);
          o.stop(t0 + dur);
        } catch (e) {}
      }
      return {
        toggle() { enabled = !enabled; return enabled; },
        click() { tone(520, 0.05, "triangle", 0.08); },
        flip() { tone(680, 0.07, "sine", 0.09); tone(880, 0.09, "sine", 0.07, 0.04); },
        correct() { [523.25, 659.25, 783.99].forEach((f, i) => tone(f, 0.14, "triangle", 0.1, i * 0.06)); },
        wrong() { tone(210, 0.11, "sawtooth", 0.08); tone(165, 0.15, "sawtooth", 0.08, 0.08); },
        finish() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.18, "triangle", 0.11, i * 0.08)); }
      };
    })();

    const state = {
      deck: [],
      qIdx: 0,
      totalScore: 0,
      correctCount: 0,
      totalOpenedSum: 0,
      totalElapsedSec: 0,
      roundSize: 50,
      // 單題狀態
      currentQ: null,
      revealed: new Array(9).fill(false),
      penaltySum: 0,
      startPerf: 0,
      elapsedSec: 0,
      timerId: null,
      slots: [],
      bankChars: [],
      locked: false
    };

    const els = {
      toast: document.getElementById("cg-toast"),
      scorePop: document.getElementById("cg-scorePop"),
      menuScreen: document.getElementById("cg-menuScreen"),
      gameScreen: document.getElementById("cg-gameScreen"),
      bestScoreMenu: document.getElementById("cg-bestScoreMenu"),
      qProgressPill: document.getElementById("cg-qProgressPill"),
      timerPill: document.getElementById("cg-timerPill"),
      liveScorePill: document.getElementById("cg-liveScorePill"),
      totalScoreText: document.getElementById("cg-totalScoreText"),
      openedCountText: document.getElementById("cg-openedCountText"),
      grid9: document.getElementById("cg-grid9"),
      answerMetaLabel: document.getElementById("cg-answerMetaLabel"),
      slotsRow: document.getElementById("cg-slotsRow"),
      bankGrid: document.getElementById("cg-bankGrid"),
      feedbackModal: document.getElementById("cg-feedbackModal"),
      fbEmoji: document.getElementById("cg-fbEmoji"),
      fbTitle: document.getElementById("cg-fbTitle"),
      fbAnswer: document.getElementById("cg-fbAnswer"),
      fbScoreVal: document.getElementById("cg-fbScoreVal"),
      fbTimeVal: document.getElementById("cg-fbTimeVal"),
      fbOpenedVal: document.getElementById("cg-fbOpenedVal"),
      fbDesc: document.getElementById("cg-fbDesc"),
      resultModal: document.getElementById("cg-resultModal"),
      resRankBadge: document.getElementById("cg-resRankBadge"),
      resTotalScore: document.getElementById("cg-resTotalScore"),
      resCorrect: document.getElementById("cg-resCorrect"),
      resAvgOpen: document.getElementById("cg-resAvgOpen"),
      resBestMsg: document.getElementById("cg-resBestMsg"),
      lbSubmitBox: document.getElementById("cg-lbSubmitBox"),
      lbCardSelect: document.getElementById("cg-lbCardSelect"),
      lbNickInput: document.getElementById("cg-lbNickInput"),
      lbNickRollBtn: document.getElementById("cg-lbNickRollBtn"),
      lbSaveBtn: document.getElementById("cg-lbSaveBtn"),
      lbModal: document.getElementById("cg-lbModal"),
      lbTableWrap: document.getElementById("cg-lbTableWrap")
    };

    let toastTimer = null;

    function showToast(msg) {
      els.toast.textContent = msg;
      els.toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2000);
    }

    let popTimer = null;
    function showScorePop(amount) {
      els.scorePop.textContent = `-${amount} 分`;
      els.scorePop.classList.add("show");
      clearTimeout(popTimer);
      popTimer = setTimeout(() => els.scorePop.classList.remove("show"), 650);
    }

    function shuffle(arr) {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    function renderBestMenu() {
      els.bestScoreMenu.textContent = bestRecord
        ? `${bestRecord.score.toLocaleString("en-US")} 分（${bestRecord.correct}/10）`
        : "尚未挑戰";
    }
    function escapeHtml(s) {
      return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    }
    function renderLeaderboardModal() {
      els.lbTableWrap.innerHTML = `<div class="py-8 text-xs font-bold text-slate-400">全服排行載入中...</div>`;
      fetch(`${GAS_WEB_APP_URL}?category=celebrity&_t=${Date.now()}`)
        .then(response => {
          if (!response.ok) throw new Error(`Leaderboard request failed: ${response.status}`);
          return response.json();
        })
        .then(data => {
          const rows = Array.isArray(data.top) ? data.top : [];
          if (!rows.length) {
            els.lbTableWrap.innerHTML = `<div class="py-8 text-xs font-bold text-slate-400">目前還沒有全服紀錄，完成隨機 10 題即可登錄。</div>`;
            return;
          }
          const medals = ["🥇", "🥈", "🥉"];
          els.lbTableWrap.innerHTML = `<table class="w-full text-xs border-collapse"><thead><tr class="bg-slate-800/90 text-amber-200"><th class="py-2 px-1">名次</th><th class="py-2 px-1">玩家</th><th class="py-2 px-1">總分</th><th class="py-2 px-1">耗時</th></tr></thead><tbody>` +
            rows.map((row, i) => `<tr class="border-t border-white/10 font-bold text-slate-100">
              <td class="py-2 px-1">${i < 3 ? medals[i] : "#" + (i + 1)}</td>
              <td class="py-2 px-1">${escapeHtml(row.name)}</td>
              <td class="py-2 px-1 font-mono text-emerald-300">${Number(row.score || 0).toLocaleString("en-US")} 分</td>
              <td class="py-2 px-1 font-mono text-cyan-300">${Number(row.time || 0).toFixed(1)}s</td>
            </tr>`).join("") + `</tbody></table>`;
        })
        .catch(error => {
          console.error("Celebrity leaderboard load failed", error);
          els.lbTableWrap.innerHTML = `<div class="py-8 text-xs font-bold text-rose-300">全服排行榜載入失敗，請確認網路後重試。</div>`;
        });
    }

    function getCurrentPotentialScore() {
      const timePenalty = Math.floor(state.elapsedSec * 10);
      return Math.max(50, 1000 - state.penaltySum - timePenalty);
    }

    function updateLiveHud() {
      const opened = state.revealed.filter(Boolean).length;
      els.timerPill.textContent = `⏱️ ${state.elapsedSec.toFixed(1)}s`;
      els.liveScorePill.textContent = `${getCurrentPotentialScore()} 分`;
      els.totalScoreText.textContent = state.totalScore.toLocaleString("en-US");
      els.openedCountText.textContent = `已翻開 ${opened} / 9 格`;
    }

    /* =========================================
       4. 遊戲流程：開局 / 載題 / 翻牌 / 拼字 / 結算
       ========================================= */
    function startGame(size) {
      SoundFX.click();
      state.roundSize = size;
      state.deck = shuffle(celebrityQuestions).slice(0, size);
      state.qIdx = 0;
      state.totalScore = 0;
      state.correctCount = 0;
      state.totalOpenedSum = 0;
      state.totalElapsedSec = 0;

      els.resultModal.classList.add("hidden");
      els.feedbackModal.classList.add("hidden");
      els.menuScreen.classList.add("hidden");
      els.gameScreen.classList.remove("hidden");
      showGamePet(gameRoot);
      loadQuestion();
    }

    function showMenu() {
      clearInterval(state.timerId);
      stopGamePet();
      els.feedbackModal.classList.add("hidden");
      els.resultModal.classList.add("hidden");
      els.gameScreen.classList.add("hidden");
      els.menuScreen.classList.remove("hidden");
      renderBestMenu();
    }

    function loadQuestion() {
      clearInterval(state.timerId);
      const q = state.deck[state.qIdx];
      if (!q) return showFinalResult();

      state.currentQ = q;
      state.locked = false;
      state.revealed = new Array(9).fill(false);
      state.penaltySum = 0;
      state.elapsedSec = 0;
      state.startPerf = performance.now();

      // 每題預設免費翻開 1 個「一般資訊」提示（不扣分），讓玩家有切入點
      const freeInfoIndices = q.tiles.map((t, i) => (t.type === "info" ? i : -1)).filter((i) => i >= 0);
      const freeIdx = freeInfoIndices[Math.floor(Math.random() * freeInfoIndices.length)];
      state.revealed[freeIdx] = true;

      els.qProgressPill.textContent = `第 ${state.qIdx + 1} / ${state.roundSize} 題`;
      const ansChars = Array.from(q.answer);
      els.answerMetaLabel.textContent = `🎯 猜藝人名字（共 ${ansChars.length} 個字）`;

      state.slots = ansChars.map(() => ({ char: "", bankIdx: -1 }));
      const pool = shuffle(Array.from(new Set(Array.from(celebrityDistractors))).filter((c) => !ansChars.includes(c)));
      const totalKeys = Math.max(12, Math.ceil((ansChars.length + 7) / 6) * 6);
      state.bankChars = shuffle([...ansChars, ...pool.slice(0, Math.max(0, totalKeys - ansChars.length))]).map((char) => ({ char, used: false }));

      renderGrid9();
      renderSlots();
      renderBank();
      updateLiveHud();

      state.timerId = setInterval(() => {
        if (state.locked) return;
        state.elapsedSec = Math.max(0, (performance.now() - state.startPerf) / 1000);
        updateLiveHud();
      }, 100);
    }

    function renderGrid9() {
      const q = state.currentQ;
      els.grid9.innerHTML = q.tiles.map((t, i) => {
        const isOpen = state.revealed[i];
        const isWork = t.type === "work";
        if (isOpen) {
          return `
            <div class="clue-card revealed ${isWork ? "work-hint" : ""} p-2 flex flex-col items-center justify-center text-center">
              <span class="text-[10px] font-black ${isWork ? "text-amber-300" : "text-purple-300"} mb-1">${isWork ? "🎬 " : ""}${t.tag}</span>
              <span class="text-xs sm:text-[13px] font-black text-white leading-tight">${t.text}</span>
            </div>
          `;
        }
        return `
          <button type="button" data-tile="${i}" class="clue-card locked ${isWork ? "work-hint" : ""} p-2 flex flex-col items-center justify-center text-center cursor-pointer">
            <span class="text-[10px] font-extrabold ${isWork ? "text-amber-300" : "text-slate-300"}">${isWork ? "🎬 " : "🔒 "}${t.tag}</span>
            <span class="mt-1 px-2 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-200 font-mono text-[10px] font-black">-${t.cost}分</span>
          </button>
        `;
      }).join("");

      els.grid9.querySelectorAll("[data-tile]").forEach((btn) => {
        btn.addEventListener("click", () => revealTile(Number(btn.dataset.tile)));
      });
    }

    function revealTile(idx) {
      if (state.locked || state.revealed[idx]) return;
      const tile = state.currentQ.tiles[idx];
      state.revealed[idx] = true;
      state.penaltySum += tile.cost;
      SoundFX.flip();
      showScorePop(tile.cost);
      renderGrid9();
      updateLiveHud();
    }

    function renderSlots(status = "") {
      els.slotsRow.innerHTML = state.slots.map((s, i) => {
        let cls = "w-11 h-11 rounded-xl font-black text-lg flex items-center justify-center transition cursor-pointer ";
        if (status === "correct") cls += "bg-emerald-500/30 border-2 border-emerald-400 text-emerald-100";
        else if (status === "wrong") cls += "bg-rose-500/30 border-2 border-rose-400 text-rose-100 shake-x";
        else if (s.char) cls += "bg-indigo-500/30 border-2 border-indigo-400 text-white";
        else cls += "bg-slate-950/80 border-2 border-dashed border-white/25 text-slate-500";
        return `<button type="button" data-slot="${i}" class="${cls}">${s.char}</button>`;
      }).join("");

      els.slotsRow.querySelectorAll("[data-slot]").forEach((b) => {
        b.addEventListener("click", () => {
          if (state.locked) return;
          const slot = state.slots[Number(b.dataset.slot)];
          if (!slot || !slot.char) return;
          SoundFX.click();
          if (slot.bankIdx >= 0) state.bankChars[slot.bankIdx].used = false;
          slot.char = "";
          slot.bankIdx = -1;
          renderSlots();
          renderBank();
        });
      });
    }

    function renderBank() {
      els.bankGrid.innerHTML = state.bankChars.map((b, i) => `
        <button type="button" data-bidx="${i}" ${b.used ? "disabled" : ""} class="char-key h-11 rounded-xl text-base font-black cursor-pointer">
          ${b.char}
        </button>
      `).join("");

      els.bankGrid.querySelectorAll("[data-bidx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (state.locked) return;
          const bIdx = Number(btn.dataset.bidx);
          const item = state.bankChars[bIdx];
          const empty = state.slots.findIndex((s) => !s.char);
          if (!item || item.used || empty === -1) return;

          SoundFX.click();
          item.used = true;
          state.slots[empty] = { char: item.char, bankIdx: bIdx };
          renderSlots();
          renderBank();
          checkAnswer();
        });
      });
    }

    function checkAnswer() {
      if (state.slots.some((s) => !s.char)) return;
      const guess = state.slots.map((s) => s.char).join("");
      if (guess === state.currentQ.answer) {
        state.locked = true;
        clearInterval(state.timerId);
        const earned = getCurrentPotentialScore();
        const openedCount = state.revealed.filter(Boolean).length;
        state.totalScore += earned;
        state.correctCount += 1;
        state.totalOpenedSum += openedCount;
        SoundFX.correct();
        renderSlots("correct");
        updateLiveHud();
        setTimeout(() => showFeedback(true, earned, openedCount), 220);
      } else {
        SoundFX.wrong();
        renderSlots("wrong");
        showToast("答錯囉！點上方字格可退回重選");
        setTimeout(() => { if (!state.locked) renderSlots(); }, 420);
      }
    }

    function showFeedback(isCorrect, earned, openedCount) {
      state.totalElapsedSec += state.elapsedSec;
      els.fbEmoji.textContent = isCorrect ? "🎉" : "😅";
      els.fbTitle.textContent = isCorrect ? "答對啦！" : "已跳過此題";
      els.fbAnswer.textContent = state.currentQ.answer;
      els.fbScoreVal.textContent = isCorrect ? `+${earned}` : "0";
      els.fbTimeVal.textContent = `${state.elapsedSec.toFixed(1)}s`;
      els.fbOpenedVal.textContent = `${openedCount} 格`;
      els.fbDesc.textContent = state.currentQ.desc;
      const nextBtn = document.getElementById("cg-fbNextBtn");
      nextBtn.disabled = false;
      nextBtn.textContent =
        state.qIdx + 1 >= state.roundSize ? "查看總成績 🏆" : "下一題 ➔";
      els.feedbackModal.classList.remove("hidden");
    }

    function showFinalResult() {
      clearInterval(state.timerId);
      stopGamePet();
      SoundFX.finish();
      const avgOpen = state.correctCount > 0 ? (state.totalOpenedSum / state.correctCount) : 9;
      const ratio = state.totalScore / (state.roundSize * 1000);
      const rank = ratio >= 0.8 ? "👑 演藝圈透視神人"
        : ratio >= 0.62 ? "🔥 娛樂新聞總編輯"
        : ratio >= 0.42 ? "📺 電視兒童達人"
        : "😅 剛下山的新手觀眾";

      els.resRankBadge.textContent = `稱號：${rank}`;
      els.resTotalScore.textContent = state.totalScore.toLocaleString("en-US");
      els.resCorrect.textContent = `${state.correctCount}/${state.roundSize}`;
      els.resAvgOpen.textContent = `${avgOpen.toFixed(1)}格`;

      const isRankedMode = state.roundSize === 10;
      els.lbSubmitBox.classList.toggle("hidden", !isRankedMode);
      if (isRankedMode) {
        els.lbNickInput.value = lastNick;
        const ownedCards = COLLECTIBLES.filter(item => item.type === "card" && save.unlocks.includes(item.code));
        const defaultCard = ownedCards.find(item => item.code === save.equippedCard) || ownedCards[0];
        els.lbCardSelect.innerHTML = `<option value="">🚫 不放角色</option>` +
          ownedCards.map(item => `<option value="${escapeHtml(item.code)}">${escapeHtml(`[${item.rarity}] ${item.name}`)}</option>`).join("");
        els.lbCardSelect.value = defaultCard ? defaultCard.code : "";
        els.lbSaveBtn.disabled = false;
        els.lbSaveBtn.textContent = "💾 登錄排行";
        if (!bestRecord || state.totalScore > bestRecord.score) {
          bestRecord = { score: state.totalScore, correct: state.correctCount, avgOpen: Number(avgOpen.toFixed(1)) };
          try { localStorage.setItem(BEST_KEY, JSON.stringify(bestRecord)); } catch (e) {}
          els.resBestMsg.textContent = "🎉 突破隨機 10 題最高總分紀錄！";
        } else {
          els.resBestMsg.textContent = `10 題最高紀錄：${bestRecord.score.toLocaleString("en-US")} 分`;
        }
      } else {
        els.resBestMsg.textContent = "（完整 50 題闖關模式不列入 10 題排行榜）";
      }

      els.resultModal.classList.remove("hidden");
    }

    /* =========================================
       5. 事件綁定
       ========================================= */
    document.getElementById("cg-start50Btn").addEventListener("click", () => startGame(50));
    document.getElementById("cg-start10Btn").addEventListener("click", () => startGame(10));
    document.getElementById("cg-closeLbBtn").addEventListener("click", () => {
      SoundFX.click();
      els.lbModal.classList.add("hidden");
    });
    els.lbNickRollBtn.addEventListener("click", () => {
      els.lbNickInput.value = randomNickname();
    });
    els.lbSaveBtn.addEventListener("click", async () => {
      const name = (els.lbNickInput.value.trim() || "猜星達人").slice(0, 12);
      const card = els.lbCardSelect.value.trim();
      lastNick = name;
      save.lastNickname = name;
      persistSave();
      const avgOpen = state.correctCount > 0 ? Number((state.totalOpenedSum / state.correctCount).toFixed(1)) : 9.0;
      leaderboard.push({ name, score: state.totalScore, correct: state.correctCount, avgOpen });
      leaderboard.sort((a, b) => (b.score !== a.score ? b.score - a.score : (b.correct !== a.correct ? b.correct - a.correct : a.avgOpen - b.avgOpen)));
      leaderboard = leaderboard.slice(0, 20);
      try {
        localStorage.setItem(LB_KEY, JSON.stringify(leaderboard));
        localStorage.setItem(NICK_KEY, lastNick);
      } catch (e) {}
      els.lbSaveBtn.disabled = true;
      SoundFX.correct();
      els.lbSaveBtn.textContent = "上傳中...";
      try {
        const response = await fetch(GAS_WEB_APP_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            category: "celebrity",
            name,
            score: Number(state.totalScore || 0),
            time: Number(state.totalElapsedSec.toFixed(1)),
            card
          })
        });
        if (!response.ok) throw new Error(`Leaderboard submit failed: ${response.status}`);
        els.lbSaveBtn.textContent = "✓ 已登錄全服排行";
        showToast("🏆 已登錄全服藝人排行榜！");
      } catch (error) {
        console.error("Celebrity leaderboard submit failed", error);
        els.lbSaveBtn.textContent = "✓ 已存本機";
        showToast("⚠️ 本機已記錄，但全服排行上傳失敗");
      }
    });
    document.getElementById("cg-backMenuBtn").addEventListener("click", () => { SoundFX.click(); closeCelebGame(); });
    document.getElementById("cg-resHomeBtn").addEventListener("click", () => { SoundFX.click(); closeCelebGame(); });
    document.getElementById("cg-replayBtn").addEventListener("click", () => startGame(state.roundSize));

    document.getElementById("cg-autoFlipBtn").addEventListener("click", () => {
      if (state.locked) return;
      const closed = state.revealed.map((v, i) => (!v ? i : -1)).filter((i) => i >= 0);
      if (!closed.length) { showToast("全部 9 格都已經打開囉！"); return; }
      revealTile(closed[Math.floor(Math.random() * closed.length)]);
    });

    document.getElementById("cg-clearSlotsBtn").addEventListener("click", () => {
      if (state.locked) return;
      SoundFX.click();
      state.slots.forEach((s) => {
        if (s.bankIdx >= 0) state.bankChars[s.bankIdx].used = false;
        s.char = "";
        s.bankIdx = -1;
      });
      renderSlots();
      renderBank();
    });

    document.getElementById("cg-skipBtn").addEventListener("click", () => {
      if (state.locked) return;
      state.locked = true;
      clearInterval(state.timerId);
      SoundFX.wrong();
      showFeedback(false, 0, state.revealed.filter(Boolean).length);
    });

    document.getElementById("cg-fbNextBtn").addEventListener("click", () => {
      if (document.getElementById("cg-fbNextBtn").disabled) return;
      SoundFX.click();
      els.feedbackModal.classList.add("hidden");
      state.qIdx += 1;
      loadQuestion();
    });

    document.getElementById("cg-copyShareBtn").addEventListener("click", () => {
      const avgOpen = state.correctCount > 0 ? (state.totalOpenedSum / state.correctCount).toFixed(1) : "9.0";
      const txt =
        `⭐《九宮格猜藝人》挑戰戰績\n` +
        `🏆 總得分：${state.totalScore.toLocaleString("en-US")} 分（答對 ${state.correctCount}/${state.roundSize} 題）\n` +
        `🧩 平均只翻開 ${avgOpen} 格提示就猜中！\n` +
        `你敢不敢只看冷門作品猜藝人？`;
      try {
        const ta = document.createElement("textarea");
        ta.value = txt;
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast("📋 已複製戰績！快貼去 Threads 炫耀");
      } catch (e) {}
    });

    gameRoot.querySelectorAll(".sound-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const on = SoundFX.toggle();
        gameRoot.querySelectorAll(".sound-toggle-btn").forEach((b) => { b.textContent = on ? "🔊" : "🔇"; });
        if (on) SoundFX.click();
      });
    });

    renderBestMenu();
    document.addEventListener("celeb-start-game", event => {
      gameRoot.classList.remove("hidden");
      startGame(event.detail.size);
    });
    document.addEventListener("open-celeb-leaderboard", () => {
      showMenu();
      gameRoot.classList.add("hidden");
      window.openLeaderboardCategory("celebrity");
    });

    const closeCelebGame = () => {
      showMenu();
      gameRoot.classList.add("hidden");
    };
    document.getElementById("cg-celebExitMenuBtn").addEventListener("click", closeCelebGame);
    document.getElementById("cg-celebExitGameBtn").addEventListener("click", closeCelebGame);
  
})();
