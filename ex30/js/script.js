"use strict";
document.querySelectorAll('.sidebar .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.sidebar .nav-link').forEach(item => { item.classList.remove('active'); item.removeAttribute('aria-current'); });
    link.classList.add('active'); link.setAttribute('aria-current','page');
    const target = link.getAttribute('href');
    document.querySelector('#students').hidden = target !== '#students';
    document.querySelector('#scores').hidden = target !== '#scores';
  });
});
document.querySelector('#export-button').addEventListener('click', () => {
  const rows = [['Chỉ tiêu','Giá trị'],['Sinh viên','128'],['Đã nộp','96'],['Chưa nộp','32'],['Điểm trung bình','7.8'],['Chương 1','100%'],['Chương 2','82%'],['Chương 3','74%'],['Chương 4','45%']];
  const csv = '\ufeff' + rows.map(row => row.join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'}));
  const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'dashboard-report.csv'; anchor.click();
  setTimeout(() => URL.revokeObjectURL(url),1000);
  document.querySelector('#export-status').textContent = 'Đã xuất báo cáo CSV.';
});
