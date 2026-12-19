(() => {
  function validateForm(form) {
    if (form.checkValidity()) return true;
    form.reportValidity();
    return false;
  }

  function renderKetQua(form, result) {
    const data = new FormData(form);
    result.textContent = `Đăng ký thành công: ${data.get('fullName')} (${data.get('studentId')} - ${data.get('className')}) | Kỹ năng: ${data.get('kn')}`;
    result.classList.remove('d-none');
  }

  function resetForm(result) {
    result.classList.add('d-none');
    result.textContent = '';
  }

  function initializeClubForm() {
    const form = document.querySelector('#frmClb');
    const result = document.querySelector('#ketQua');
    if (!form || !result) return;

    form.addEventListener('submit', event => {
      event.preventDefault();
      if (validateForm(form)) renderKetQua(form, result);
    });
    form.addEventListener('reset', () => resetForm(result));
  }

  initializeClubForm();
})();
