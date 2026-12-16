"use strict";
const topicTitles = {html:'Bài tập HTML cơ bản',javascript:'Bài tập JavaScript',objects:'Các đối tượng trong JavaScript',css:'CSS và bố cục hiện đại'};
const descriptions = {
  html:'Trung Tâm Tin học – ĐH KHTN. Chào mừng các bạn đến với ngôn ngữ HTML',
  javascript:'Thực hành biến, hàm và xử lý sự kiện bằng addEventListener.',
  objects:'Tìm hiểu String, Array và Date trong JavaScript.',
  css:'Thực hành Flexbox, CSS Grid và giao diện responsive.'
};
document.querySelector('.sidebar').addEventListener('click', event => {
  const button = event.target.closest('[data-topic]'); if (!button) return;
  document.querySelectorAll('[data-topic]').forEach(item => item.removeAttribute('aria-current'));
  button.setAttribute('aria-current','page');
  document.querySelector('#topic-title').textContent = topicTitles[button.dataset.topic];
  const paragraph = document.createElement('p'); paragraph.className = 'welcome';
  paragraph.textContent = descriptions[button.dataset.topic];
  document.querySelector('#lesson').replaceChildren(paragraph);
});
const lessons = {reverse:'Đảo chuỗi: duyệt chuỗi từ cuối về đầu để tạo chuỗi đảo ngược.',analyze:'Phân tích chuỗi: tìm độ dài, số từ và vị trí của một ký tự.',replace:'Tìm và thay thế: dùng replace() hoặc replaceAll() để thay đổi nội dung chuỗi.'};
document.querySelector('.submenu').addEventListener('click', event => {
  const link = event.target.closest('[data-lesson]'); if (!link) return;
  const paragraph = document.createElement('p'); paragraph.textContent = lessons[link.dataset.lesson];
  document.querySelector('#lesson').replaceChildren(paragraph);
});
