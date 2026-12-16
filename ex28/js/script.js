"use strict";
const element = document.querySelector('#destination-carousel');
const toggle = document.querySelector('#autoplay-toggle');
if (window.bootstrap) {
  // Tự khởi động bằng cycle(); ride:false tránh để nút chuyển ảnh tự bật lại chế độ chạy.
  const carousel = bootstrap.Carousel.getOrCreateInstance(element, {interval:4000, ride:false, pause:false});
  let paused = false;
  carousel.cycle();
  element.addEventListener('slid.bs.carousel', () => {
    if (paused) carousel.pause();
  });
  toggle.addEventListener('click', () => {
    paused = !paused;
    if (paused) carousel.pause(); else carousel.cycle();
    toggle.textContent = paused ? 'Tiếp tục trình chiếu' : 'Tạm dừng trình chiếu';
    toggle.setAttribute('aria-pressed', String(paused));
  });
}
