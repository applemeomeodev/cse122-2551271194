const form = document.querySelector('#frmClb');
const result = document.querySelector('#ketQua');

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const data = new FormData(form);
  result.textContent = `Đăng ký thành công: ${data.get('fullName')} (${data.get('studentId')} - ${data.get('className')}) | Kỹ năng: ${data.get('kn')}`;
  result.classList.remove('d-none');
});

form.addEventListener('reset', () => {
  result.classList.add('d-none');
  result.textContent = '';
});
