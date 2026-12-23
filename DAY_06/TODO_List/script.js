const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const totalCountEl = document.getElementById("total-count");
const completedCountEl = document.getElementById("completed-count");

let todos = [];

function updateStats() {
  totalCountEl.textContent = todos.length;
  completedCountEl.textContent = todos.filter((t) => t.completed).length;
}

function renderTodos() {
  todoList.innerHTML = "";

  for (const todo of todos) {
    const li = document.createElement("li");
    li.className = `todo-item${todo.completed ? " completed" : ""}`;

    const left = document.createElement("div");
    left.className = "todo-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => {
      todo.completed = checkbox.checked;
      renderTodos();
    });

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = todo.text;

    left.append(checkbox, span);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      todos = todos.filter((item) => item.id !== todo.id);
      renderTodos();
    });

    li.append(left, deleteBtn);
    todoList.appendChild(li);
  }

  updateStats();
}

function addTask() {
  const text = todoInput.value.trim();
  if (!text) return;

  todos.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    text,
    completed: false,
  });

  todoInput.value = "";
  todoInput.focus();
  renderTodos();
}

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addTask();
});

todoInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addTask();
  }
});

renderTodos();