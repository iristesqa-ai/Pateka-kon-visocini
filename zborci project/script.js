// DATA
const questionDatabase = [
  // 1. Нестравосоочување
  {
    question: "Што значи зборот „Нестравосоочување“?",
    options: ["неможност за соочување со определен став", "постојан страв од непознати ситуации", "храброст при соочување со опасност", "губење на надеж при тешкотии"],
    correctAnswer: "неможност за соочување со определен став",
    category: "Зборотворба"
  },
  {
    question: "неможност за соочување со определен став",
    options: ["Нестравосоочување", "Стравоубедување", "Безволност", "Самосожалување"],
    correctAnswer: "Нестравосоочување",
    category: "Зборотворба"
  },
  // 2. Југосапиенс
  {
    question: "Што значи зборот „Југосапиенс“?",
    options: ["човек роден во Југославија", "личност што живее на југ", "стар вид на јужноамерикански човек", "познавач на античката историја"],
    correctAnswer: "човек роден во Југославија",
    category: "Зборотворба"
  },
  {
    question: "човек роден во Југославија",
    options: ["Југосапиенс", "Јужњак", "Староседелец", "Балканец"],
    correctAnswer: "Југосапиенс",
    category: "Зборотворба"
  },
  // 3. Мислоред
  {
    question: "Што значи зборот „Мислоред“?",
    options: ["ред на некажани мисли", "состојба на ментален хаос", "брзо менување на идеи", "отворено кажување на ставови"],
    correctAnswer: "ред на некажани мисли",
    category: "Зборотворба"
  },
  {
    question: "ред на некажани мисли",
    options: ["Мислоред", "Апстракција", "Зборосплет", "Емозија"],
    correctAnswer: "Мислоред",
    category: "Зборотворба"
  },
  // 4. Чудотрагач
  {
    question: "Што значи зборот „Чудотрагач“?",
    options: ["личност во постојана потрага по чуда и неверојатни искуства", "човек што не верува во ништо необјасниво", "истражувач на стари митови и легенди", "создавач на сценски илузии"],
    correctAnswer: "личност во постојана потрага по чуда и неверојатни искуства",
    category: "Зборотворба"
  },
  {
    question: "личност во постојана потрага по чуда и неверојатни искуства",
    options: ["Чудотрагач", "Илузионист", "Фантазер", "Мечтател"],
    correctAnswer: "Чудотрагач",
    category: "Зборотворба"
  },
  // 5. Стравоубедување
  {
    question: "Што значи зборот „Стравоубедување“?",
    options: ["убедување со помош на страв", "надминување на страв преку разговор", "давање лажна надеж", "убедување преку логични факти"],
    correctAnswer: "убедување со помош на страв",
    category: "Зборотворба"
  },
  {
    question: "убедување со помош на страв",
    options: ["Стравоубедување", "Уцена", "Принуда", "Плашење"],
    correctAnswer: "Стравоубедување",
    category: "Зборотворба"
  },
  // 6. Разликоприфаќање
  {
    question: "Што значи зборот „Разликоприфаќање“?",
    options: ["прифаќање на одредена личност без наметнување на сопствениот светоглед", "прифаќање само на луѓе со слични ставови", "одбивање на туѓи мислења", "барање разлики меѓу пријателите"],
    correctAnswer: "прифаќање на одредена личност без наметнување на сопствениот светоглед",
    category: "Зборотворба"
  },
  {
    question: "прифаќање на одредена личност без наметнување на сопствениот светоглед",
    options: ["Разликоприфаќање", "Толеранција", "Мирољубивост", "Емпатија"],
    correctAnswer: "Разликоприфаќање",
    category: "Зборотворба"
  },
  // 7. Умиверзум
  {
    question: "Што значи зборот „Умиверзум“?",
    options: ["нашиот внатрешен свет", "целиот надворешен космос", "место каде што се раѓаат ѕвездите", "простор што нема граници"],
    correctAnswer: "нашиот внатрешен свет",
    category: "Зборотворба"
  },
  {
    question: "нашиот внатрешен свет",
    options: ["Умиверзум", "Микрокосмос", "Подсвест", "Духовност"],
    correctAnswer: "Умиверзум",
    category: "Зборотворба"
  },
  // 8. Преседенлик
  {
    question: "Што значи зборот „Преседенлик“?",
    options: ["човек што го преседил денот", "пресечена дрвена гранка", "човек што долго работел на едно место", "личност што се враќа од долг пат"],
    correctAnswer: "човек што го преседил денот",
    category: "Зборотворба"
  },
  {
    question: "човек што го преседил денот",
    options: ["Преседенлик", "Мрзливец", "Домосед", "Спијач"],
    correctAnswer: "Преседенлик",
    category: "Зборотворба"
  },
  // 9. Истовљубеници
  {
    question: "Што значи зборот „Истовљубеници“?",
    options: ["две или повеќе личности вљубени во иста појава, личност, уметност", "луѓе што имаат ист вкус за храна", "пар во кој секој ја сака само својата слобода", "пријатели кои имаат ист датум на раѓање"],
    correctAnswer: "две или повеќе личности вљубени во иста појава, личност, уметност",
    category: "Зборотворба"
  },
  {
    question: "две или повеќе личности вљубени во иста појава, личност, уметност",
    options: ["Истовљубеници", "Едномисленици", "Фанови", "Симпатизери"],
    correctAnswer: "Истовљубеници",
    category: "Зборотворба"
  },
  // 10. Каспероса
  {
    question: "Што значи зборот „Каспероса“?",
    options: ["прекинување на личен однос со некого со ненадејно повлекување", "прекрасна личност која зрачи со позитивна енергија", "долгогодишно пријателство без кавги", "враќање кај стара љубов по долго време"],
    correctAnswer: "прекинување на личен однос со некого со ненадејно повлекување",
    category: "Зборотворба"
  },
  {
    question: "прекинување на личен однос со некого со ненадејно повлекување",
    options: ["Каспероса", "Бришење", "Заборав", "Игнорирање"],
    correctAnswer: "Каспероса",
    category: "Зборотворба"
  },
  // 11. Екранка
  {
    question: "Што значи зборот „Екранка“?",
    options: ["брза дигитална слика од екранот на телефонот или компјутерот", "жена што работи на телевизија како презентер", "мала светлина на мониторот", "специјална заштитна фолија за екран"],
    correctAnswer: "брза дигитална слика од екранот на телефонот или компјутерот",
    category: "Зборотворба"
  },
  {
    question: "брза дигитална слика од екранот на телефонот или компјутерот",
    options: ["Екранка", "Слика", "Копија", "Фотографија"],
    correctAnswer: "Екранка",
    category: "Зборотворба"
  },
  // 12. Стивнина
  {
    question: "Што значи зборот „Стивнина“?",
    options: ["смирена мисла, она што доаѓа по апсолутна вистина", "силна бура по долг сушен период", "состојба пред заспивање", "недостиг на кислород на планина"],
    correctAnswer: "смирена мисла, она што доаѓа по апсолутна вистина",
    category: "Зборотворба"
  },
  {
    question: "смирена мисла, она што доаѓа по апсолутна вистина",
    options: ["Стивнина", "Тишина", "Просветлување", "Опуштеност"],
    correctAnswer: "Стивнина",
    category: "Зборотворба"
  },
  // 13. Дискобол
  {
    question: "Што значи зборот „Дискобол“?",
    options: ["болка од немање на диско", "повреда на ‘рбетот при танцување", "стара музичка плоча со гребнатинки", "чувство на замор по долга ноќна забава"],
    correctAnswer: "болка од немање на диско",
    category: "Зборотворба"
  },
  {
    question: "болка од немање на диско",
    options: ["Дискобол", "Музикопатија", "Носталгија", "Танцоманија"],
    correctAnswer: "Дискобол",
    category: "Зборотворба"
  },
  // 14. Риломанија
  {
    question: "Што значи зборот „Риломанија“?",
    options: ["зависник од гледање на кратки видеа на социјални мрежи", "страст кон собирање на стари книги", "опседнатост со снимање филмови на лента", "постојано купување на непотребни предмети"],
    correctAnswer: "зависник од гледање на кратки видеа на социјални мрежи",
    category: "Зборотворба"
  },
  {
    question: "зависник од гледање на кратки видеа на социјални мрежи",
    options: ["Риломанија", "Екранохолија", "Мрежоманија", "Зависност"],
    correctAnswer: "Риломанија",
    category: "Зборотворба"
  },
  // 15. Времестој
  {
    question: "Што значи зборот „Времестој“?",
    options: ["искуство кое застанало во времето", "временска машина од иднината", "апарат за точно мерење на времето", "губење на чувството за време"],
    correctAnswer: "искуство кое застанало во времето",
    category: "Зборотворба"
  },
  {
    question: "искуство кое застанало во времето",
    options: ["Времестој", "Спомен", "Вечност", "Миг"],
    correctAnswer: "Времестој",
    category: "Зборотворба"
  },
  // 16. Миротија
  {
    question: "Што значи зборот „Миротија“?",
    options: ["состојба на спокојно самување", "состојба на силен немир", "тивок договор меѓу двајца непријатели", "помирување со тешка судбина"],
    correctAnswer: "состојба на спокојно самување",
    category: "Зборотворба"
  },
  {
    question: "состојба на спокојно самување",
    options: ["Миротија", "Осаменост", "Изолација", "Медитација"],
    correctAnswer: "Миротија",
    category: "Зборотворба"
  }
];

