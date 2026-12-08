const addTaskButton = document.querySelector("#add-task");
const taskForm = document.querySelector("#task-form");
const taskNameInput = document.querySelector("#task-name");
const stem = document.querySelector("#stem");
const difficulty = document.querySelector("#difficulty");
const taskDescriptionInput = document.querySelector("#task-description");
const dueInput = document.querySelector("#task-due");

addTaskButton.addEventListener("click", function () {
  taskForm.hidden = false;
  addTaskButton.setAttribute("aria-expanded", "true");
});
taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskName = document.createElement("p");
  taskName.textContent = taskNameInput.value;

  // The tomato is a button 
  const tomato = document.createElement("button");
  tomato.type = "button";
  tomato.className = "tomato";
  tomato.dataset.due = dueInput.value;
  tomato.setAttribute("aria-label", "Details for " + taskNameInput.value);
  tomato.setAttribute("aria-expanded", "false");

  const size = 10 + difficulty.valueAsNumber * 10;
  tomato.style.width = size + "px";
  tomato.style.height = size + "px";

  
  const description = document.createElement("p");
  description.textContent = taskDescriptionInput.value;

  const dueDate = document.createElement("p");
  dueDate.textContent = "Due " + new Date(dueInput.value).toLocaleString();

  const details = document.createElement("div");
  details.hidden = true;
  details.append(description, dueDate);

  const taskInfo = document.createElement("div");
  taskInfo.append(taskName, details);

  tomato.addEventListener("click", function () {
    details.hidden = !details.hidden;
    tomato.setAttribute("aria-expanded", String(!details.hidden));
  });

  const taskRow = document.createElement("div");
  taskRow.className = "task-row";
  taskRow.append(tomato, taskInfo);
  stem.append(taskRow);
  updateTomatoColors();



  const numberOfTasks = stem.children.length;
  stem.style.height = (numberOfTasks + 1) * 100 + "px";
});

function updateTomatoColors() {
  const now = Date.now();

  document.querySelectorAll(".tomato").forEach(function (tomato) {
    const dueTime = new Date(tomato.dataset.due).getTime();
    const hoursLeft = (dueTime - now) / (1000 * 60 * 60);

    if (hoursLeft <= 0) {
      tomato.style.backgroundColor = "#6b3e26";
    } else if (hoursLeft <= 24) {
      tomato.style.backgroundColor = "#ff0000";
    } else if (hoursLeft >= 336) {
      tomato.style.backgroundColor = "green";
    } else {
      // 0 at 24 hours, 1 at two weeks.
      const remaining = (hoursLeft - 24) / (336 - 24);
      const hue = remaining * 120;
      const lightness = 50 - remaining * 25;

      tomato.style.backgroundColor = `hsl(${hue}, 100%, ${lightness}%)`;
    }
  });
}

setInterval(updateTomatoColors, 60000);

const tomatoPreview = document.querySelector("#tomato-preview");
const difficultyValue = document.querySelector("#difficulty-value");

difficulty.addEventListener("input", function () {
  const level = difficulty.valueAsNumber;
  const size = 10 + level * 10;

  tomatoPreview.style.width = size + "px";
  tomatoPreview.style.height = size + "px";
  difficultyValue.textContent = level;
});