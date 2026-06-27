const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const totalTasksElement = document.getElementById("totalTasks");
const completedTasksElement = document.getElementById("completedTasks");
const progressPercentElement = document.getElementById("progressPercent");
const hoursInput = document.getElementById("hoursInput");
const saveHoursBtn = document.getElementById("saveHoursBtn");
const hoursMessage = document.getElementById("hoursMessage");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let totalHours = Number(localStorage.getItem("totalHours")) || 0;

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  totalTasksElement.textContent = total;
  completedTasksElement.textContent = completed;
  progressPercentElement.textContent = `${progress}%`;
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;

    li.innerHTML = `
      <div class="task-left">
        <input type="checkbox" ${task.completed ? "checked" : ""} onchange="toggleTask(${index})" />
        <span>${task.text}</span>
      </div>
      <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
    `;

    taskList.appendChild(li);
  });

  updateStats();
}

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  tasks.push({ text: taskText, completed: false });
  taskInput.value = "";
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function saveHours() {
  const hours = Number(hoursInput.value);

  if (hours <= 0) {
    alert("Please enter valid study hours.");
    return;
  }

  totalHours += hours;
  localStorage.setItem("totalHours", totalHours);
  hoursInput.value = "";
  updateHoursMessage();
}

function updateHoursMessage() {
  hoursMessage.textContent = `Total hours studied: ${totalHours}`;
}

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", event => {
  if (event.key === "Enter") {
    addTask();
  }
});
saveHoursBtn.addEventListener("click", saveHours);

renderTasks();
updateHoursMessage();