const mountainThemes = [
  {
    name: "НИЏЕ",
    moodLines: [
      "Топла магла и мирни падини.",
      "Зеленило што се отвора со секој чекор.",
      "Чисто небо над тивка земја.",
      "Светлина што те води напред.",
      "Висина што не вика — туку шепоти.",
    ],
  },
  {
    name: "ОСОГОВСКИ ПЛАНИНИ",
    moodLines: [
      "Густа шума и длабоки сенки.",
      "Лисја што ја чуваат тишината.",
      "Патека со богата темнина и контраст.",
      "Терен што бара истрајност.",
      "Над шумата — чиста сила.",
    ],
  },
  {
    name: "БИСТРА",
    moodLines: [
      "Рамнотежа на зелено и воздух.",
      "Магла што тивко се движи низ доловите.",
      "Спокој со планински мирис.",
      "Стабилен ритам, сигурен чекор.",
      "Поглед што се смирува во далечина.",
    ],
  },
  {
    name: "ШАР ПЛАНИНА",
    moodLines: [
      "Ладен здив и светла тишина.",
      "Снег што го мери времето.",
      "Искри од мраз во далечината.",
      "Зимска магла и мирно небо.",
      "Белина што бара достоинство.",
    ],
  },
];

// VARIABLES
let playerHearts = 3;
let levelTime = 45;
let missedQuestions = [];
let isRetryingMissedQuestions = false;
let user = {
  name: "",
  email: "",
  age: "",
};

let currentScore = 0;
let currentLevel = 1;
let selectedMountain = "";
let currentQuestionIndex = 0;
let remainingTime = 45;
let bestScore = 0;
let bestMountainClimb = "—";

let currentStreak = 0;
let levelQuestions = [];
let usedQuestionIndices = [];
let timerIntervalId = null;
let answerLocked = false;
let questionStartRemainingTime = 0;
let hasSavedProgress = false;

let recoveryTargetSuccesses = 2;
let recoverySuccesses = 0;
let recoveryNeedlePercent = 0;
let recoveryNeedleDirection = 1;
let recoveryIntervalId = null;
let recoveryZoneStartPercent = 40;
let recoveryZoneWidthPercent = 18;

const totalLevels = 5;
const questionsPerLevel = 4;
const baseLevelTimeLimit = 45;
const timeDecreasePerLevel = 4;
const totalQuestionsInRun = totalLevels * questionsPerLevel;
const pointsPerCorrect = 10;
const userStorageKey = "korisnik";
const progressStorageKey = "zacuvanNapredok";
const globalBestScoreKey = "najdobarRezultat";
const globalBestMountainKey = "najdobraPlanina";

// FUNCTIONS
function getPersonalStorageKey(baseKey) {
  const userId = user.email ? user.email.trim().toLowerCase() : "gostin";
  return baseKey + ":" + userId;
}

function saveRegistration(event) {
  if (event) {
    event.preventDefault();
  }
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const age = document.getElementById("regAge").value.trim();

  if (name && email && age) {
    user = { name, email, age };
    hasSavedProgress = false;
    clearSavedProgress();
    localStorage.setItem(userStorageKey, JSON.stringify(user));
    localStorage.setItem("imeNaIgrac", user.name);
    loadBestScore();
    setScreen("mountainSelectScreen");
  }
}

function getSelectedTheme() {
  const foundTheme = mountainThemes.find((theme) => theme.name === selectedMountain);
  return foundTheme || mountainThemes[0];
}

function getMoodLineForLevel(levelNumber) {
  const theme = getSelectedTheme();
  const index = Math.min(theme.moodLines.length - 1, Math.max(0, levelNumber - 1));
  return theme.moodLines[index];
}

function showMountainPreview(mountainName) {
  const previewHero = document.getElementById("previewHero");
  const previewMountain = document.getElementById("previewMountain");
  const previewLine = document.getElementById("previewLine");
  const confirmMountainButton = document.getElementById("confirmMountainButton");

  selectedMountain = mountainName;
  if (previewHero) previewHero.setAttribute("data-theme", mountainName);
  if (previewMountain) previewMountain.textContent = mountainName;
  if (previewLine) previewLine.textContent = getMoodLineForLevel(1);
  if (confirmMountainButton) confirmMountainButton.disabled = !selectedMountain;
}

function resetCurrentRunState() {
  stopTimer();
  currentScore = 0;
  currentLevel = 1;
  currentQuestionIndex = 0;
  currentStreak = 0;
  playerHearts = 3;
  remainingTime = levelTime;
  levelQuestions = [];
  usedQuestionIndices = [];
  missedQuestions = [];
  isRetryingMissedQuestions = false;
  answerLocked = false;
  hasSavedProgress = false;
  updateHud();
}

