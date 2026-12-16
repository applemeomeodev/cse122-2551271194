"use strict";
const tasks = [
  {title:'Đọc chương HTML5 cơ bản', done:true},
  {title:'Làm bài tập CSS Grid', done:false},
  {title:'Quay video OBS nộp bài', done:false}
];
const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
const error = document.querySelector('#todo-error');
function renderTasks() {
  list.replaceChildren();
  tasks.forEach((task,index) => {
    const li = document.createElement('li');
    const label = document.createElement('label'); label.className = 'task-label';
    const checkbox = document.createElement('input'); checkbox.type = 'checkbox'; checkbox.checked = task.done;
    checkbox.addEventListener('change', () => { task.done = checkbox.checked; renderTasks(); });
    const text = document.createElement('span'); text.textContent = task.title;
    label.append(checkbox,text);
    const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'delete'; remove.textContent = 'Xoá';
    remove.setAttribute('aria-label', `Xoá việc ${task.title}`);
    remove.addEventListener('click', () => { tasks.splice(index,1); renderTasks(); });
    li.append(label,remove); list.append(li);
  });
  if (!tasks.length) { const li = document.createElement('li'); li.className = 'empty'; li.textContent = 'Chưa có công việc. Hãy thêm việc mới!'; list.append(li); }
  document.querySelector('#remaining').textContent = `Còn ${tasks.filter(task => !task.done).length} việc chưa hoàn thành`;
}
form.addEventListener('submit', event => {
  event.preventDefault(); const title = input.value.trim();
  if (!title) { error.textContent = 'Vui lòng nhập nội dung công việc.'; input.focus(); return; }
  tasks.push({title,done:false}); input.value = ''; error.textContent = ''; renderTasks(); input.focus();
});
renderTasks();
