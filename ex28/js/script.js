"use strict";
const element = document.querySelector('#destination-carousel');
const toggle = document.querySelector('#autoplay-toggle');
if (window.bootstrap) {
  const carousel = bootstrap.Carousel.getOrCreateInstance(element, {interval:4000, ride:'carousel'});
  let paused = false;
  toggle.addEventListener('click', () => {
    paused = !paused;
    if (paused) carousel.pause(); else carousel.cycle();
    toggle.textContent = paused ? 'Tiếp tục trình chiếu' : 'Tạm dừng trình chiếu';
    toggle.setAttribute('aria-pressed', String(paused));
  });
}