function openMountainSelection() {
  resetCurrentRunState();
  const mountainToPreview = selectedMountain || "БИСТРА";
  const mountainRegions = document.querySelectorAll(".mkRegion");

  for (const region of mountainRegions) {
    const mountainName = region.getAttribute("data-mountain");
    region.classList.toggle("mkRegion--selected", mountainName === mountainToPreview);
  }

  showMountainPreview(mountainToPreview);
  setScreen("mountainSelectScreen");
}

function showIntroScreen() {
  const introMountainName = document.getElementById("introMountainName");
  const introMoodLine = document.getElementById("introMoodLine");
  const startClimbButton = document.getElementById("startClimbButton");

  if (introMountainName) introMountainName.textContent = selectedMountain;
  if (introMoodLine) {
    introMoodLine.textContent = getMoodLineForLevel(1);
  }
  if (startClimbButton) {
    startClimbButton.textContent = "Почни искачување";
  }

  setScreen("introScreen");
}

function getTimeLimitForLevel(levelNumber) {
  return levelTime;
}

function getDifficultyRangeForLevel(levelNumber) {
  if (levelNumber <= 1) return { min: 1, max: 2 };
  if (levelNumber === 2) return { min: 2, max: 3 };
  if (levelNumber === 3) return { min: 3, max: 4 };
  if (levelNumber === 4) return { min: 4, max: 5 };
  return { min: 5, max: 5 };
}

function getQuestionDifficulty(questionObject) {
  const difficultyValue = Number(questionObject.difficulty);
  return Number.isFinite(difficultyValue) ? difficultyValue : 1;
}

function shuffleArray(values) {
  const copiedValues = values.slice();
  for (let index = copiedValues.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    const swappedValue = copiedValues[index];
    copiedValues[index] = copiedValues[randomIndex];
    copiedValues[randomIndex] = swappedValue;
  }
  return copiedValues;
}

function updatePressureEffects() {
  const gameScreen = document.getElementById("gameScreen");
  if (!gameScreen) return;

  gameScreen.classList.remove("vibrate", "intense-vibrate");
  
  if (remainingTime > 0) {
    if (remainingTime < 5) {
      gameScreen.classList.add("intense-vibrate");
    } else if (remainingTime < 10) {
      gameScreen.classList.add("vibrate");
    }
  }
}

function updateTimerVisual() {
  const timeBarFill = document.getElementById("timeBarFill");
  const minimalTimerLine = document.getElementById("minimalTimerLine");
  const currentLimit = getTimeLimitForLevel(currentLevel);
  const ratio = Math.max(0, Math.min(1, remainingTime / currentLimit));

  if (timeBarFill) {
    timeBarFill.style.width = String(Math.round(ratio * 1000) / 10) + "%";
  }

  if (minimalTimerLine) {
    minimalTimerLine.style.width = String(Math.round(ratio * 1000) / 10) + "%";
    minimalTimerLine.style.opacity = String(0.1 + (ratio * 0.9));
  }
}

function updateRouteVisual() {
  const routeFill = document.getElementById("routeFill");
  const routeMarker = document.getElementById("routeMarker");

  const answeredInLevel = answerLocked ? currentQuestionIndex + 1 : currentQuestionIndex;
  const answeredTotal = (currentLevel - 1) * questionsPerLevel + answeredInLevel;
  const ratio = Math.max(0, Math.min(1, answeredTotal / totalQuestionsInRun));
  const percent = ratio * 100;

  if (routeFill) routeFill.style.width = String(percent) + "%";
  if (routeMarker) routeMarker.style.left = String(percent) + "%";
}

function saveGameProgress() {
  if (!user.name || !user.email) return;

  const progress = {
    user,
    selectedMountain,
    currentScore,
    currentLevel,
    playerHearts,
    currentStreak,
    usedQuestionIndices,
    bestScore,
    bestMountainClimb,
    savedAt: new Date().toISOString(),
  };

  localStorage.setItem(userStorageKey, JSON.stringify(user));
  localStorage.setItem(progressStorageKey, JSON.stringify(progress));
  localStorage.setItem(getPersonalStorageKey("napredok"), JSON.stringify(progress));
}

function loadSavedProgress() {
  const storedProgress = localStorage.getItem(progressStorageKey);
  if (!storedProgress) return false;

  try {
    const progress = JSON.parse(storedProgress);
    if (!progress || !progress.user || !progress.user.email) return false;

    const savedLevel = Number(progress.currentLevel) || 1;
    const savedHearts = Number(progress.playerHearts) || 0;
    const progressIsPlayable = Boolean(progress.selectedMountain && savedHearts > 0 && savedLevel >= 1 && savedLevel <= totalLevels);

    if (!progressIsPlayable) {
      clearSavedProgress();
      currentScore = 0;
      currentLevel = 1;
      currentStreak = 0;
      playerHearts = 3;
      usedQuestionIndices = [];
      hasSavedProgress = false;
      return false;
    }

    user = progress.user;
    selectedMountain = progress.selectedMountain || "";
    currentScore = Number(progress.currentScore) || 0;
    currentLevel = Math.min(totalLevels, Math.max(1, savedLevel));
    playerHearts = Math.min(3, Math.max(0, savedHearts));
    currentStreak = Number(progress.currentStreak) || 0;
    usedQuestionIndices = Array.isArray(progress.usedQuestionIndices) ? progress.usedQuestionIndices : [];
    bestScore = Number(progress.bestScore) || bestScore;
    bestMountainClimb = progress.bestMountainClimb || bestMountainClimb;
    hasSavedProgress = true;

    return hasSavedProgress;
  } catch {
    hasSavedProgress = false;
    return false;
  }
}

function clearSavedProgress() {
  localStorage.removeItem(progressStorageKey);
  if (user.email) localStorage.removeItem(getPersonalStorageKey("napredok"));
  hasSavedProgress = false;
}

function fillSavedUserForm() {
  const regName = document.getElementById("regName");
  const regEmail = document.getElementById("regEmail");
  const regAge = document.getElementById("regAge");
  const goToRegistrationBtn = document.getElementById("goToRegistration");

  if (regName && user.name) regName.value = user.name;
  if (regEmail && user.email) regEmail.value = user.email;
  if (regAge && user.age) regAge.value = user.age;

  if (goToRegistrationBtn && user.name) {
    goToRegistrationBtn.textContent = "Продолжи како " + user.name;
  }
}

function loadBestScore() {
  const storedUser = localStorage.getItem(userStorageKey);
  if (storedUser) {
    try {
      user = JSON.parse(storedUser);
    } catch {
      user = { name: "", email: "", age: "" };
    }
  }

  const personalBestKey = getPersonalStorageKey("najdobarRezultat");
  const personalMountainKey = getPersonalStorageKey("najdobraPlanina");
  const personalBestValue = localStorage.getItem(personalBestKey);
  const globalBestValue = localStorage.getItem(globalBestScoreKey);
  const parsedPersonalBest = Number(personalBestValue);
  const parsedGlobalBest = Number(globalBestValue);

  if (Number.isFinite(parsedPersonalBest) && personalBestValue !== null) {
    bestScore = parsedPersonalBest;
    bestMountainClimb = localStorage.getItem(personalMountainKey) || "—";
  } else {
    bestScore = Number.isFinite(parsedGlobalBest) ? parsedGlobalBest : 0;
    bestMountainClimb = localStorage.getItem(globalBestMountainKey) || "—";
  }

  updateBestScoreUi();
}

