// ============================================
// СТАН ЗАСТОСУНКУ
// ============================================

let todos = loadTodos();
let currentFilter = "all"; // "all" | "active" | "done"
let sortNewestFirst = false;

// ============================================
// ЕЛЕМЕНТИ DOM
// ============================================

const form = document.querySelector("#addForm");
const input = document.querySelector("#input");
const list = document.querySelector("#list");
const filterBtns = document.querySelectorAll(".filter-btn");
const sortToggle = document.querySelector("#sortToggle");
const clearDoneBtn = document.querySelector("#clearDone");

const totalCountEl = document.querySelector("#totalCount");
const activeCountEl = document.querySelector("#activeCount");
const doneCountEl = document.querySelector("#doneCount");

const prioritySelect = document.querySelector("#priority");

// ============================================
// PERSISTENCE
// ============================================

function loadTodos() {
  try {
    const data = localStorage.getItem("todos");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// ============================================
// ОПЕРАЦІЇ НАД СТАНОМ (іммутабельно)
// ============================================

function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  const newTodo = {
    id: Date.now(),
    text: trimmed,
    done: false,
    createdAt: new Date().toISOString(),
    priority: prioritySelect.value, // "low" | "medium" | "high"
  };

  todos = [...todos, newTodo];
  saveTodos();
  render();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  render();
}

function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, done: !todo.done } : todo,
  );
  saveTodos();
  render();
}

function clearDone() {
  todos = todos.filter((todo) => !todo.done);
  saveTodos();
  render();
}

// ============================================
// ОБЧИСЛЕНІ ПОДАНІ
// ============================================

function getPriorityWeight(priority) {
  switch (priority) {
    case "high":
      return 3;
    case "medium":
      return 2;
    case "low":
      return 1;
    default:
      return 0;
  }
}

function getFilteredTodos() {
  let result = todos;

  if (currentFilter === "active") {
    result = result.filter((todo) => !todo.done);
  } else if (currentFilter === "done") {
    result = result.filter((todo) => todo.done);
  }
  if (currentFilter === "priority") {
    result = [...result].sort((a, b) => {
      const weightA = getPriorityWeight(a.priority);
      const weightB = getPriorityWeight(b.priority);

      if (weightA === weightB) {
        return sortNewestFirst
          ? b.createdAt - a.createdAt
          : a.createdAt - b.createdAt;
      }

      return weightB - weightA;
    });
  } else {
    result = sortNewestFirst
      ? [...result].sort((a, b) => b.id - a.id)
      : [...result].sort((a, b) => a.id - b.id);
  }

  return result;
}

function getStats() {
  return {
    total: todos.length,
    active: todos.filter((t) => !t.done).length,
    done: todos.filter((t) => t.done).length,
  };
}

// ============================================
// РЕНДЕР
// ============================================

function render() {
  renderList();
  renderStats();
  renderFilterButtons();
}

function renderList() {
  const filtered = getFilteredTodos();

  if (filtered.length === 0) {
    list.innerHTML = `<li class="empty">${getEmptyMessage()}</li>`;
    return;
  }

  list.innerHTML = filtered
    .map(
      (todo) => `
      <li class="todo-item ${todo.done ? "done" : ""}" data-id="${todo.id}">
        <span class="priority ${todo.priority}"></span>
        <input type="checkbox" ${todo.done ? "checked" : ""}>
        <span class="text">${escapeHtml(todo.text)}</span>
        <span class="created-at">${timeAgo(todo.createdAt)}</span> 
        <button class="delete" type="button" aria-label="Видалити">×</button>
      </li>
    `,
    )
    .join("");
}

function renderStats() {
  const stats = getStats();
  totalCountEl.textContent = stats.total;
  activeCountEl.textContent = stats.active;
  doneCountEl.textContent = stats.done;
}

function renderFilterButtons() {
  filterBtns.forEach((btn) => {
    if (btn.dataset.filter === currentFilter) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

function getEmptyMessage() {
  if (todos.length === 0) return "Список порожній. Додай першу задачу 👆";
  if (currentFilter === "active") return "Усі задачі виконані 🎉";
  if (currentFilter === "done") return "Поки немає виконаних";
  return "";
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// ============================================
// ОБРОБНИКИ ПОДІЙ
// ============================================

form.addEventListener("submit", (event) => {
  event.preventDefault();
  addTodo(input.value);
  input.value = "";
});

list.addEventListener("click", (event) => {
  const item = event.target.closest(".todo-item");
  if (!item) return;

  const id = Number(item.dataset.id);

  if (event.target.matches(".delete")) {
    deleteTodo(id);
  } else if (event.target.matches('input[type="checkbox"]')) {
    toggleTodo(id);
  }
});

list.addEventListener("dblclick", (event) => {
  const textEl = event.target.closest(".text");
  if (!textEl) return;

  const item = textEl.closest(".todo-item");
  if (!item) return;

  const id = Number(item.dataset.id);
  const originalText = textEl.textContent;

  const input = document.createElement("input");
  input.type = "text";
  input.value = originalText;
  input.className = "edit";

  const finishEditing = () => {
    const newText = input.value.trim();
    if (newText && newText !== originalText) {
      editTodo(id, newText);
    } else {
      render();
    }
  };

  const cancelEditing = () => {
    render();
  };

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      finishEditing();
    } else if (e.key === "Escape") {
      cancelEditing();
    }
  });

  input.addEventListener("blur", finishEditing);

  textEl.replaceWith(input);
  input.focus();
  input.select();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    render();
  });
});

sortToggle.addEventListener("change", () => {
  sortNewestFirst = sortToggle.checked;
  render();
});

clearDoneBtn.addEventListener("click", () => {
  if (confirm("Видалити всі виконані задачі?")) {
    clearDone();
  }
});

function editTodo(id, newText) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, text: newText.trim() } : todo,
  );
  saveTodos();
  render();
}

function timeAgo(isoDate) {
  const seconds = Math.floor((Date.now() - new Date(isoDate)) / 1000);
  if (seconds < 60) return "щойно";
  if (seconds < 3600) return `${Math.floor(seconds / 60)} хв тому`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} год тому`;
  return new Intl.DateTimeFormat("uk-UA").format(new Date(isoDate));
}

function updateView() {}

// ============================================
// СТАРТ
// ============================================

render();
