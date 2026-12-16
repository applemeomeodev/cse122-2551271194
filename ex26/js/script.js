"use strict";
const form = document.querySelector('#club-form');
const status = document.querySelector('#club-status');
form.addEventListener('submit', event => {
  event.preventDefault();
  // required, type=email và pattern được trình duyệt kiểm tra trước sự kiện submit.
  if (!form.checkValidity()) { form.reportValidity(); return; }
  const data = new FormData(form);
  status.textContent = `${data.get('fullName')}, bạn đã đăng ký CLB ở lớp ${data.get('className')}, trình độ ${data.get('level')}. Đây là kết quả minh họa, dữ liệu chưa gửi tới máy chủ.`;
  status.hidden = false;
});
form.addEventListener('reset', () => { status.hidden = true; status.textContent = ''; });
form.addEventListener('input', () => { status.hidden = true; });
