const dialog = document.querySelector('#md');
const title = document.querySelector('#mdTitle');
const body = document.querySelector('#mdBody');

function renderPlace(trigger) {
  title.textContent = trigger.dataset.title;
  body.textContent = trigger.dataset.info;
}

dialog.addEventListener('show.bs.dialog', event => {
  if (event.relatedTarget) renderPlace(event.relatedTarget);
});
