// Мобильное меню
const burger = document.querySelector('.burger');
const navMenu = document.querySelector('.nav-menu');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Закрытие меню при клике на ссылку
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        burger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Плавная прокрутка
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Анимация при скролле
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Наблюдаем за элементами для анимации
document.querySelectorAll('.about, .portfolio, .services, .contact').forEach(section => {
    observer.observe(section);
});

// Форма обратной связи
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Получаем значения полей
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        // Простая валидация
        if (name && email && message) {
            // Здесь будет код для отправки формы
            alert('Спасибо за ваше сообщение! Я свяжусь с вами в ближайшее время.');
            this.reset();
        } else {
            alert('Пожалуйста, заполните все поля формы.');
        }
    });
}

// Добавляем классы для анимации элементов при загрузке
window.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('loaded');
});

// Инициализация анимаций при загрузке
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.about, .portfolio, .services, .contact');
    
    sections.forEach(section => {
        // Проверяем, видна ли секция при загрузке
        const rect = section.getBoundingClientRect();
        const isVisible = (rect.top < window.innerHeight && rect.bottom >= 0);
        
        if (isVisible) {
            section.classList.add('animated');
        }
    });
});