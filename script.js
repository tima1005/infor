const faders = document.querySelectorAll('.fade');

window.addEventListener('scroll', () => {
    faders.forEach(fade => {
        const top = fade.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            fade.classList.add('show');
        }
    });
});


