
// StudySync - Main JavaScript

document.addEventListener("DOMContentLoaded", () => {
  console.log("StudySync is running!");

  // Focus timer
  const startButton = document.querySelector(".focus-preview button");
  const timerDisplay = document.querySelector(".timer-circle");

  let timeLeft = 25 * 60;
  let timerInterval = null;

  function displayTime() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerDisplay.textContent =
      `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  startButton.addEventListener("click", () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      startButton.textContent = "Resume focus";
      return;
    }

    startButton.textContent = "Pause focus";

    timerInterval = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        displayTime();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        startButton.textContent = "Start again";
        alert("Focus session completed!");
        timeLeft = 25 * 60;
        displayTime();
      }
    }, 1000);
  });

  displayTime();
});
