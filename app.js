/* ===========================
   MY TASKS — app.js
=========================== */

// ── State ──────────────────────────────────────────────────────────────────
let tasks = JSON.parse(localStorage.getItem('mytasks_v1') || 'null') || [
  { id: 1, text: 'Review project proposal', cat: 'work',     priority: 'high',   done: false, created: Date.now() - 3000 },
  { id: 2, text: 'Morning run — 5 km',      cat: 'health',   priority: 'normal', done: false, created: Date.now() - 2000 },
  { id: 3, text: 'Buy groceries',            cat: 'personal', priority: 'normal', done: true,  created: Date.now() - 1000 },
  { id: 4, text: 'Reply to emails',          cat: 'work',     priority: 'normal', done: false, created: Date.now() },
];

let filter   = 'all';
let nextId   = tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1;

// ── Persist ─────────────────────────────────────────────────────────────────
function save() {
  try { localStorage.setItem('mytasks_v1', JSON.stringify(tasks)); } catch(e) {}
}

// ── Date label ──────────────────────────────────────────────────────────────
document.getElementById('date-label').textContent =
  new Date().toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

// ── Filter ──────────────────────────────────────────────────────────────────
const filterLabels = {
  all:      'All Tasks',
  active:   'Active Tasks',
  done:     'Completed Tasks',
  work:     'Work Tasks',
  personal: 'Personal Tasks',
  health:   'Health Tasks',
};

function setFilter(f, btn) {
  filter = f;
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('section-label').textContent = filterLabels[f] || 'Tasks';
  render();
}

// ── Add task ─────────────────────────────────────────────────────────────────
function addTask() {
  const input    = document.getElementById('task-input');
  const cat      = document.getElementById('cat-select').value;
  const priority = document.getElementById('priority-select').value;
  const text     = input.value.trim();
  if (!text) { input.focus(); return; }

  tasks.unshift({
    id: nextId++,
    text,
    cat,
    priority,
    done: false,
    created: Date.now(),
  });

  input.value = '';
  input.focus();
  save();
  render();
}

// ── Toggle done ──────────────────────────────────────────────────────────────
function toggleTask(id) {
  const t = tasks.find(t => t.id === id);
  if (t) { t.done = !t.done; save(); render(); }
}

// ── Delete ───────────────────────────────────────────────────────────────────
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save();
  render();
}

// ── Clear completed ───────────────────────────────────────────────────────────
function clearDone() {
  if (!tasks.some(t => t.done)) return;
  if (confirm('Remove all completed tasks?')) {
    tasks = tasks.filter(t => !t.done);
    save();
    render();
  }
}

// ── Render ───────────────────────────────────────────────────────────────────
function render() {
  const total = tasks.length;
  const done  = tasks.filter(t => t.done).length;
  const left  = total - done;
  const pct   = total ? Math.round((done / total) * 100) : 0;

  document.getElementById('stat-total').textContent = total;
  document.getElementById('stat-done').textContent  = done;
  document.getElementById('stat-left').textContent  = left;
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-pct').textContent  = pct + '%';

  // Show / hide "clear completed" button
  document.getElementById('clear-done-btn').style.visibility =
    tasks.some(t => t.done) ? 'visible' : 'hidden';

  // Filter tasks
  let visible;
  switch (filter) {
    case 'done':     visible = tasks.filter(t => t.done);              break;
    case 'active':   visible = tasks.filter(t => !t.done);             break;
    case 'work':     visible = tasks.filter(t => t.cat === 'work');    break;
    case 'personal': visible = tasks.filter(t => t.cat === 'personal');break;
    case 'health':   visible = tasks.filter(t => t.cat === 'health');  break;
    default:         visible = [...tasks];
  }

  const list       = document.getElementById('task-list');
  const emptyState = document.getElementById('empty-state');

  if (visible.length === 0) {
    list.innerHTML = '';
    emptyState.style.display = 'block';
    const icons = { all: '✅', active: '🎉', done: '📭', work: '💼', personal: '🏠', health: '💪' };
    emptyState.querySelector('.empty-icon').textContent = icons[filter] || '✅';
    const msgs = {
      all:      'No tasks yet. Add one above!',
      active:   'All tasks are completed. Great job!',
      done:     'Nothing completed yet. Keep going!',
      work:     'No work tasks. Time to relax!',
      personal: 'No personal tasks.',
      health:   'No health tasks. Stay active!',
    };
    emptyState.querySelector('.empty-sub').textContent = msgs[filter] || '';
    return;
  }

  emptyState.style.display = 'none';

  const catEmoji = { work: '💼', personal: '🏠', health: '💪', other: '⭐' };

  list.innerHTML = visible.map(t => {
    const priorityBadge = t.priority !== 'normal'
      ? `<span class="priority-pill priority-${t.priority}">${t.priority === 'high' ? '↑ High' : '↓ Low'}</span>`
      : '';

    return `
      <div class="task-item ${t.done ? 'done' : ''}" data-id="${t.id}">
        <div
          class="task-check ${t.done ? 'checked' : ''}"
          onclick="toggleTask(${t.id})"
          role="checkbox"
          aria-checked="${t.done}"
          tabindex="0"
          onkeydown="if(event.key==='Enter'||event.key===' ')toggleTask(${t.id})"
        ></div>
        <div class="task-body">
          <span
            class="task-text ${t.done ? 'strikethrough' : ''}"
            onclick="toggleTask(${t.id})"
          >${escapeHtml(t.text)}</span>
          <div class="task-meta">
            <span class="cat-pill cat-${t.cat}">${catEmoji[t.cat] || '⭐'} ${cap(t.cat)}</span>
            ${priorityBadge}
          </div>
        </div>
        <button
          class="del-btn"
          onclick="deleteTask(${t.id})"
          aria-label="Delete task"
          title="Delete"
        >✕</button>
      </div>
    `;
  }).join('');
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── Keyboard shortcut: Enter to add ──────────────────────────────────────────
document.getElementById('task-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

// ── Init ──────────────────────────────────────────────────────────────────────
render();
