// Tương tác khuyến khích trong đề: chuyển trạng thái active giữa ba trang.
const pagination = document.querySelector('#pagination');
let currentPage = 1;

function selectPage(page) {
  currentPage = Math.max(1, Math.min(3, page));
  pagination.querySelectorAll('[data-page]').forEach(link => {
    const active = Number(link.dataset.page) === currentPage;
    link.parentElement.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  pagination.querySelectorAll('[data-shift]').forEach(link => {
    const disabled = Number(link.dataset.shift) < 0 ? currentPage === 1 : currentPage === 3;
    link.parentElement.classList.toggle('disabled', disabled);
    if (disabled) {
      link.setAttribute('aria-disabled', 'true');
      link.setAttribute('tabindex', '-1');
    } else {
      link.removeAttribute('aria-disabled');
      link.removeAttribute('tabindex');
    }
  });
}

pagination.addEventListener('click', event => {
  const link = event.target.closest('.page-link');
  if (!link) return;
  event.preventDefault();
  if (link.getAttribute('aria-disabled') === 'true') return;
  selectPage(link.dataset.page ? Number(link.dataset.page) : currentPage + Number(link.dataset.shift));
});
