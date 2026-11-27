// Customize the texts in this list to change the story of the site.
const messages = [
  "Take your time, Khloe. This place was made just for you, with all my heart. 💜",
  "Some people come into a life and, without doing anything special, make everything softer. For me, that person is you. ✨",
  "With you, it feels like time slows down. A simple conversation becomes my favorite moment of the day. 🌙",
  "I believe some souls recognize each other, as if they had already crossed paths somewhere. That's exactly what I feel with you. 💫",
  "I don't know how to write the perfect words, so I built a little starry sky. Because you shine like every one of these stars. ✦",
  "Khloe, you are my soulmate. Thank you for being here, and for simply being you. If you'd like, I have a few little questions for you. 💌"
];

const messageText = document.querySelector("#message-text");
const nextButton = document.querySelector("#next-message");
const messageSection = document.querySelector("#message");
const questionnaire = document.querySelector("#questionnaire");
let messageIndex = 0;

nextButton.addEventListener("click", () => {
  messageIndex += 1;
  if (messageIndex < messages.length) {
    messageText.textContent = messages[messageIndex];
    if (messageIndex === messages.length - 1) nextButton.textContent = "See what's next ✦";
  } else {
    messageSection.classList.add("hidden");
    questionnaire.classList.remove("hidden");
  }
});

// Stars generated locally: no heavy images to download.
const stars = document.querySelector("#stars");
for (let i = 0; i < 95; i++) {
  const star = document.createElement("span");
  star.className = "star";
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.animationDelay = `${Math.random() * 4}s`;
  star.style.animationDuration = `${2 + Math.random() * 4}s`;
  stars.appendChild(star);
}

// Little trail of hearts on desktop.
document.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch" || Math.random() > 0.18) return;
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = "♡";
  heart.style.left = `${event.clientX}px`;
  heart.style.top = `${event.clientY}px`;
  document.querySelector("#cursor-hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 950);
});

const form = document.querySelector("#questions-form");
const results = document.querySelector("#results");
const copyButton = document.querySelector("#copy-results");
const copyStatus = document.querySelector("#copy-status");
let preparedAnswers = "";

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  preparedAnswers =
    `Khloe's answers to the little questionnaire 💌\n` +
    `How are you feeling today? ${data.get("journee")}\n` +
    `What made you smile today? ${data.get("prefere")}\n` +
    `Games or activities to do together: ${data.get("jeux") || "No answer"}\n` +
    `A little note: ${data.get("mot") || "No answer"}`;
  results.classList.remove("hidden");
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(preparedAnswers);
    copyStatus.textContent = "Answers copied! You can now send them to me 💜";
  } catch {
    copyStatus.textContent = preparedAnswers;
  }
});
