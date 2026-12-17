"use strict";
const form = document.querySelector('#club-form');
const status = document.querySelector('#club-status');
form.addEventListener('submit', event => {
  event.preventDefault();
  // required, type=email và pattern được trình duyệt kiểm tra trước sự kiện submit.
  if (!form.checkValidity()) { form.reportValidity(); return; }
  const data = new FormData(form);
  status.textContent = `Thông tin đăng ký hợp lệ: ${data.get('fullName')} – ${data.get('className')} – ${data.get('level')}.`;
  status.hidden = false;
});
form.addEventListener('reset', () => { status.hidden = true; status.textContent = ''; });
form.addEventListener('input', () => { status.hidden = true; });
