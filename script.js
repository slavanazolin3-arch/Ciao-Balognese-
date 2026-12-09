const audio = document.querySelector("#soundtrack");
const soundButton = document.querySelector("#sound-button");
const soundIcon = document.querySelector(".sound-icon");
const soundLabel = document.querySelector(".sound-label");
const pig = document.querySelector("#pig");
const message = document.querySelector("#message");

soundButton.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      soundButton.setAttribute("aria-pressed", "true");
      soundIcon.textContent = "Ⅱ";
      soundLabel.textContent = "Поставить на паузу";
    } catch (error) {
      message.textContent = "Не получилось запустить аудио. Попробуй ещё раз.";
    }
  } else {
    audio.pause();
    soundButton.setAttribute("aria-pressed", "false");
    soundIcon.textContent = "▶";
    soundLabel.textContent = "Продолжить саундтрек";
  }
});

audio.addEventListener("ended", () => {
  soundButton.setAttribute("aria-pressed", "false");
  soundIcon.textContent = "▶";
  soundLabel.textContent = "Включить саундтрек";
});

pig.addEventListener("click", () => {
  const lines = [
    "Il segreto è nella salsa. 🤌",
    "Ещё немного пармезана — и идеально!",
    "Сеньор Кабаньезе одобряет этот ужин.",
    "Buon appetito, amici!"
  ];
  message.textContent = lines[Math.floor(Math.random() * lines.length)];
  pig.animate(
    [{ transform: "translateY(-48%) rotate(0deg) scale(1)" },
     { transform: "translateY(-48%) rotate(-2deg) scale(1.035)" },
     { transform: "translateY(-48%) rotate(0deg) scale(1)" }],
    { duration: 420, easing: "ease-out" }
  );
});
