"use strict";
const places = {
  1:{name:'Hang Sơn Đoòng',image:'2-son-doong.jpg',description:'Hang Sơn Đoòng thuộc Quảng Bình, nổi bật với không gian hang động khổng lồ, sông ngầm và hệ sinh thái độc đáo. Chuyến thám hiểm cần được tổ chức phù hợp và có người hướng dẫn.'},
  4:{name:'Đồng bằng sông Cửu Long',image:'5-mekong.jpg',description:'Miền sông nước Nam Bộ với chợ nổi, vườn cây trái và văn hóa miệt vườn. Du khách có thể trải nghiệm đi thuyền và tìm hiểu đời sống của người dân địa phương.'},
  5:{name:'Động Phong Nha',image:'6-phong-nha.jpg',description:'Động Phong Nha thuộc Quảng Bình, có sông ngầm và hệ thống thạch nhũ đa dạng. Hành trình bằng thuyền đưa du khách khám phá vẻ đẹp của hang động.'}
};
let currentPlace = places[1];
document.querySelector('#detail-modal').addEventListener('show.bs.modal', event => {
  currentPlace = places[event.relatedTarget?.dataset.place] || places[1];
  document.querySelector('#detail-title').textContent = currentPlace.name;
  const image = document.querySelector('#detail-image'); image.src = `images/${currentPlace.image}`; image.alt = currentPlace.name;
  document.querySelector('#detail-description').textContent = currentPlace.description;
});
document.querySelector('#book-button').addEventListener('click', () => {
  const status = document.querySelector('#booking-status'); status.hidden = false;
  status.textContent = `Bạn đã chọn ${currentPlace.name}. Đây là thao tác đặt tour minh họa, chưa tạo đặt chỗ thực tế.`;
});
