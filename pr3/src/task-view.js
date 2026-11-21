import { getTaskStats } from "./task-service.js";

// Здесь создаётся DOM, но не изменяется состояние приложения.
// Контракт карточки, селекторы и тексты описаны в методичке.

export function createTaskElement(task) {
  const li = document.createElement("li");

  li.classList.add("task-card");
  li.dataset.taskId = task.id;

  if (task.completed) {
	li.classList.add("is-completed");
  }

  const title = document.createElement("h3");
  title.classList.add("task-title");
  title.textContent = task.title;

  const status = document.createElement("span");
  status.classList.add("task-status");
  status.textContent = task.completed ? "Выполнена" : "В работе";

  const priority = document.createElement("span");
  priority.classList.add("task-priority");

  const priorities = {
    low: "Низкий",
    medium: "Средний",
    high: "Высокий"
  };

  priority.textContent = priorities[task.priority];

  const toggleButton = document.createElement("button");
  toggleButton.type = "button";
  toggleButton.dataset.action = "toggle";
  toggleButton.setAttribute(
      "aria-pressed",
      task.completed ? "true" : "false"
  );

  const toggleLabel = document.createElement("span");
  toggleLabel.classList.add("action-label");
  toggleLabel.textContent = "Выполнена";

  toggleButton.append(toggleLabel);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.dataset.action = "delete";

  const deleteLabel = document.createElement("span");
  deleteLabel.classList.add("action-label");
  deleteLabel.textContent = "Удалить";

  deleteButton.append(deleteLabel);

  li.append(
    title,
    status,
    priority,
    toggleButton,
    deleteButton
  );

  return li;
}
//window.createTaskElement = createTaskElement; //глобализация функции для дебага

export function renderTaskList(listElement, tasks) {
  const taskElements = tasks.map(task => createTaskElement(task));
  listElement.replaceChildren(...taskElements);
}
//window.renderTaskList = renderTaskList; //глобализация функции для дебага

export function renderSummary(summaryElement, tasks, visibleCount) {
  const stats = getTaskStats(tasks);

  summaryElement.querySelector('[data-stat="total"]').textContent =
    stats.total;

  summaryElement.querySelector('[data-stat="completed"]').textContent =
    stats.completed;

  summaryElement.querySelector('[data-stat="pending"]').textContent =
    stats.pending;

  summaryElement.querySelector('[data-stat="progress"]').textContent =
    `${stats.progress.toFixed(1)}%`;

  summaryElement.querySelector('[data-stat="visible"]').textContent =
    visibleCount;
}

export function renderEmptyState(messageElement, total, visibleCount) {
  if (total === 0 && visibleCount === 0) {
    messageElement.textContent = "Список задач пуст.";
    messageElement.hidden = false;
    return;
  }

  if (total > 0 && visibleCount === 0) {
    messageElement.textContent = "Нет задач по выбранному фильтру.";
    messageElement.hidden = false;
    return;
  }

  messageElement.textContent = "";
  messageElement.hidden = true;
}
