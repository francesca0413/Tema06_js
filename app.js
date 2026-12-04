//6
function addHighlight(input) {
  input.classList.add('highlight');
}

function removeHighlight(input) {
  input.classList.remove('highlight');
}

//7
function hoverOn(title) {
  title.style.color = 'blue';
}

function hoverOff(title) {
  title.style.color = '';
}

//8
function renameTask(span) {
  const newText = prompt('Noul nume:', span.textContent);
  if (newText !== null && newText.trim() !== '') {
    span.textContent = newText.trim();
  }
}

//9
function handleFormSubmit(event) {
  event.preventDefault();
  const input = document.getElementById('todo-input');

  if (input.value.trim() === '') {
    alert('Introdu un task!');
    return false;
  }

  addTask(input.value.trim());
  input.value = '';
  updateCharCount(input);
  return false;
}

//10
function initApp() {
  console.log('To-Do App Ready');
  updateTaskCount();
}

function updateTaskCount() {
  const count = document.querySelectorAll('#todo-list li').length;
  document.getElementById('task-count').textContent = count;
}