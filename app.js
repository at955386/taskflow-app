/**
 * TaskFlow — Main Application Logic
 * Pure Vanilla JavaScript (ES6+)
 * Features: CRUD, Filter, Search, LocalStorage, Animations
 */

// ============================================
// DATA & STATE
// ============================================
let tasks = JSON.parse(localStorage.getItem('taskflow-tasks')) || [
  {
    id: 1,
    title: "Design Landing Page",
    desc: "Create wireframes and mockups for the new product landing page with responsive layout.",
    priority: "high",
    status: "in-progress",
    due: "2024-12-20",
    category: "Design",
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: "Setup React Components",
    desc: "Build reusable UI components using React and integrate with the main dashboard.",
    priority: "high",
    status: "pending",
    due: "2024-12-22",
    category: "Development",
    createdAt: new Date().toISOString()
  },
  {
    id: 3,
    title: "Write API Documentation",
    desc: "Document all REST API endpoints with request/response examples.",
    priority: "medium",
    status: "completed",
    due: "2024-12-18",
    category: "Docs",
    createdAt: new Date().toISOString()
  },
  {
    id: 4,
    title: "Setup Angular Module",
    desc: "Create and configure the Angular feature module for user management.",
    priority: "medium",
    status: "pending",
    due: "2024-12-25",
    category: "Development",
    createdAt: new Date().toISOString()
  },
  {
    id: 5,
    title: "Fix CSS Responsive Issues",
    desc: "Fix layout breakpoints for mobile and tablet screens across all pages.",
    priority: "low",
    status: "in-progress",
    due: "2024-12-19",
    category: "CSS",
    createdAt: new Date().toISOString()
  }
];

let currentFilter = 'all';
let searchQuery = '';
let nextId = Math.max(...tasks.map(t => t.id), 0) + 1;

// ============================================
// SAVE TO LOCALSTORAGE
// ============================================
function saveTasks() {
  localStorage.setItem('taskflow-tasks', JSON.stringify(tasks));
}

