// elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const darkModeBtn = document.getElementById('darkModeBtn');
const clearAllBtn = document.getElementById('clearAll');

let tasks = []; // state

// load & save
function loadTasks(){
  try{
    tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  }catch(e){
    tasks = [];
  }
}
function saveTasks(){
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// render tasks
function showTasks(){
  taskList.innerHTML = '';
  if(!tasks.length){
    const empty = document.createElement('div');
    empty.className = 'empty';
    empty.textContent = 'No tasks yet — add your first mission ✨';
    taskList.appendChild(empty);
    return;
  }

  tasks.forEach((task, index) => {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.className = 'task-text' + (task.completed ? ' completed' : '');
    span.textContent = task.text;
    span.title = 'Click to toggle complete';
    span.onclick = () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      showTasks();
    };

    const btnDelete = document.createElement('button');
    btnDelete.className = 'btn-delete';
    btnDelete.textContent = 'Delete';
    btnDelete.title = 'Delete task';
    btnDelete.onclick = (e) => {
      e.stopPropagation();
      tasks.splice(index, 1);
      saveTasks();
      showTasks();
    };

    li.appendChild(span);
    li.appendChild(btnDelete);
    taskList.appendChild(li);
  });
}

// add / clear
function addTask(){
  const text = taskInput.value.trim();
  if(!text){
    taskInput.focus();
    return;
  }
  tasks.push({ text, completed: false });
  saveTasks();
  showTasks();
  taskInput.value = '';
  taskInput.focus();
}
function clearAll(){
  if(!tasks.length) return;
  if(!confirm('Clear all tasks?')) return;
  tasks = [];
  saveTasks();
  showTasks();
}

// dark mode
function applyTheme(theme){
  document.body.classList.toggle('dark-mode', theme === 'dark');
  darkModeBtn.textContent = theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
}
function toggleDarkMode(){
  const isDark = document.body.classList.toggle('dark-mode');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  applyTheme(isDark ? 'dark' : 'light');
}

// init
(function init(){
  addBtn.addEventListener('click', addTask);
  taskInput.addEventListener('keydown', (e) => { if(e.key === 'Enter') addTask(); });
  darkModeBtn.addEventListener('click', toggleDarkMode);
  clearAllBtn.addEventListener('click', clearAll);

  loadTasks();
  showTasks();

  const theme = localStorage.getItem('theme') || 'light';
  applyTheme(theme);
})();