function saveBestScore() {
  if (currentScore > bestScore) {
    bestScore = currentScore;
    localStorage.setItem(globalBestScoreKey, String(bestScore));
    localStorage.setItem(globalBestMountainKey, String(selectedMountain));
    localStorage.setItem(getPersonalStorageKey("najdobarRezultat"), String(bestScore));
    localStorage.setItem(getPersonalStorageKey("najdobraPlanina"), String(selectedMountain));
    localStorage.setItem("licenNajdobarRezultat", String(bestScore));
    localStorage.setItem("imeNaIgrac", user.name || "Играч");
    bestMountainClimb = selectedMountain;
  }
  updateBestScoreUi();
}

function updateBestScoreUi() {
  const bestScoreValue = document.getElementById("bestScoreValue");
  const finalBestScoreValue = document.getElementById("finalBestScoreValue");
  const bestMountainValue = document.getElementById("bestMountainValue");
  const homeBestScoreValue = document.getElementById("homeBestScoreValue");
  const homeBestPlayerValue = document.getElementById("homeBestPlayerValue");
  if (bestScoreValue) bestScoreValue.textContent = String(bestScore);
  if (finalBestScoreValue) finalBestScoreValue.textContent = String(bestScore);
  if (bestMountainValue) bestMountainValue.textContent = bestMountainClimb || "—";
  if (homeBestScoreValue) homeBestScoreValue.textContent = String(bestScore);
  if (homeBestPlayerValue) homeBestPlayerValue.textContent = "Играч: " + (user.name || "—");
}

function startGame() {
  stopTimer();
  clearSavedProgress();
  currentScore = 0;
  currentLevel = 1;
  currentQuestionIndex = 0;
  currentStreak = 0;
  playerHearts = 3;
  usedQuestionIndices = [];
  missedQuestions = [];
  isRetryingMissedQuestions = false;

  const appRoot = document.querySelector(".app");
  if (appRoot) appRoot.setAttribute("data-theme", selectedMountain);
  document.body.setAttribute("data-theme", selectedMountain);

  setScreen("gameScreen");
  window.setTimeout(() => {
    beginLevel();
  }, 520);
}

function resumeSavedGame() {
  stopTimer();
  missedQuestions = [];
  levelQuestions = [];
  currentQuestionIndex = 0;
  isRetryingMissedQuestions = false;
  answerLocked = false;

  const appRoot = document.querySelector(".app");
  if (appRoot) appRoot.setAttribute("data-theme", selectedMountain);
  document.body.setAttribute("data-theme", selectedMountain);

  setScreen("gameScreen");
  window.setTimeout(() => {
    beginLevel();
  }, 520);
}

function showLevelTransition() {
  const transitionOverlay = document.getElementById("transitionOverlay");
  const transitionSmall = document.getElementById("transitionSmall");
  const transitionBig = document.getElementById("transitionBig");
  const transitionLine = document.getElementById("transitionLine");

  if(transitionSmall) transitionSmall.textContent = "НИВО " + currentLevel;
  if(transitionBig) transitionBig.textContent = selectedMountain;
  if(transitionLine) transitionLine.textContent = getMoodLineForLevel(currentLevel);

  if(transitionOverlay) {
    transitionOverlay.classList.add("transition--active");
  }

  window.setTimeout(() => {
    if(transitionOverlay) transitionOverlay.classList.remove("transition--active");
    beginLevel();
  }, 1200);
}

function beginLevel() {
  remainingTime = levelTime;
  currentQuestionIndex = 0;
  answerLocked = false;
  missedQuestions = [];
  isRetryingMissedQuestions = false;

  levelQuestions = pickQuestionsForLevel(questionsPerLevel);
  updateHud();
  showQuestion();
  saveGameProgress();
  startTimer();
}

function pickQuestionsForLevel(count) {
  const difficulty = getDifficultyRangeForLevel(currentLevel);

  if (usedQuestionIndices.length >= questionDatabase.length - count) {
    usedQuestionIndices = [];
  }

  const possibleIndices = [];
  for (let index = 0; index < questionDatabase.length; index += 1) {
    if (usedQuestionIndices.includes(index)) continue;
    const questionObject = questionDatabase[index];
    const questionDifficulty = getQuestionDifficulty(questionObject);
    if (questionDifficulty >= difficulty.min && questionDifficulty <= difficulty.max) {
      possibleIndices.push(index);
    }
  }

  let pickedIndices = shuffleArray(possibleIndices).slice(0, count);

  if (pickedIndices.length < count) {
    const fallbackIndices = [];
    for (let index = 0; index < questionDatabase.length; index += 1) {
      if (usedQuestionIndices.includes(index)) continue;
      fallbackIndices.push(index);
    }
    pickedIndices = pickedIndices.concat(shuffleArray(fallbackIndices).slice(0, count - pickedIndices.length));
  }

  if (pickedIndices.length < count) {
    usedQuestionIndices = [];
    const allQuestionIndices = [];
    for (let index = 0; index < questionDatabase.length; index += 1) {
      allQuestionIndices.push(index);
    }
    pickedIndices = shuffleArray(allQuestionIndices).slice(0, count);
  }

  for (const index of pickedIndices) usedQuestionIndices.push(index);
  return pickedIndices.map((index) => questionDatabase[index]);
}

function showQuestion() {
  answerLocked = false;
  const currentQuestion = levelQuestions[currentQuestionIndex];
  if (!currentQuestion) {
    levelQuestions = pickQuestionsForLevel(questionsPerLevel);
    currentQuestionIndex = 0;
    showQuestion();
    return;
  }
  questionStartRemainingTime = remainingTime;

  const questionCard = document.getElementById("questionCard");
  const questionText = document.getElementById("questionText");
  const categoryPill = document.getElementById("categoryPill");
  const moodLine = document.getElementById("moodLine");
  const optionsBox = document.getElementById("optionsBox");
  const feedbackText = document.getElementById("feedbackText");
  const nextButton = document.getElementById("nextButton");

  if (moodLine) moodLine.textContent = getMoodLineForLevel(currentLevel);
  if (categoryPill) categoryPill.textContent = currentQuestion.category;
  if (questionText) questionText.textContent = currentQuestion.question;
  if (feedbackText) {
    feedbackText.textContent = " ";
    feedbackText.classList.remove("feedback--good", "feedback--bad");
  }
  if (nextButton) nextButton.disabled = true;

  if (questionCard) {
    questionCard.classList.remove("question-slide");
    void questionCard.offsetWidth;
    questionCard.classList.add("question-slide");
  }

  if (optionsBox) {
    optionsBox.innerHTML = "";
  }

  const shuffledOptions = shuffleOptions(currentQuestion.options);
  for (const optionText of shuffledOptions) {
    const optionButton = document.createElement("button");
    optionButton.type = "button";
    optionButton.className = "option";
    optionButton.textContent = optionText;
    optionButton.addEventListener("click", () => checkAnswer(optionText));
    if (optionsBox) optionsBox.appendChild(optionButton);
  }

  updateHud();
}

