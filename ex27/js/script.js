function renderPlace({ title, info }, titleElement, bodyElement) {
  titleElement.textContent = title;
  bodyElement.textContent = info;
}

function initializeDetailsDialog() {
  const dialog = document.querySelector('#md');
  const titleElement = document.querySelector('#mdTitle');
  const bodyElement = document.querySelector('#mdBody');
  if (!dialog || !titleElement || !bodyElement) return;

  dialog.addEventListener('show.bs.dialog', event => {
    const trigger = event.relatedTarget;
    if (!(trigger instanceof HTMLElement)) return;
    renderPlace({
      title: trigger.dataset.title ?? 'Thông tin địa danh',
      info: trigger.dataset.info ?? ''
    }, titleElement, bodyElement);
  });
}

initializeDetailsDialog();
