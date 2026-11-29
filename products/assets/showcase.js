
document.addEventListener('DOMContentLoaded', function () {
    const screens = document.querySelectorAll('.watch-screen');
    const indicators = document.querySelectorAll('.indicator');
    let current = 0;
    let timer;

    function show(index) {
        if (!screens.length) return;
        screens.forEach(function (el) { el.classList.remove('active'); });
        indicators.forEach(function (el) { el.classList.remove('active'); });
        screens[index].classList.add('active');
        if (indicators[index]) indicators[index].classList.add('active');
        current = index;
    }

    function next() {
        if (screens.length < 2) return;
        show((current + 1) % screens.length);
    }

    indicators.forEach(function (btn, index) {
        btn.addEventListener('click', function () {
            show(index);
            restart();
        });
    });

    function restart() {
        clearInterval(timer);
        if (screens.length > 1) timer = setInterval(next, 3500);
    }

    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function () {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (event) {
            const target = document.querySelector(this.getAttribute('href'));
            if (!target) return;
            event.preventDefault();
            window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
            if (navLinks) navLinks.classList.remove('active');
        });
    });

    show(0);
    restart();
});
