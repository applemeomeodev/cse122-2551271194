"use strict";
const form = document.querySelector('#register-form');
const fields = [...form.querySelectorAll('input')];
const status = document.querySelector('#register-status');
let submitted = false;
function messageFor(field) {
  const value = field.value;
  if (field.id === 'full-name') return value.trim() ? '' : 'Vui lòng nhập họ và tên';
  if (field.id === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Email không hợp lệ (cần tên miền đầy đủ)';
  if (field.id === 'password') return value.length >= 6 ? '' : 'Mật khẩu phải có ít nhất 6 ký tự';
  return value && value === document.querySelector('#password').value ? '' : 'Xác nhận mật khẩu phải khớp với mật khẩu';
}
function validate(field) {
  const message = messageFor(field);
  field.classList.toggle('invalid', Boolean(message)); field.classList.toggle('valid', !message);
  field.setAttribute('aria-invalid', String(Boolean(message)));
  const feedback = document.querySelector(`#${field.id}-message`);
  feedback.textContent = message ? `✗ ${message}` : '✓ Hợp lệ'; feedback.classList.toggle('valid', !message);
  return !message;
}
fields.forEach(field => {
  field.addEventListener('blur', () => validate(field));
  field.addEventListener('input', () => {
    status.textContent = '';
    if (submitted || field.classList.contains('valid') || field.classList.contains('invalid')) validate(field);
    const confirmation = document.querySelector('#confirm-password');
    if (field.id === 'password' && (submitted || confirmation.value)) validate(confirmation);
  });
});
form.addEventListener('submit', event => {
  event.preventDefault(); submitted = true; status.textContent = '';
  const results = fields.map(validate);
  if (results.every(Boolean)) status.textContent = 'Dữ liệu hợp lệ! Đăng ký thành công trong bản minh họa.';
  else fields[results.indexOf(false)].focus();
});
