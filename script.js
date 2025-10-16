const menuBtn = document.getElementById('menu-btn');
const menuContent = document.getElementById('menu-content');
let timeoutId;

menuBtn.addEventListener('click', (event) => {
    event.stopPropagation(); // чтобы клик по кнопке не сработал как "вне меню"
    const isVisible = menuContent.style.display === 'block';
    menuContent.style.display = isVisible ? 'none' : 'block';

    // если меню открыто — запускаем таймер закрытия
    if (!isVisible) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            menuContent.style.display = 'none';
        }, 5000); // 5 секунд
    }
});

// закрытие при клике вне меню
document.addEventListener('click', (event) => {
    if (!menuContent.contains(event.target) && event.target !== menuBtn) {
        menuContent.style.display = 'none';
    }
});

const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Проверяем сохранённую тему
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark-theme');
  themeToggle.textContent = '☀️';
} else {
  body.classList.add('light-theme');
}

// При клике — переключаем
themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark-theme');
  body.classList.toggle('light-theme');

  const isDark = body.classList.contains('dark-theme');
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});