function shuffleOptions(options) {
  return shuffleArray(options);
}

function checkAnswer(selectedAnswer) {
  if (answerLocked) return;
  answerLocked = true;

  const currentQuestion = levelQuestions[currentQuestionIndex];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  const optionsBox = document.getElementById("optionsBox");
  const feedbackText = document.getElementById("feedbackText");
  const nextButton = document.getElementById("nextButton");
  const card = document.querySelector("#gameScreen .card");

  for (const optionButton of optionsBox.querySelectorAll("button.option")) {
    const optionValue = optionButton.textContent;
    optionButton.disabled = true;

    if (optionValue === currentQuestion.correctAnswer) {
      optionButton.classList.add("option--good");
    } else if (optionValue === selectedAnswer && !isCorrect) {
      optionButton.classList.add("option--bad");
    }
  }

  const timeUsedSeconds = Math.max(0, questionStartRemainingTime - remainingTime);

  if (isCorrect) {
    currentStreak += 1;
    updateScore(true, timeUsedSeconds);
    if(feedbackText){
      feedbackText.textContent = "Точно. Одржи го ритамот.";
      feedbackText.classList.add("feedback--good");
    }
  } else {
    currentStreak = 0;
    missedQuestions.push(currentQuestion);
    updateScore(false, timeUsedSeconds);
    if(feedbackText){
      feedbackText.textContent = "Неточно. Точниот одговор е: „" + currentQuestion.correctAnswer + "“.";
      feedbackText.classList.add("feedback--bad");
    }

    if (card) card.classList.add("card--shake");
    if (optionsBox) optionsBox.classList.add("options--shake");
    window.setTimeout(() => {
      if (card) card.classList.remove("card--shake");
      if (optionsBox) optionsBox.classList.remove("options--shake");
    }, 340);
  }

  if(nextButton) nextButton.disabled = false;
  updateHud();
  saveGameProgress();

  window.setTimeout(() => {
    goToNextQuestionOrLevel();
  }, 800);
}

function updateScore(isCorrect, timeUsedSeconds) {
  if (!isCorrect) return;

  const fastBonus = Math.max(0, 5 - timeUsedSeconds);
  const streakMultiplier = 1 + Math.min(1, (currentStreak - 1) * 0.12);
  const gainedPoints = Math.round((pointsPerCorrect + fastBonus) * streakMultiplier);
  currentScore += gainedPoints;
}

function showClimbingMap(isLoss = false) {
  setScreen("climbingMapScreen");
  const mapScreen = document.getElementById("climbingMapScreen");
  const avatar = document.getElementById("ascentAvatar");
  const title = document.getElementById("ascentTitle");
  const bg = document.getElementById("climbingMapBg");
  const altitudeMeter = document.getElementById("altitudeMeter");

  if (!mapScreen || !avatar || !title || !bg) {
    if (isLoss) endGame("ИЗГУБИВТЕ");
    else if (currentLevel >= totalLevels) endGame("ПОБЕДА");
    else { beginLevel(); setScreen("gameScreen"); }
    return;
  }

  bg.className = ""; 
  if (selectedMountain === 'ШАР ПЛАНИНА') bg.classList.add("bg-filter-shar");
  else if (selectedMountain === 'НИЏЕ') bg.classList.add("bg-filter-nidze");
  else if (selectedMountain === 'БИСТРА') bg.classList.add("bg-filter-bistra");
  else if (selectedMountain === 'ОСОГОВСКИ ПЛАНИНИ') bg.classList.add("bg-filter-osogovo");

  title.style.opacity = "0";
  title.className = "end-title";
  mapScreen.classList.remove("massive-shake");
  
  if (isLoss) {
    const coordMap = {
      1: {bottom: "22%", left: "22%"},
      2: {bottom: "38%", left: "41%"},
      3: {bottom: "53%", left: "56%"},
      4: {bottom: "68%", left: "66%"},
      5: {bottom: "86%", left: "81%"}
    };
    const cNode = coordMap[Math.min(currentLevel, 5)] || coordMap[1];
    avatar.style.transition = "none";
    avatar.style.bottom = cNode.bottom;
    avatar.style.left = cNode.left;

    window.setTimeout(() => {
      mapScreen.classList.add("massive-shake");
      avatar.style.transition = "bottom 2.5s cubic-bezier(0.5, 0, 1, 1), left 2.5s cubic-bezier(0.5, 0, 1, 1), transform 2.5s linear";
      avatar.style.bottom = "0%";
      avatar.style.left = "50%";
      avatar.style.transform = "translate(-50%, 50%) rotate(720deg)";
      
      window.setTimeout(() => {
        title.textContent = "ИЗГУБИВТЕ";
        title.style.opacity = "1";
      }, 1500);
    }, 100);
    return;
  }

  const startLevel = Math.max(1, currentLevel - 1);
  const targetLevel = Math.min(5, currentLevel);
  const coordMap = {
    1: {bottom: "22%", left: "22%", alt: 800},
    2: {bottom: "38%", left: "41%", alt: 1200},
    3: {bottom: "53%", left: "56%", alt: 1800},
    4: {bottom: "68%", left: "66%", alt: 2400},
    5: {bottom: "86%", left: "81%", alt: 2750}
  };

  const startCoord = coordMap[startLevel];
  const endCoord = coordMap[targetLevel];
  
  avatar.style.transition = "none";
  avatar.style.bottom = startCoord.bottom;
  avatar.style.left = startCoord.left;
  avatar.style.transform = "translate(-50%, 50%) rotate(0deg)";

  if(altitudeMeter) altitudeMeter.textContent = `Висина: ${startCoord.alt} м`;

  for(let i=1; i<=5; i++) {
    const cp = document.getElementById(`cp${i}`);
    if(cp) {
      if(i <= startLevel) cp.classList.add("reached");
      else cp.classList.remove("reached");
    }
  }

  window.setTimeout(() => {
    avatar.style.transition = "bottom 2.5s cubic-bezier(0.4, 0, 0.2, 1), left 2.5s cubic-bezier(0.4, 0, 0.2, 1)";
    avatar.style.bottom = endCoord.bottom;
    avatar.style.left = endCoord.left;

    let altTicks = 0;
    const altInterval = window.setInterval(() => {
      altTicks++;
      const currentAlt = startCoord.alt + (endCoord.alt - startCoord.alt) * (altTicks / 30);
      if(altitudeMeter) altitudeMeter.textContent = `Висина: ${Math.floor(currentAlt)} м`;
      if (altTicks >= 30) {
         window.clearInterval(altInterval);
         if(altitudeMeter) altitudeMeter.textContent = `Висина: ${endCoord.alt} м`;
      }
    }, 2500 / 30);

    const nextCp = document.getElementById(`cp${targetLevel}`);
    if(nextCp) nextCp.classList.add("reached");

    if (currentLevel > totalLevels) {
      window.setTimeout(() => {
        title.textContent = "ПОБЕДА";
        title.style.opacity = "1";
        title.classList.add("glow");
      }, 2600);
    } else {
      window.setTimeout(() => {
        beginLevel();
        setScreen("gameScreen");
      }, 4000);
    }
  }, 100);
}

