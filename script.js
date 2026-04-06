const cards = document.querySelectorAll('.card');

window.addEventListener('scroll', () => {
    cards.forEach(card => {
        let position = card.getBoundingClientRect().top;
        if (position < window.innerHeight) {
            card.style.opacity = 1;
        }
    });
});