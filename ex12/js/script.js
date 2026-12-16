"use strict";
const form = document.querySelector('#calendar-form');
const dayInput = document.querySelector('#day');
const monthInput = document.querySelector('#month');
const yearInput = document.querySelector('#year');
const error = document.querySelector('#date-error');
const weekdays = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
function updateGreeting() {
  const hour = new Date().getHours();
  document.querySelector('#greeting').textContent = hour < 12 ? 'Chào buổi sáng!' : hour < 18 ? 'Chào buổi chiều!' : 'Chào buổi tối!';
}
function renderCalendar() {
  const day = Number(dayInput.value), month = Number(monthInput.value), year = Number(yearInput.value);
  // setFullYear xử lý đúng cả năm 1–99, không tự chuyển thành 1901–1999.
  const date = new Date(0);
  date.setFullYear(year, month - 1, day);
  date.setHours(12, 0, 0, 0);
  if (!Number.isInteger(year) || year < 1 || year > 9999 || date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    error.textContent = 'Ngày không tồn tại. Vui lòng kiểm tra ngày, tháng và năm.';
    return;
  }
  error.textContent = '';
  document.querySelector('#calendar-year').textContent = year;
  document.querySelector('#calendar-month').textContent = `Tháng ${month}`;
  document.querySelector('#calendar-day').textContent = day;
  document.querySelector('#calendar-weekday').textContent = weekdays[date.getDay()];
  updateGreeting();
}
const today = new Date();
dayInput.value = today.getDate(); monthInput.value = today.getMonth() + 1; yearInput.value = today.getFullYear();
form.addEventListener('submit', event => { event.preventDefault(); renderCalendar(); });
renderCalendar();
setInterval(updateGreeting, 60000);
