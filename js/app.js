const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');

menuBtn.addEventListener('click', () => {
  sidebar.classList.toggle('show');
});

const themeBtn = document.getElementById('themeBtn');

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');

  if(document.body.classList.contains('dark')){
    themeBtn.innerHTML = '☀️';
  }else{
    themeBtn.innerHTML = '🌙';
  }
});