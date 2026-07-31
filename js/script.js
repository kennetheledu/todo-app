const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const addTaskButton = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const existingTasks = document.querySelectorAll(".task-item");

function updateTaskCount() {
  const count = taskList.querySelectorAll(".task-item").length;
  taskCount.textContent = `${count}`;
}

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const taskText = taskInput.value.trim();

  if (taskText) {
    const taskItem = document.createElement("article");
    taskItem.classList.add("task-item");
    taskItem.innerHTML = `
      <label class="task-check">
        <input type="checkbox" />
        <span class="task-text">${taskText}</span>
      </label>
      <span class="chip alt">Pending</span>
    `;
    taskList.appendChild(taskItem);
    taskInput.value = "";
    updateTaskCount();
  }
});
