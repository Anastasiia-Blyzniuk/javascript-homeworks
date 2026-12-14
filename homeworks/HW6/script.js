const suits = [
    { cardSuit: 'spade', color: 'black' },
    { cardSuit: 'diamond', color: 'red' },
    { cardSuit: 'heart', color: 'red' },
    { cardSuit: 'clubs', color: 'black' }
];

const values = ['6', '7', '8', '9', '10', 'jack', 'queen', 'king', 'ace'];
const deck = [];

for (const suit of suits) {
    for (const value of values) {
        deck.push({
            cardSuit: suit.cardSuit,
            value: value,
            color: suit.color
        });
    }
}
console.log('Уся колода:', deck);

const spadeAce = deck.find(card =>
    card.cardSuit === 'spade' && card.value === 'ace'
);

console.log('Піковий туз:', spadeAce);
//________________________//
const sixes = deck.filter(card => card.value === '6');
console.log('Усі шістки:', sixes);

//________________________//
const redCards = deck.filter(card => card.color === 'red');
console.log('Усі червоні карти:', redCards);

//________________________//
const diamonds = deck.filter(card => card.cardSuit === 'diamond');
console.log('Усі буби:', diamonds);

//________________________//
const clubsFromNine = deck.filter(card =>
    card.cardSuit === 'clubs' &&
    ['9', '10', 'jack', 'queen', 'king', 'ace'].includes(card.value)
);
console.log('Трефи від 9 та більше:', clubsFromNine);

//________________________//

const groupedDeck = deck.reduce((acc, card) => {
    if (card.cardSuit === 'spade') {
        acc.spades.push(card);
    } else if (card.cardSuit === 'diamond') {
        acc.diamonds.push(card);
    } else if (card.cardSuit === 'heart') {
        acc.hearts.push(card);
    } else if (card.cardSuit === 'clubs') {
        acc.clubs.push(card);
    }

    return acc;
}, {
    spades: [],
    diamonds: [],
    hearts: [],
    clubs: []
});
console.log('Колода за мастями:', groupedDeck);
