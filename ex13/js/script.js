"use strict";
const clock = document.querySelector('#clock');
const digits = document.querySelectorAll('[data-digit]');
function updateClock() {
  const now = new Date();
  const time = [now.getHours(), now.getMinutes(), now.getSeconds()].map(value => String(value).padStart(2, '0')).join('');
  digits.forEach((image, index) => {
    const source = `images/0${time[index]}.gif`;
    if (image.getAttribute('src') !== source) image.src = source;
    image.alt = time[index];
  });
  clock.setAttribute('aria-label', `${time.slice(0,2)} giờ ${time.slice(2,4)} phút ${time.slice(4,6)} giây`);
  const hour = now.getHours();
  document.querySelector('#greeting').textContent = hour < 12 ? 'Chào buổi sáng' : hour < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
}
updateClock();
setInterval(updateClock, 1000);
