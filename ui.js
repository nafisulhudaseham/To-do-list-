const taskList = document.getElementById('task-list');
const statusMsg = document.getElementById('status-msg');
const taskCount = document.getElementById('task-count');
const errorMsg = document.getElementById('error-msg');

export function showLoading() {
  statusMsg.textContent = 'Loading tasks...';
  taskList.innerHTML = '';
}

export function showError(message) {
  statusMsg.textContent = message;
  taskList.innerHTML = '';
}

export function showFormError(message) {
  errorMsg.textContent = message;
}

export function clearFormError() {
  errorMsg.textContent = '';
}

export function renderTasks(tasks, onToggle, onDelete) {
  // Update completed count
  const completedCount = tasks.filter(task => task.completed).length;
  taskCount.textContent = `${completedCount} of ${tasks.length} completed`;

  // Empty state check
  if (tasks.length === 0) {
    statusMsg.textContent = 'No tasks available. Add one above!';
    taskList.innerHTML = '';
    return;
  }

  statusMsg.textContent = '';
  taskList.innerHTML = '';

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = task.completed ? 'task-item completed' : 'task-item';

    const span = document.createElement('span');
    span.className = 'task-title';
    span.textContent = task.title;

    const btnGroup = document.createElement('div');
    btnGroup.className = 'btn-group';

    const completeBtn = document.createElement('button');
    completeBtn.className = 'btn-complete';
    completeBtn.textContent = task.completed ? 'Undo' : 'Complete';
    completeBtn.addEventListener('click', () => onToggle(task.id));

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn-delete';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => onDelete(task.id));

    btnGroup.append(completeBtn, deleteBtn);
    li.append(span, btnGroup);
    taskList.appendChild(li);
  });
}
