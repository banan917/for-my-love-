
// ОПРЕДЕЛЯЕМ ТИП СТРАНИЦЫ

const isColdPage = document.body.classList.contains('cold-page');

const particles = document.getElementById('particles');

// СИМВОЛЫ ДЛЯ АНИМАЦИИ

const warmSymbols = ['♡', '♥', '✦', '✧', '🌸'];

const coldSymbols = ['·', '▪', '✧', '°'];

// СОЗДАНИЕ ЧАСТИЦ

function createParticle() {

    const element = document.createElement('div');

    element.className = 'particle';

    if (isColdPage) {

        element.innerHTML =
            coldSymbols[Math.floor(Math.random() * coldSymbols.length)];

        element.style.color = '#a0a8b5';
        element.style.fontSize = (8 + Math.random() * 10) + 'px';
        element.style.opacity = '0.4';

    } else {

        element.innerHTML =
            warmSymbols[Math.floor(Math.random() * warmSymbols.length)];

        element.style.color = '#ff9aaf';
        element.style.fontSize = (12 + Math.random() * 17) + 'px';

    }

    element.style.left = Math.random() * 100 + '%';

    element.style.animationDuration =
        (7 + Math.random() * 9) + 's';

    particles.appendChild(element);

    setTimeout(() => {
        element.remove();
    }, 17000);

}


// ЗАПУСК АНИМАЦИИ

setInterval(createParticle, isColdPage ? 1000 : 450);
