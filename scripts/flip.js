// Flip cards on the cast page: click, tap, Enter or Space turns the card over.

const flip_cards = document.querySelectorAll('.flip_card');

flip_cards.forEach(function (card) {
    card.addEventListener('click', function () {
        const is_flipped = card.classList.toggle('flipped');
        card.setAttribute('aria-pressed', is_flipped);
    });
});