function updateTimer() {
  remainingTime -= 1;
  if (remainingTime <= 0) {
    remainingTime = 0;
    stopTimer();
    failCurrentLevel();
    return;
  }
  updateTimerVisual();
  updatePressureEffects();
  updateHud();
}

function failCurrentLevel() {
  playerHearts -= 1;
  missedQuestions = [];
  isRetryingMissedQuestions = false;
  updateHud();

  if (playerHearts <= 0) {
    clearSavedProgress();
    showGameOver();
    return;
  }

  saveGameProgress();
  showLevelCompleteScreen("Времето истече. Изгуби еден живот и повторно го започнуваш нивото.");
}

function startTimer() {
  stopTimer();
  timerIntervalId = window.setInterval(updateTimer, 1000);
  updateTimerVisual();
  updatePressureEffects();
  updateHud();
}

function stopTimer() {
  if (timerIntervalId !== null) {
    window.clearInterval(timerIntervalId);
    timerIntervalId = null;
  }
}

function goToNextQuestionOrLevel() {
  if (!answerLocked) return;

  const nextButton = document.getElementById("nextButton");
  if(nextButton) nextButton.disabled = true;

  currentQuestionIndex += 1;

  if (currentQuestionIndex >= levelQuestions.length) {
    if (!isRetryingMissedQuestions && missedQuestions.length > 0 && remainingTime > 0) {
      levelQuestions = missedQuestions;
      missedQuestions = [];
      currentQuestionIndex = 0;
      isRetryingMissedQuestions = true;
      showQuestion();
      return;
    }

    if (missedQuestions.length > 0) {
      playerHearts -= 1;
      updateHud();
    }

    stopTimer();
    const levelFailed = missedQuestions.length > 0;
    missedQuestions = [];
    isRetryingMissedQuestions = false;

    if (playerHearts <= 0) {
      clearSavedProgress();
      showGameOver();
    } else if (levelFailed) {
      saveGameProgress();
      showLevelCompleteScreen("Не беа точни сите прашања. Изгуби еден живот и повторно го започнуваш нивото.");
    } else {
      const completedLevel = currentLevel;
      currentLevel += 1;
      if (currentLevel > totalLevels) {
        clearSavedProgress();
        showCheckpointCutscene(4, 5, showVictory, true);
      } else {
        saveGameProgress();
        const fromCheckpoint = Math.max(0, completedLevel - 1);
        const toCheckpoint = Math.min(5, completedLevel);
        showCheckpointCutscene(fromCheckpoint, toCheckpoint, () => {
          setScreen("gameScreen");
          window.setTimeout(() => {
            beginLevel();
          }, 520);
        });
      }
    }
    return;
  }

  showQuestion();
}

function showLevelCompleteScreen(customMessage) {
  const lcKicker = document.getElementById("lcKicker");
  const lcTitle = document.getElementById("lcTitle");
  const lcMood = document.getElementById("lcMood");
  const lcScore = document.getElementById("lcScore");
  const lcHearts = document.getElementById("lcHearts");
  const lcNextLevel = document.getElementById("lcNextLevel");

  if (lcKicker) lcKicker.textContent = customMessage ? "НИВОТО НЕ Е ОСВОЕНО" : "НИВО ЗАВРШЕНО";
  if (lcTitle) lcTitle.textContent = customMessage ? "Повтори го искачувањето" : "Поминат дел од " + selectedMountain;
  if (lcMood) lcMood.textContent = customMessage || getMoodLineForLevel(Math.max(1, currentLevel - 1));
  if (lcScore) lcScore.textContent = String(currentScore);
  if (lcHearts) lcHearts.textContent = "❤".repeat(playerHearts);
  if (lcNextLevel) lcNextLevel.textContent = String(currentLevel);

  saveGameProgress();
  setScreen("levelCompleteScreen");
}

function getCheckpointPosition(checkpointNumber) {
  const positions = {
    0: { bottom: "12%", left: "11%", altitude: 600 },
    1: { bottom: "22%", left: "22%", altitude: 800 },
    2: { bottom: "38%", left: "41%", altitude: 1200 },
    3: { bottom: "53%", left: "56%", altitude: 1800 },
    4: { bottom: "68%", left: "66%", altitude: 2400 },
    5: { bottom: "86%", left: "81%", altitude: 2750 },
  };

  return positions[checkpointNumber] || positions[0];
}

function setClimbingBackground() {
  const background = document.getElementById("climbingMapBg");
  if (!background) return;

  background.className = "";

  if (selectedMountain === "ШАР ПЛАНИНА") background.classList.add("bg-mountain-shar");
  if (selectedMountain === "БИСТРА") background.classList.add("bg-mountain-bistra");
  if (selectedMountain === "ОСОГОВСКИ ПЛАНИНИ") background.classList.add("bg-mountain-osogovski");
  if (selectedMountain === "НИЏЕ") background.classList.add("bg-mountain-nidze");
}

function showCheckpointCutscene(fromCheckpoint, toCheckpoint, onComplete, isFinalClimb = false) {
  stopTimer();
  setScreen("climbingMapScreen");
  setClimbingBackground();

  const avatar = document.getElementById("ascentAvatar");
  const title = document.getElementById("ascentTitle");
  const altitudeMeter = document.getElementById("altitudeMeter");
  const startPosition = getCheckpointPosition(fromCheckpoint);
  const endPosition = getCheckpointPosition(toCheckpoint);

  if (!avatar) {
    window.setTimeout(onComplete, 1200);
    return;
  }

  if (title) {
    title.textContent = isFinalClimb ? "ПОСЛЕДЕН ЧЕКОР" : "НИВО " + String(Math.max(1, toCheckpoint - 1)) + " ЗАВРШЕНО";
    title.className = "end-title cutscene-title";
    title.style.opacity = "1";
  }

  for (let checkpointNumber = 0; checkpointNumber <= 5; checkpointNumber += 1) {
    const checkpoint = document.getElementById("cp" + checkpointNumber);
    if (!checkpoint) continue;
    checkpoint.classList.remove("reached", "active");
    if (checkpointNumber <= fromCheckpoint) checkpoint.classList.add("reached");
    if (checkpointNumber === toCheckpoint) checkpoint.classList.add("active");
  }

  avatar.style.transition = "none";
  avatar.style.left = startPosition.left;
  avatar.style.bottom = startPosition.bottom;
  avatar.style.transform = "translate(-50%, 50%)";
  if (altitudeMeter) altitudeMeter.textContent = "ВИСИНА: " + startPosition.altitude + "м";

  window.setTimeout(() => {
    avatar.style.transition = "left 2.8s cubic-bezier(0.4, 0, 0.2, 1), bottom 2.8s cubic-bezier(0.4, 0, 0.2, 1)";
    avatar.style.left = endPosition.left;
    avatar.style.bottom = endPosition.bottom;

    const altitudeSteps = 36;
    let altitudeStep = 0;
    const altitudeTimer = window.setInterval(() => {
      altitudeStep += 1;
      const altitudeProgress = altitudeStep / altitudeSteps;
      const currentAltitude = startPosition.altitude + (endPosition.altitude - startPosition.altitude) * altitudeProgress;
      if (altitudeMeter) altitudeMeter.textContent = "ВИСИНА: " + Math.round(currentAltitude) + "м";

      if (altitudeStep >= altitudeSteps) {
        window.clearInterval(altitudeTimer);
        if (altitudeMeter) altitudeMeter.textContent = "ВИСИНА: " + endPosition.altitude + "м";
      }
    }, 2800 / altitudeSteps);

    window.setTimeout(() => {
      const reachedCheckpoint = document.getElementById("cp" + toCheckpoint);
      if (reachedCheckpoint) reachedCheckpoint.classList.add("reached");
    }, 2400);

    window.setTimeout(() => {
      if (typeof onComplete === "function") onComplete();
    }, isFinalClimb ? 3600 : 3400);
  }, 350);
}

