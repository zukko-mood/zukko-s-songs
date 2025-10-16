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