// ============================================================
// Activity 6 — scripts.js
// Enhanced Interactive To-Do List (Parts B–E)
// ============================================================

// ----------------------------------------------------------
// Application State Object  (Part B)
// ----------------------------------------------------------
const appState = {
  tasks: [],
  taskIdCounter: 1,
  currentFilter: "all"   // "all" | "pending" | "completed"
};

// ----------------------------------------------------------
// Part B: Core To-Do Functions
// ----------------------------------------------------------

/**
 * Creates a DOM <li> element for a given task object.
 * @param {Object} task - { id, text, completed, priority, createdAt }
 * @returns {HTMLLIElement}
 */
function createTaskElement(task) {
  const li = document.createElement("li");
  li.classList.add("task-item");
  li.dataset.id = task.id;

  if (task.completed) li.classList.add("completed");

  // Priority bar
  const priorityBar = document.createElement("div");
  priorityBar.classList.add("task-priority", `priority-${task.priority}`);
  priorityBar.title = `${task.priority} priority`;

  // Task text (double-click to edit)
  const textSpan = document.createElement("span");
  textSpan.classList.add("task-text");
  textSpan.textContent = task.text;
  textSpan.title = "Double-click to edit";
  textSpan.addEventListener("dblclick", () => startEditing(task.id, textSpan));

  // Timestamp
  const meta = document.createElement("span");
  meta.classList.add("task-meta");
  meta.textContent = formatDate(task.createdAt);

  // Actions
  const actions = document.createElement("div");
  actions.classList.add("task-actions");

  const toggleBtn = document.createElement("button");
  toggleBtn.classList.add("task-btn", "toggle-btn");
  toggleBtn.textContent = task.completed ? "Undo" : "Done";
  toggleBtn.addEventListener("click", () => toggleTaskStatus(task.id));

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("task-btn", "delete-btn");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => deleteTask(task.id));

  actions.appendChild(toggleBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(priorityBar);
  li.appendChild(textSpan);
  li.appendChild(meta);
  li.appendChild(actions);

  return li;
}

/**
 * Adds a new task to the state and renders it.
 * @param {string} taskText
 * @param {string} priority - "low" | "medium" | "high"
 */
function addTask(taskText, priority = "medium") {
  const text = taskText.trim();
  if (!text) {
    showFeedback("Please enter a task description.", "warn");
    return;
  }

  const task = {
    id: appState.taskIdCounter++,
    text,
    completed: false,
    priority,
    createdAt: new Date()
  };

  appState.tasks.push(task);
  renderTasks();
  updateTaskStats();
  showFeedback(`Task added: "${text}"`, "info");
}

/**
 * Deletes a task by ID after confirmation.
 * @param {number} taskId
 */
function deleteTask(taskId) {
  const task = appState.tasks.find(t => t.id === taskId);
  if (!task) return;

  if (!confirm(`Delete task: "${task.text}"?`)) return;

  appState.tasks = appState.tasks.filter(t => t.id !== taskId);
  renderTasks();
  updateTaskStats();
  showFeedback("Task deleted.", "info");
}

/**
 * Toggles the completed status of a task.
 * @param {number} taskId
 */
function toggleTaskStatus(taskId) {
  const task = appState.tasks.find(t => t.id === taskId);
  if (!task) return;

  task.completed = !task.completed;
  renderTasks();
  updateTaskStats();
}

/**
 * Updates the task stats display.
 */
function updateTaskStats() {
  const total     = appState.tasks.length;
  const completed = appState.tasks.filter(t => t.completed).length;
  const pending   = total - completed;

  const statsEl = document.getElementById("taskStats");
  if (statsEl) {
    statsEl.textContent =
      `Tasks: ${total} total | ${completed} completed | ${pending} pending`;
  }
}

// ----------------------------------------------------------
// Part C: Delete Functionality  (integrated above in deleteTask)
// ----------------------------------------------------------

// ----------------------------------------------------------
// Part D: Filter & Rendering
// ----------------------------------------------------------

/**
 * Re-renders the task list according to the current filter.
 */
function renderTasks() {
  const list = document.getElementById("todo-list");
  const emptyState = document.getElementById("emptyState");
  list.innerHTML = "";

  const filtered = filterTasks(appState.currentFilter);

  if (appState.tasks.length === 0) {
    emptyState.classList.remove("hidden");
    emptyState.querySelector("p").textContent = "No tasks yet. Add one above! 📝";
  } else if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    emptyState.querySelector("p").textContent = "No tasks match this filter.";
  } else {
    emptyState.classList.add("hidden");
    filtered.forEach(task => {
      const el = createTaskElement(task);
      list.appendChild(el);
    });
  }
}