// ============================================
// FILTER TASKS
// ============================================
function getFilteredTasks() {
  return tasks.filter(task => {
    const matchFilter =
      currentFilter === 'all' ||
      currentFilter === task.status ||
      (currentFilter === 'high' && task.priority === 'high');

    const matchSearch =
      !searchQuery ||
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (task.desc && task.desc.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (task.category && task.category.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchFilter && matchSearch;
  });
}

// ============================================
// RENDER TASKS
// ============================================
function renderTasks() {
  const board = document.getElementById('taskBoard');
  const empty = document.getElementById('emptyState');
  const filtered = getFilteredTasks();

  board.innerHTML = '';

  if (filtered.length === 0) {
    board.style.display = 'none';
    empty.style.display = 'block';
  } else {
    board.style.display = 'grid';
    empty.style.display = 'none';

    filtered.forEach(task => {
      const card = createTaskCard(task);
      board.appendChild(card);
    });
  }

  updateStats();
}

// ============================================
// CREATE TASK CARD
// ============================================
function createTaskCard(task) {
  const card = document.createElement('div');
  card.className = `task-card priority-${task.priority} status-${task.status}`;
  card.dataset.id = task.id;

  const dueText = task.due
    ? `<span class="task-due"><i class="fa fa-calendar"></i> ${formatDate(task.due)}</span>`
    : '';

  const categoryText = task.category
    ? `<span class="task-category"># ${task.category}</span>`
    : '';

  const isCompleted = task.status === 'completed';

  card.innerHTML = `
    <div class="task-header">
      <div class="task-title">${escapeHtml(task.title)}</div>
      <div class="task-actions">
        <button class="btn-edit" onclick="openEditModal(${task.id})" title="Edit"><i class="fa fa-pencil"></i></button>
        <button class="btn-delete" onclick="deleteTask(${task.id})" title="Delete"><i class="fa fa-trash"></i></button>
      </div>
    </div>
    ${task.desc ? `<div class="task-desc">${escapeHtml(task.desc)}</div>` : ''}
    <div class="task-meta">
      <span class="badge badge-${task.priority}">${task.priority}</span>
      <span class="badge badge-${task.status}">${task.status.replace('-', ' ')}</span>
    </div>
    <div class="task-footer">
      ${dueText}
      ${categoryText}
    </div>
    <button class="task-complete-btn ${isCompleted ? 'done' : ''}" onclick="toggleComplete(${task.id})">
      ${isCompleted ? '✅ Completed' : '⬜ Mark as Complete'}
    </button>
  `;

  return card;
}

// ============================================
// UPDATE STATS
// ============================================
function updateStats() {
  const total = tasks.length;
  const pending = tasks.filter(t => t.status === 'pending').length;
  const inProgress = tasks.filter(t => t.status === 'in-progress').length;
  const completed = tasks.filter(t => t.status === 'completed').length;

  document.getElementById('count-all').textContent = total;
  document.getElementById('count-pending').textContent = pending;
  document.getElementById('count-progress').textContent = inProgress;
  document.getElementById('count-done').textContent = completed;

  const percent = total ? Math.round((completed / total) * 100) : 0;
  document.getElementById('progress-percent').textContent = `${percent}%`;
  document.getElementById('progressFill').style.width = `${percent}%`;
}

// ============================================
// ADD / EDIT TASK
// ============================================
function openAddModal() {
  document.getElementById('modalTitle').textContent = 'Add New Task';
  document.getElementById('editTaskId').value = '';
  document.getElementById('taskTitle').value = '';
  document.getElementById('taskDesc').value = '';
  document.getElementById('taskPriority').value = 'medium';
  document.getElementById('taskStatus').value = 'pending';
  document.getElementById('taskDue').value = '';
  document.getElementById('taskCategory').value = '';
  document.getElementById('modalOverlay').classList.add('open');
}

function openEditModal(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  document.getElementById('modalTitle').textContent = 'Edit Task';
  document.getElementById('editTaskId').value = id;
  document.getElementById('taskTitle').value = task.title;
  document.getElementById('taskDesc').value = task.desc || '';
  document.getElementById('taskPriority').value = task.priority;
  document.getElementById('taskStatus').value = task.status;
  document.getElementById('taskDue').value = task.due || '';
  document.getElementById('taskCategory').value = task.category || '';
  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

function saveTask() {
  const title = document.getElementById('taskTitle').value.trim();
  if (!title) {
    document.getElementById('taskTitle').style.borderColor = '#ef4444';
    setTimeout(() => document.getElementById('taskTitle').style.borderColor = '', 2000);
    return;
  }

  const editId = document.getElementById('editTaskId').value;
  const taskData = {
    title,
    desc: document.getElementById('taskDesc').value.trim(),
    priority: document.getElementById('taskPriority').value,
    status: document.getElementById('taskStatus').value,
    due: document.getElementById('taskDue').value,
    category: document.getElementById('taskCategory').value.trim()
  };

  if (editId) {
    const idx = tasks.findIndex(t => t.id === parseInt(editId));
    if (idx !== -1) tasks[idx] = { ...tasks[idx], ...taskData };
  } else {
    tasks.unshift({ id: nextId++, ...taskData, createdAt: new Date().toISOString() });
  }

  saveTasks();
  closeModal();
  renderTasks();
}

// ============================================
// DELETE TASK
// ============================================
function deleteTask(id) {
  if (!confirm('Delete this task?')) return;
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

// ============================================
// TOGGLE COMPLETE
// ============================================
function toggleComplete(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  task.status = task.status === 'completed' ? 'pending' : 'completed';
  saveTasks();
  renderTasks();
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

// ============================================
// EVENT LISTENERS
// ============================================
document.getElementById('openModal').addEventListener('click', openAddModal);
document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('cancelModal').addEventListener('click', closeModal);
document.getElementById('saveTask').addEventListener('click', saveTask);

document.getElementById('modalOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

document.getElementById('searchInput').addEventListener('input', function() {
  searchQuery = this.value.trim();
  renderTasks();
});

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    this.classList.add('active');
    currentFilter = this.dataset.filter;
    renderTasks();
  });
});

// ============================================
// INIT
// ============================================
renderTasks();
