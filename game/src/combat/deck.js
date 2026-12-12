// Draw pile, hand, discard and faded pile: the deck as it moves through one fight.
import { RULES } from '../core/config.js';
import { cardOf } from '../data/cards.js';

export function makePiles(deckIds, rng) {
  let uid = 0;
  const draw = rng.shuffle(deckIds.map((id) => ({ ...cardOf(id), uid: uid++ })));
  return { draw, hand: [], discard: [], faded: [] };
}

export function drawCards(piles, count, rng) {
  let drawn = 0;
  for (let i = 0; i < count; i++) {
    if (piles.hand.length >= RULES.maxHand) break;
    if (piles.draw.length === 0) {
      if (piles.discard.length === 0) break;
      piles.draw = rng.shuffle(piles.discard.splice(0));
    }
    piles.hand.push(piles.draw.pop());
    drawn++;
  }
  return drawn;
}

export function discardHand(piles) {
  piles.discard.push(...piles.hand.splice(0));
}

export function moveAfterPlay(piles, card) {
  const at = piles.hand.indexOf(card);
  if (at >= 0) piles.hand.splice(at, 1);
  (card.fade ? piles.faded : piles.discard).push(card);
}
