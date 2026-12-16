"use strict";
const toggle = document.querySelector('#theme-toggle');
const status = document.querySelector('#theme-status');
function setTheme(dark) {
  document.body.classList.toggle('toi', dark);
  toggle.setAttribute('aria-checked', String(dark));
  status.textContent = `Đây là giao diện ở chế độ ${dark ? 'TỐI (đang bật)' : 'SÁNG (đang bật)'}.`;
}
toggle.addEventListener('click', () => setTheme(!document.body.classList.contains('toi')));
setTheme(true);
