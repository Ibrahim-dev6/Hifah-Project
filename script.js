// Hamburger menu kholna aur band karna
const menu = document.getElementById('menu');
const menuBtn = document.getElementById('menuBtn');

menuBtn.addEventListener('click', () => {
  menu.classList.toggle('open');
});

// Menu ke link par click karne se menu band ho jaye
menu.addEventListener('click', () => {
  menu.classList.remove('open');
});

// Amazon / Walmart tabs: jis par click ho wo active ban jaye
const tabs = document.querySelectorAll('.tab');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
  });
});
