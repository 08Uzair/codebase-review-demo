const STORAGE_KEY = "quicktasks:v1";
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-title");
const searchInput = document.querySelector("#task-search");
const list = document.querySelector("#task-list");
const emptyState = document.querySelector("#empty-state");
const taskCount = document.querySelector("#task-count");

const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTasks() {
  const query = searchInput.value.trim().toLowerCase();
  const visibleTasks = tasks.filter((task) => task.title.toLowerCase().includes(query));
  list.replaceChildren();
  emptyState.hidden = visibleTasks.length > 0;
  taskCount.textContent = `${visibleTasks.length} ${visibleTasks.length === 1 ? "task" : "tasks"}`;

  for (const task of visibleTasks) {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " is-complete" : ""}`;
    item.innerHTML = `
      <input class="task-toggle" type="checkbox" data-action="toggle" data-task-id="${task.id}" ${task.completed ? "checked" : ""}>
      <span class="task-title">${task.title}</span>
      <button class="delete-task" type="button" data-action="delete" data-task-id="${task.id}">Delete</button>
    `;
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

searchInput.addEventListener("input", renderTasks);

renderTasks();
