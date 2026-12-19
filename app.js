const STORAGE_KEY = "quicktasks:v1";
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-title");
const list = document.querySelector("#task-list");
const emptyState = document.querySelector("#empty-state");
const taskCount = document.querySelector("#task-count");
const openTaskCount = document.querySelector("#open-task-count");

const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTasks() {
  list.replaceChildren();
  emptyState.hidden = tasks.length > 0;
  taskCount.textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;
  const openTasks = tasks.filter((task) => task.completed).length;
  openTaskCount.textContent = `${openTasks} open tasks`;

  for (const task of tasks) {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " is-complete" : ""}`;

    const toggle = document.createElement("input");
    toggle.className = "task-toggle";
    toggle.type = "checkbox";
    toggle.checked = Boolean(task.completed);
    toggle.dataset.action = "toggle";
    toggle.dataset.taskId = task.id;
    toggle.setAttribute("aria-label", `Mark ${task.title} complete`);

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const removeButton = document.createElement("button");
    removeButton.className = "delete-task";
    removeButton.type = "button";
    removeButton.dataset.action = "delete";
    removeButton.dataset.taskId = task.id;
    removeButton.textContent = "Delete";

    item.append(toggle, title, removeButton);
    list.append(item);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;

  tasks.unshift({ id: crypto.randomUUID(), title, completed: false });
  saveTasks();
  renderTasks();
  form.reset();
  input.focus();
});

list.addEventListener("change", (event) => {
  const toggle = event.target.closest('input[data-action="toggle"]');
  if (!toggle) return;

  const task = tasks.find((item) => item.id === toggle.dataset.taskId);
  if (!task) return;
  task.completed = toggle.checked;
  saveTasks();
  renderTasks();
});

list.addEventListener("click", (event) => {
  const button = event.target.closest('button[data-action="delete"]');
  if (!button) return;

  const index = tasks.findIndex((task) => task.id === button.dataset.taskId);
  if (index < 0) return;
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
});

renderTasks();