/**
 * Returns tasks filtered by the given filter type.
 * Also updates active state of filter buttons.
 * @param {string} filterType - "all" | "pending" | "completed"
 * @returns {Object[]}
 */
function filterTasks(filterType) {
  // Update button active states
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === filterType);
  });

  appState.currentFilter = filterType;

  switch (filterType) {
    case "completed": return appState.tasks.filter(t => t.completed);
    case "pending":   return appState.tasks.filter(t => !t.completed);
    default:          return [...appState.tasks];
  }
}

// ----------------------------------------------------------
// Part E: Advanced Features
// ----------------------------------------------------------

/**
 * Starts inline editing of a task's text.
 * @param {number} taskId
 * @param {HTMLSpanElement} textSpan
 */
function startEditing(taskId, textSpan) {
  const task = appState.tasks.find(t => t.id === taskId);
  if (!task) return;

  const input = document.createElement("input");
  input.type = "text";
  input.classList.add("edit-input");
  input.value = task.text;

  textSpan.textContent = "";
  textSpan.appendChild(input);
  input.focus();
  input.select();

  function commitEdit() {
    const newText = input.value.trim();
    if (newText) {
      task.text = newText;
    }
    renderTasks();
    updateTaskStats();
  }

  input.addEventListener("blur", commitEdit);
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") input.blur();
    if (e.key === "Escape") {
      textSpan.textContent = task.text; // cancel
    }
  });
}

/** Marks all tasks as completed. */
function markAllDone() {
  if (appState.tasks.length === 0) { showFeedback("No tasks to mark.", "warn"); return; }
  appState.tasks.forEach(t => (t.completed = true));
  renderTasks();
  updateTaskStats();
  showFeedback("All tasks marked as done!", "info");
}

/** Deletes all completed tasks. */
function deleteCompleted() {
  const count = appState.tasks.filter(t => t.completed).length;
  if (count === 0) { showFeedback("No completed tasks to delete.", "warn"); return; }
  if (!confirm(`Delete ${count} completed task(s)?`)) return;
  appState.tasks = appState.tasks.filter(t => !t.completed);
  renderTasks();
  updateTaskStats();
  showFeedback(`${count} completed task(s) removed.`, "info");
}

/** Clears all tasks after confirmation. */
function clearAllTasks() {
  if (appState.tasks.length === 0) { showFeedback("Task list is already empty.", "warn"); return; }
  if (!confirm("Delete ALL tasks? This cannot be undone.")) return;
  appState.tasks = [];
  renderTasks();
  updateTaskStats();
  showFeedback("All tasks cleared.", "info");
}

// ----------------------------------------------------------
// Utility Helpers
// ----------------------------------------------------------

/**
 * Formats a Date object as a short time string.
 * @param {Date} date
 * @returns {string}
 */
function formatDate(date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/**
 * Briefly logs feedback to the console (no DOM alerts beyond confirm).
 * @param {string} msg
 * @param {"info"|"warn"} type
 */
function showFeedback(msg, type = "info") {
  if (type === "warn") {
    console.warn("[To-Do]", msg);
  } else {
    console.log("[To-Do]", msg);
  }
}

// ----------------------------------------------------------
// Event Listeners & Initialization
// ----------------------------------------------------------

// Scripts are placed at the bottom of <body>, so the DOM is already ready.
const taskInput          = document.getElementById("taskInput");
const prioritySelect     = document.getElementById("prioritySelect");
const addTaskBtn         = document.getElementById("addTaskBtn");
const markAllDoneBtn     = document.getElementById("markAllDoneBtn");
const deleteCompletedBtn = document.getElementById("deleteCompletedBtn");
const clearAllBtn        = document.getElementById("clearAllBtn");

// Add task on button click
addTaskBtn.addEventListener("click", () => {
  addTask(taskInput.value, prioritySelect.value);
  taskInput.value = "";
  taskInput.focus();
});

// Add task on Enter key
taskInput.addEventListener("keydown", e => {
  if (e.key === "Enter") addTaskBtn.click();
});

// Filter buttons (event delegation on parent)
document.querySelector(".filter-buttons").addEventListener("click", e => {
  if (e.target.classList.contains("filter-btn")) {
    filterTasks(e.target.dataset.filter);
    renderTasks();
  }
});

// Bulk action buttons
markAllDoneBtn.addEventListener("click",     markAllDone);
deleteCompletedBtn.addEventListener("click", deleteCompleted);
clearAllBtn.addEventListener("click",        clearAllTasks);

// Initial render
renderTasks();
updateTaskStats();

console.log("=== scripts.js initialised — To-Do list ready ===");