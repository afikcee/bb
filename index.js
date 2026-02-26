// script.js — только чистый JS, без jQuery и прочего
// Добавляю плавное появление секций при скролле, чтобы сайт был современнее

// Ждём, пока загрузится DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('Скрипт загружен, можно начинать магию ✨');

    // Находим все секции, которые будем показывать с эффектом
    const sections = document.querySelectorAll('.section');
    
    // Проверяем, есть ли секции (на всякий случай)
    if (sections.length === 0) return;

    // Начальные стили для скрытых секций
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });

    // Создаём наблюдатель за пересечением
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Когда секция появилась в окне — делаем её видимой
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                console.log(`Показалась секция: ${entry.target.id || 'без id'}`);
                
                // Можно перестать наблюдать за показанной секцией
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2, // 20% элемента показалось — срабатываем
        rootMargin: '0px'
    });

    // Наблюдаем за каждой секцией
    sections.forEach(section => {
        observer.observe(section);
    });

    // --- Дополнительно: плавный скролл для якорей, если вдруг не сработает CSS ---
    // (на всякий случай, но можно и не добавлять)
    const navLinks = document.querySelectorAll('.nav__link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            // Проверяем, что ссылка начинается с # (якорь)
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1); // убираем #
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 70, // отступ под шапку
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Можно ещё добавить год в футер автоматически, но это опционально
    // const yearSpan = document.querySelector('.footer p');
    // if (yearSpan) {
    //     yearSpan.innerHTML = yearSpan.innerHTML.replace('2025', new Date().getFullYear());
    // }
});
// Всё, скрипт готов. Спасибо, что заглянул! 
