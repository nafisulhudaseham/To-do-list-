import { fetchTasks } from './api.js';
import {
  showLoading,
  showError,
  showFormError,
  clearFormError,
  renderTasks
} from './ui.js';

let tasks = [];

const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');

async function init() {
  showLoading();
  try {
    tasks = await fetchTasks();
    updateUI();
  } catch (error) {
    showError('Could not load tasks from the server. Please try again later.');
  }
}

function updateUI() {
  renderTasks(tasks, toggleTask, deleteTask);
}

function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  updateUI();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  updateUI();
}

taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = taskInput.value.trim();

  if (!title) {
    showFormError('Task title cannot be empty.');
    return;
  }

  clearFormError();
  const newTask = {
    id: Date.now(),
    title: title,
    completed: false
  };

  tasks.unshift(newTask);
  taskInput.value = '';
  updateUI();
});

init();