function showGameOver() {
  clearVictoryConfetti();
  endGame("Искачувањето заврши. Планината остана пред тебе, но патеката може повторно да се отвори.", "КРАЈ НА ИГРАТА");
}

function showVictory() {
  launchVictoryConfetti();
  endGame("Го освои врвот. Зборовите станаа чекори, а чекорите победа.", "ПОБЕДА");
}

function clearVictoryConfetti() {
  const existingConfetti = document.querySelector(".victory-confetti");
  if (existingConfetti) existingConfetti.remove();
}

function launchVictoryConfetti() {
  clearVictoryConfetti();

  const confettiContainer = document.createElement("div");
  confettiContainer.className = "victory-confetti";
  confettiContainer.setAttribute("aria-hidden", "true");

  const confettiColors = ["#b51f2a", "#15110d", "#7a4a24", "#2f6f4f"];
  const confettiCount = 90;

  for (let index = 0; index < confettiCount; index += 1) {
    const confettiPiece = document.createElement("span");
    const randomColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    const randomLeft = Math.random() * 100;
    const randomDelay = Math.random() * 1.8;
    const randomDuration = 3.8 + Math.random() * 2.4;
    const randomSize = 7 + Math.random() * 8;
    const randomDrift = -40 + Math.random() * 80;
    const randomRotation = Math.floor(180 + Math.random() * 540);

    confettiPiece.className = "victory-confetti__piece";
    confettiPiece.style.backgroundColor = randomColor;
    confettiPiece.style.left = randomLeft + "vw";
    confettiPiece.style.width = randomSize + "px";
    confettiPiece.style.height = randomSize * 1.8 + "px";
    confettiPiece.style.animationDelay = randomDelay + "s";
    confettiPiece.style.animationDuration = randomDuration + "s";
    confettiPiece.style.setProperty("--confetti-drift", randomDrift + "px");
    confettiPiece.style.setProperty("--confetti-rotation", randomRotation + "deg");

    confettiContainer.appendChild(confettiPiece);
  }

  document.body.appendChild(confettiContainer);

  window.setTimeout(() => {
    clearVictoryConfetti();
  }, 7200);
}

function endGame(messageText, titleText) {
  stopTimer();
  saveBestScore();

  const endMessage = document.getElementById("endMessage");
  const finalScoreValue = document.getElementById("finalScoreValue");
  const endTitle = document.getElementById("endTitle");
  const endKicker = document.getElementById("endKicker");
  const finalMountainValue = document.getElementById("finalMountainValue");
  const finalLevelValue = document.getElementById("finalLevelValue");

  if (endKicker) endKicker.textContent = "КРАЈ НА ИСКАЧУВАЊЕТО";
  if (endTitle) endTitle.textContent = titleText || "Искачувањето заврши";
  if (endMessage) endMessage.textContent = messageText;
  if (finalScoreValue) finalScoreValue.textContent = String(currentScore);
  if (finalMountainValue) finalMountainValue.textContent = selectedMountain || "—";
  if (finalLevelValue) finalLevelValue.textContent = String(Math.min(currentLevel, totalLevels));
  updateBestScoreUi();

  setScreen("endScreen");
}

function restartGame() {
  clearSavedProgress();
  clearVictoryConfetti();
  startGame();
}

function setScreen(activeScreenId) {
  const screens = document.querySelectorAll(".screen");
  for (const screen of screens) {
    screen.classList.remove("active-screen", "screen--active");
  }

  const activeScreen = document.getElementById(activeScreenId);
  if (activeScreen) {
    activeScreen.classList.add("active-screen");
  }

  const appRoot = document.querySelector(".app");
  if (appRoot) appRoot.setAttribute("data-screen", activeScreenId);
}

function updateHud() {
  const levelValue = document.getElementById("levelValue");
  const mountainValue = document.getElementById("mountainValue");
  const timeValue = document.getElementById("timeValue");
  const scoreValue = document.getElementById("scoreValue");
  const streakValue = document.getElementById("streakValue");
  const questionCounterValue = document.getElementById("questionCounterValue");
  const minimalHearts = document.getElementById("minimalHearts");
  const heartsValue = document.getElementById("heartsValue");

  if(levelValue) levelValue.textContent = String(currentLevel);
  if(mountainValue) mountainValue.textContent = selectedMountain;
  if(timeValue) timeValue.textContent = String(remainingTime);
  if(scoreValue) scoreValue.textContent = String(currentScore);
  if(streakValue) streakValue.textContent = String(currentStreak);
  if(questionCounterValue) questionCounterValue.textContent = String(currentQuestionIndex + 1) + "/" + String(levelQuestions.length);
  if(heartsValue) heartsValue.textContent = "❤".repeat(playerHearts) + "♡".repeat(3 - playerHearts);

  if (minimalHearts) {
    let heartsHtml = "";
    for (let i = 0; i < 3; i++) {
        if (i < playerHearts) {
            heartsHtml += '<span style="color:#e05252; font-size:20px; text-shadow:0 2px 4px rgba(0,0,0,0.1);">❤</span>';
        } else {
            heartsHtml += '<span style="color:#d1d5db; font-size:20px; opacity:0.5;">❤</span>';
        }
    }
    minimalHearts.innerHTML = heartsHtml;
  }

  updateTimerVisual();
  updateRouteVisual();
}

function backToStart() {
  stopTimer();
  saveGameProgress();
  clearVictoryConfetti();
  setScreen("startScreen");
}

