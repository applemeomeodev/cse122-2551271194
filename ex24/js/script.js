"use strict";
document.querySelector('.plans').addEventListener('click', event => {
  const button = event.target.closest('[data-plan]');
  if (button) document.querySelector('#plan-status').textContent = `Bạn đã chọn gói ${button.dataset.plan}. Đây là trang minh họa bảng giá, chưa có thanh toán trực tuyến.`;
});
