const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const searchInput = document.getElementById('search-input');
const clearBtn = document.getElementById('clear-completed-btn');
const prioritySelect = document.getElementById('priority-select');

// 12
function updateTaskCount() {
  const count = document.querySelectorAll('.todo-item').length;
  document.getElementById('task-count').textContent = count;
}

// 11
function onSubmit(event) {
  event.preventDefault();

  const li = document.createElement('li');
  li.className = 'todo-item';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'todo-checkbox';

  const span = document.createElement('span');
  span.className = 'todo-text';
  span.textContent = input.value;

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = 'Delete';

  li.append(checkbox, span, deleteBtn);
  list.appendChild(li);

  input.value = '';
  updateTaskCount();
}

form.addEventListener('submit', onSubmit);

// 13
list.addEventListener('click', function (event) {
  if (event.target.classList.contains('delete-btn')) {
    event.target.closest('.todo-item').remove();
    updateTaskCount();
  }
});

// 14
list.addEventListener('change', function (event) {
  if (event.target.classList.contains('todo-checkbox')) {
    event.target.closest('.todo-item').classList.toggle('completed');
  }
});

// 15
searchInput.addEventListener('input', function () {
  const query = searchInput.value.toLowerCase();
  const items = document.querySelectorAll('.todo-item');

  items.forEach(function (item) {
    const text = item.querySelector('.todo-text').textContent.toLowerCase();
    item.classList.toggle('hidden', !text.includes(query));
  });
});

// 16
clearBtn.addEventListener('click', function () {
  document.querySelectorAll('.todo-item.completed').forEach(function (item) {
    item.remove();
  });
  updateTaskCount();
});

// 17
input.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    input.value = '';
    input.blur();
  }
});

// 18
document.addEventListener('keydown', function (event) {
  const tag = document.activeElement.tagName;
  const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

  if (event.key === '/' && !isTyping) {
    event.preventDefault();
    input.focus();
  }
});

// 19
input.addEventListener('focus', function () {
  console.log('Tip: Press Enter to add a task quickly!');
}, { once: true });

// 20
function warnHighPriority() {
  if (prioritySelect.value === 'high') {
    alert('Ai ales prioritate HIGH!');
    prioritySelect.removeEventListener('change', warnHighPriority);
  }
}

prioritySelect.addEventListener('change', warnHighPriority);