"use strict";
const image = document.querySelector('#rose');
document.querySelector('.effects').addEventListener('click', event => {
  const selected = event.target.closest('[data-effect]');
  if (!selected) return;
  image.className = selected.dataset.effect;
  document.querySelectorAll('[data-effect]').forEach(button => {
    const active = button === selected;
    button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active));
  });
  document.querySelector('#effect-status').textContent = `Hiệu ứng ${selected.textContent}`;
});
