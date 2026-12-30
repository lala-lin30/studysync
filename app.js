
// STUDYSYNC - Dashboard functionality

document.addEventListener("DOMContentLoaded", () => {
  // TASK MANAGEMENT
  let tasks = JSON.parse(localStorage.getItem("studysync_tasks") || "[]");

  function saveTasks() {
    localStorage.setItem("studysync_tasks", JSON.stringify(tasks));
  }

  function renderTasks() {
    const taskList = document.querySelector("#taskList");
    const completedCount = document.querySelector("#completedCount");

    if (!taskList) return;

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
      const item = document.createElement("div");
      item.className = "task-item";

      const label = document.createElement("label");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.completed;

      checkbox.addEventListener("change", () => {
        tasks[index].completed = checkbox.checked;
        saveTasks();
        renderTasks();
      });

      const name = document.createElement("span");
      name.textContent = task.name;

      if (task.completed) name.classList.add("completed");

      label.append(checkbox, name);

      const remove = document.createElement("button");
      remove.textContent = "×";
      remove.setAttribute("aria-label", "Delete task");

      remove.addEventListener("click", () => {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
      });

      item.append(label, remove);
      taskList.appendChild(item);
    });

    if (completedCount) {
      completedCount.textContent =
        tasks.filter(task => task.completed).length;
    }
  }

  const taskForm = document.querySelector("#taskForm");

  if (taskForm) {
    taskForm.addEventListener("submit", event => {
      event.preventDefault();

      const input = document.querySelector("#taskInput");
      const name = input.value.trim();

      if (!name) return;

      tasks.push({ name, completed: false });
      saveTasks();
      renderTasks();
      input.value = "";
    });
  }

  renderTasks();

  // FOCUS TIMER
  let remaining = 25 * 60;
  let timer = null;

  const timerDisplay = document.querySelector("#timerDisplay");
  const startButton = document.querySelector("#startTimer");
  const resetButton = document.querySelector("#resetTimer");

  function updateTimer() {
    if (!timerDisplay) return;

    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;

    timerDisplay.textContent =
      `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  if (startButton) {
    startButton.addEventListener("click", () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
        startButton.textContent = "Resume";
        return;
      }

      if (remaining <= 0) return;

      startButton.textContent = "Pause";

      timer = setInterval(() => {
        remaining--;
        updateTimer();

        if (remaining <= 0) {
          clearInterval(timer);
          timer = null;
          startButton.textContent = "Start focus";
          alert("Focus session complete! Great work!");
        }
      }, 1000);
    });
  }

  if (resetButton) {
    resetButton.addEventListener("click", () => {
      clearInterval(timer);
      timer = null;
      remaining = 25 * 60;
      updateTimer();

      if (startButton) startButton.textContent = "Start focus";
    });
  }

  updateTimer();
});


