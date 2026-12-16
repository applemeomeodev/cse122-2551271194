"use strict";
const initialStudents = [
  ['Nguyễn Văn An','67CNTT1',8.5],['Trần Thị Bình','67CNTT1',7.0],['Lê Minh Cường','67CNTT2',5.5],['Phạm Thu Dung','67KTPM1',9.0],['Hoàng Gia Hân','67KTPM1',6.5],
  ['Vũ Quang Huy','67CNTT2',7.5],['Đặng Ngọc Linh','67CNTT1',8.0],['Đỗ Hải Nam','67KTPM1',5.0],['Bùi Thanh Mai','67CNTT2',9.0],['Phan Đức Anh','67CNTT1',6.0],
  ['Ngô Thu Hà','67CNTT2',8.5],['Trịnh Minh Khang','67KTPM1',7.0],['Dương Thảo Nhi','67CNTT1',9.5],['Hồ Quốc Bảo','67CNTT2',5.5]
];
// Dữ liệu mẫu cố định cho bài thực hành, tổng cộng 42 bản ghi.
const students = Array.from({length:42}, (_,i) => ({id:String(2251060001+i),name:initialStudents[i%14][0],className:initialStudents[i%14][1],score:initialStudents[i%14][2]}));
const pageSize = 5;
const totalPages = Math.ceil(students.length / pageSize);
let currentPage = 1;
const tbody = document.querySelector('#student-table');
const pagination = document.querySelector('#pagination');
function pageButton(label, page, disabled=false, active=false, ariaLabel='') {
  const li = document.createElement('li'); li.className = `page-item${disabled?' disabled':''}${active?' active':''}`;
  const button = document.createElement('button'); button.type = 'button'; button.className = 'page-link'; button.textContent = label; button.disabled = disabled;
  if (active) button.setAttribute('aria-current','page');
  if (ariaLabel) button.setAttribute('aria-label',ariaLabel);
  button.addEventListener('click', () => { currentPage = page; renderStudents(); }); li.append(button); return li;
}
function renderStudents() {
  tbody.replaceChildren();
  const start = (currentPage-1)*pageSize;
  students.slice(start,start+pageSize).forEach((student,index) => {
    const row = document.createElement('tr');
    [start+index+1,student.id,student.name,student.className,student.score.toFixed(1)].forEach((value,column) => {
      const cell = document.createElement(column===0?'th':'td');
      if (column===0) cell.scope = 'row'; if (column===4) cell.className = 'text-center'; cell.textContent = value; row.append(cell);
    });
    const cell = document.createElement('td'), badge = document.createElement('span');
    const passed = student.score >= 6;
    badge.className = `badge ${passed?'bg-success':'bg-warning text-dark'}`; badge.textContent = passed?'Đạt':'Thi lại'; cell.append(badge); row.append(cell); tbody.append(row);
  });
  pagination.replaceChildren(pageButton('«',currentPage-1,currentPage===1,false,'Trang trước'));
  const first = Math.max(1,Math.min(currentPage-1,totalPages-2));
  for (let page=first; page<=Math.min(first+2,totalPages); page++) pagination.append(pageButton(String(page),page,false,page===currentPage));
  pagination.append(pageButton('»',currentPage+1,currentPage===totalPages,false,'Trang tiếp theo'));
  document.querySelector('#page-status').textContent = `Trang ${currentPage}/${totalPages} · Hiển thị ${start+1}–${Math.min(start+pageSize,students.length)} trên ${students.length} sinh viên`;
  document.querySelector('#total-count').textContent = `Tổng: ${students.length}`;
}
renderStudents();
