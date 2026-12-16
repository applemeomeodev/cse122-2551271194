"use strict";
const descriptions = {
  'Vịnh Hạ Long':'Khám phá vịnh biển Quảng Ninh, trải nghiệm du thuyền và các đảo đá vôi.',
  'Thác Bản Giốc':'Ghé Cao Bằng, ngắm thác nước hùng vĩ và tìm hiểu cảnh sắc vùng biên.',
  'Fansipan':'Khám phá đỉnh Fansipan, ngắm mây và phong cảnh núi rừng Tây Bắc.',
  'Khám phá Việt Nam':'Chọn một trong ba điểm đến: Vịnh Hạ Long, Thác Bản Giốc hoặc Fansipan.'
};
document.querySelector('#tour-modal').addEventListener('show.bs.modal', event => {
  const place = event.relatedTarget?.dataset.place || 'Khám phá Việt Nam';
  document.querySelector('#tour-title').textContent = place;
  document.querySelector('#tour-description').textContent = descriptions[place];
});
