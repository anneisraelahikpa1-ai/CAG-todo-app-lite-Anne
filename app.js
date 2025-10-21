const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

function addTask() {
  const v = input.value.trim();
  if (!v) return;
  const li = document.createElement('li');
  li.className = 'todo-item';
  const cb = document.createElement('input');
  cb.type = 'checkbox';
  cb.className = 'toggle';
  const text = document.createElement('div');
  text.className = 'todo-text';
  text.textContent = v;
  li.appendChild(cb);
  li.appendChild(text);
  list.appendChild(li);
  input.value = '';
  input.focus();

  const applyState = () => {
    li.classList.toggle('completed', cb.checked);
    text.style.textDecoration = cb.checked ? 'line-through' : '';
    text.style.color = cb.checked ? 'var(--muted)' : '';
  };
  cb.addEventListener('change', applyState);
  text.addEventListener('click', () => {
    cb.checked = !cb.checked;
    applyState();
  });
  applyState();
}

const form = document.getElementById('todo-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  addTask();
});
addBtn.addEventListener('click', addTask);
