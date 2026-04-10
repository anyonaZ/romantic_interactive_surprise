// =========================
// PERSONALIZE THESE
// =========================
const herName = "Mimo"; // e.g. "Achieng", "Stacy", "Wanjiku"

const messages = [
  "I can't wait to see you this Saturday",
  "Some people watch sunsets.\nMe I watched you, that evening, as you walked to your spot at that rooftop.",
  "Just one question I have for you...",
  "I want you love, Will you be by my side all through? I promise to hold your waist and pull you tightly, closer to me. Never to let you go.",
  "I am out of words here, I could have added your photo here, but bado hujanitumia...",
  "This page will be developed further as we continue to know each other more. PS: It might be used also for future apologies😂"
];

const poem = `${herName},

Roses are red,
Are violets really blue?
Big eyes are beautiful,
Just one rooftop experience made my heart full,
I am no poet, one thing for sure,
I can't wait to have you in my life.
`;

const finalMessage = `You are beautiful...`;

const signatureName = "Zacc";

// =========================
// ELEMENTS
// =========================
const introScreen = document.getElementById("intro-screen");
const revealScreen = document.getElementById("reveal-screen");
const poemScreen = document.getElementById("poem-screen");
const finalScreen = document.getElementById("final-screen");

const beginBtn = document.getElementById("begin-btn");
const revealBtn = document.getElementById("reveal-btn");
const skipBtn = document.getElementById("skip-btn");
const toFinalBtn = document.getElementById("to-final-btn");
const replayBtn = document.getElementById("replay-btn");

const messageText = document.getElementById("message-text");
const progressText = document.getElementById("progress-text");
const poemText = document.getElementById("poem-text");
const finalNote = document.getElementById("final-note");
const signature = document.getElementById("signature");

const introSubtitle = document.getElementById("intro-subtitle");
const revealTitle = document.getElementById("reveal-title");
const poemTitle = document.getElementById("poem-title");

const heartField = document.getElementById("heart-field");

let currentIndex = 0;
let typingInterval = null;
let heartInterval = null;

// =========================
// INITIAL PERSONALIZATION
// =========================
introSubtitle.textContent =
  `This craft is for the girl I first met and last saw at the rooftop, 
            Her big beautiful eyes I well remember,
            And a blunt she was kind enough to pass....`;

revealTitle.textContent = `For You, ${herName}`;
poemTitle.textContent = `A Word For ${herName}`;
finalNote.textContent = finalMessage;
signature.textContent = signatureName;

// =========================
// HELPERS
// =========================
function showScreen(screen) {
  [introScreen, revealScreen, poemScreen, finalScreen].forEach((section) => {
    section.classList.add("hidden");
  });
  screen.classList.remove("hidden");
}

function resetExperience() {
  currentIndex = 0;
  messageText.textContent = "This is what I have to say...";
  progressText.textContent = `0 / ${messages.length} opened`;
  poemText.innerHTML = "";
  toFinalBtn.classList.add("hidden");
  stopTyping();
  stopHearts();
  clearHearts();
}

function updateMessage() {
  if (currentIndex < messages.length) {
    messageText.innerHTML = messages[currentIndex];
    progressText.textContent = `${currentIndex + 1} / ${messages.length} opened`;
    currentIndex++;
  } else {
    goToPoem();
  }
}

function goToPoem() {
  showScreen(poemScreen);
  typePoem(poem, poemText, 34, () => {
    toFinalBtn.classList.remove("hidden");
  });
}

function goToFinal() {
  showScreen(finalScreen);
  startHearts();
}

function typePoem(text, element, speed = 5, callback) {
  stopTyping();
  let i = 0;
  element.innerHTML = `<span class="cursor">&nbsp;</span>`;

  typingInterval = setInterval(() => {
    if (i < text.length) {
      const current = text.slice(0, i + 1).replace(/\n/g, "<br>");
      element.innerHTML = `${current}<span class="cursor">&nbsp;</span>`;
      i++;
    } else {
      stopTyping();
      element.innerHTML = text.replace(/\n/g, "<br>");
      if (callback) callback();
    }
  }, speed);
}

function stopTyping() {
  if (typingInterval) {
    clearInterval(typingInterval);
    typingInterval = null;
  }
}

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = Math.random() > 0.5 ? "❤" : "♥";
  heart.style.left = `${8 + Math.random() * 84}%`;
  heart.style.bottom = `-20px`;
  heart.style.fontSize = `${16 + Math.random() * 18}px`;
  heart.style.animationDuration = `${4 + Math.random() * 3}s`;
  heart.style.opacity = `${0.55 + Math.random() * 0.4}`;
  heartField.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7500);
}

function startHearts() {
  stopHearts();
  for (let i = 0; i < 8; i++) {
    setTimeout(createHeart, i * 220);
  }
  heartInterval = setInterval(createHeart, 520);
}

function stopHearts() {
  if (heartInterval) {
    clearInterval(heartInterval);
    heartInterval = null;
  }
}

function clearHearts() {
  heartField.innerHTML = "";
}

// =========================
// EVENTS
// =========================
beginBtn.addEventListener("click", () => {
  resetExperience();
  showScreen(revealScreen);
});

revealBtn.addEventListener("click", updateMessage);

skipBtn.addEventListener("click", () => {
  goToPoem();
});

toFinalBtn.addEventListener("click", () => {
  goToFinal();
});

replayBtn.addEventListener("click", () => {
  resetExperience();
  showScreen(introScreen);
});

// =========================
// BACKGROUND EFFECTS
// =========================
function createStars() {
  const stars = document.getElementById("stars");
  for (let i = 0; i < 26; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 55}%`;
    star.style.animationDuration = `${2 + Math.random() * 4}s`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    stars.appendChild(star);
  }
}

function createPetals() {
  const petals = document.getElementById("petals");
  for (let i = 0; i < 12; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.top = `${-10 - Math.random() * 50}px`;
    petal.style.animationDuration = `${8 + Math.random() * 8}s`;
    petal.style.animationDelay = `${Math.random() * 8}s`;
    petals.appendChild(petal);
  }
}

function createSparks() {
  const sparkles = document.getElementById("sparkles");
  for (let i = 0; i < 14; i++) {
    const spark = document.createElement("span");
    spark.className = "spark";
    spark.style.left = `${Math.random() * 100}%`;
    spark.style.bottom = `${-20 - Math.random() * 100}px`;
    spark.style.animationDuration = `${6 + Math.random() * 5}s`;
    spark.style.animationDelay = `${Math.random() * 6}s`;
    sparkles.appendChild(spark);
  }
}

createStars();
createPetals();
createSparks();