// EVENT LISTENERS
document.addEventListener("DOMContentLoaded", () => {
  loadBestScore();
  loadSavedProgress();
  updateBestScoreUi();
  fillSavedUserForm();

  const openMountainSelectButton = document.getElementById("openMountainSelectButton");
  const nextButton = document.getElementById("nextButton");
  const registrationForm = document.getElementById("registrationForm");
  const goToRegistrationBtn = document.getElementById("goToRegistration");

  if (goToRegistrationBtn) {
    goToRegistrationBtn.addEventListener("click", () => {
      if (user.name && user.email) {
        openMountainSelection();
      } else {
        setScreen("registrationScreen");
      }
    });
  }

  if (registrationForm) {
    registrationForm.addEventListener("submit", saveRegistration);
  }
  const restartButton = document.getElementById("restartButton");
  const backToStartButton = document.getElementById("backToStartButton");
  const regBackBtn = document.getElementById("regBackBtn");
  const backToRegFromSelect = document.getElementById("backToRegFromSelect");
  const confirmMountainButton = document.getElementById("confirmMountainButton");
  const mountainRegions = document.querySelectorAll(".mkRegion");
  const recoveryClickButton = document.getElementById("recoveryClickButton");
  const recoveryGiveUpButton = document.getElementById("recoveryGiveUpButton");
  const startClimbButton = document.getElementById("startClimbButton");
  const continueClimbButton = document.getElementById("continueClimbButton");
  const backToSelectFromIntro = document.getElementById("backToSelectFromIntro");

  if (openMountainSelectButton) {
    openMountainSelectButton.addEventListener("click", () => {
      openMountainSelection();
    });
  }

  if (nextButton) nextButton.addEventListener("click", goToNextQuestionOrLevel);
  if (restartButton) restartButton.addEventListener("click", restartGame);
  if (backToStartButton) backToStartButton.addEventListener("click", backToStart);
  if (regBackBtn) regBackBtn.addEventListener("click", backToStart);
  
  if (backToRegFromSelect) {
    backToRegFromSelect.addEventListener("click", () => {
      setScreen("registrationScreen");
    });
  }

  if (confirmMountainButton) {
    confirmMountainButton.addEventListener("click", () => {
      if (!selectedMountain) return;
      resetCurrentRunState();
      showIntroScreen();
    });
  }

  if (startClimbButton) {
    startClimbButton.addEventListener("click", startGame);
  }

  if (continueClimbButton) {
    continueClimbButton.addEventListener("click", () => {
      setScreen("gameScreen");
      window.setTimeout(() => {
        beginLevel();
      }, 520);
    });
  }

  if (backToSelectFromIntro) {
    backToSelectFromIntro.addEventListener("click", () => setScreen("mountainSelectScreen"));
  }

  if (mountainRegions) {
    for (const region of mountainRegions) {
      region.addEventListener("mouseenter", () => {
        const mountainName = region.getAttribute("data-mountain");
        if (!mountainName) return;
        showMountainPreview(mountainName);
      });

      region.addEventListener("click", () => {
        const mountainName = region.getAttribute("data-mountain");
        if (!mountainName) return;
        for (const otherRegion of mountainRegions) otherRegion.classList.remove("mkRegion--selected");
        region.classList.add("mkRegion--selected");
        showMountainPreview(mountainName);
      });
    }
  }

  if (recoveryClickButton) recoveryClickButton.addEventListener("click", handleRecoveryClick);
  if (recoveryGiveUpButton) recoveryGiveUpButton.addEventListener("click", failRecovery);

  setScreen("startScreen");
});

function startRecoveryMinigame() {
  const recoveryOverlay = document.getElementById("recoveryOverlay");
  const recoveryZone = document.getElementById("recoveryZone");
  const recoveryNeedle = document.getElementById("recoveryNeedle");
  const recoveryStatus = document.getElementById("recoveryStatus");

  if (!recoveryOverlay || !recoveryZone || !recoveryNeedle || !recoveryStatus) {
    endGame("Времето истече. Планината остана погоре, но можеш да се вратиш посилен/а.");
    return;
  }

  recoverySuccesses = 0;
  recoveryNeedlePercent = 0;
  recoveryNeedleDirection = 1;
  recoveryZoneStartPercent = 32 + Math.floor(Math.random() * 28);
  recoveryZoneWidthPercent = 16 + Math.floor(Math.random() * 10);

  recoveryZone.style.left = String(recoveryZoneStartPercent) + "%";
  recoveryZone.style.width = String(recoveryZoneWidthPercent) + "%";
  recoveryNeedle.style.left = "0%";
  recoveryStatus.textContent = "Обиди: 0/" + String(recoveryTargetSuccesses);

  recoveryOverlay.classList.add("recovery--active");
  recoveryOverlay.setAttribute("aria-hidden", "false");

  stopRecoveryLoop();
  recoveryIntervalId = window.setInterval(() => {
    recoveryNeedlePercent += recoveryNeedleDirection * 1.6;
    if (recoveryNeedlePercent >= 100) {
      recoveryNeedlePercent = 100;
      recoveryNeedleDirection = -1;
    }
    if (recoveryNeedlePercent <= 0) {
      recoveryNeedlePercent = 0;
      recoveryNeedleDirection = 1;
    }
    recoveryNeedle.style.left = String(recoveryNeedlePercent) + "%";
  }, 16);

  window.setTimeout(() => {
    if (recoveryOverlay.classList.contains("recovery--active")) {
      failRecovery();
    }
  }, 12000);
}

function stopRecoveryLoop() {
  if (recoveryIntervalId !== null) {
    window.clearInterval(recoveryIntervalId);
    recoveryIntervalId = null;
  }
}

function handleRecoveryClick() {
  const recoveryStatus = document.getElementById("recoveryStatus");
  const inZone =
    recoveryNeedlePercent >= recoveryZoneStartPercent &&
    recoveryNeedlePercent <= recoveryZoneStartPercent + recoveryZoneWidthPercent;

  if (inZone) {
    recoverySuccesses += 1;
    if (recoveryStatus) recoveryStatus.textContent = "Обиди: " + recoverySuccesses + "/" + String(recoveryTargetSuccesses);
    if (recoverySuccesses >= recoveryTargetSuccesses) {
      succeedRecovery();
    }
  } else {
    failRecovery();
  }
}

function succeedRecovery() {
  const recoveryOverlay = document.getElementById("recoveryOverlay");
  stopRecoveryLoop();
  if (recoveryOverlay) {
    recoveryOverlay.classList.remove("recovery--active");
    recoveryOverlay.setAttribute("aria-hidden", "true");
  }

  remainingTime = Math.max(8, Math.floor(getTimeLimitForLevel(currentLevel) * 0.25));
  answerLocked = false;
  startTimer();
  showQuestion();
}

function failRecovery() {
  const recoveryOverlay = document.getElementById("recoveryOverlay");
  stopRecoveryLoop();
  if (recoveryOverlay) {
    recoveryOverlay.classList.remove("recovery--active");
    recoveryOverlay.setAttribute("aria-hidden", "true");
  }

  playerHearts -= 1;
  updateHud();

  if (playerHearts <= 0) {
    showClimbingMap(true);
  } else {
    stopTimer();
    currentLevel += 1;
    missedQuestions = [];
    showClimbingMap(false);
  }
}

