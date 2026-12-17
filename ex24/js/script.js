"use strict";
document.querySelector('.plans').addEventListener('click', event => {
  const button = event.target.closest('[data-plan]');
  if (button) document.querySelector('#plan-status').textContent = `Đã chọn gói ${button.dataset.plan}.`;
});
