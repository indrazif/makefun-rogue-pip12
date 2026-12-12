// Every card Sekar can carry up Mount Kabut. Effects are plain data read by combat/effects.js.
// type: attack (red frame) · skill (blue) · power (violet, stays for the fight)
// target: enemy (pick one) · all (every enemy) · self
export const CARDS = {
  kris:     { name: 'Kris Dance',      cost: 1, type: 'attack', target: 'enemy', art: 'kris',     text: 'Deal 6 damage.',                         fx: [{ dmg: 6 }] },
  batik:    { name: 'Batik Shield',    cost: 1, type: 'skill',  target: 'self',  art: 'shield',   text: 'Gain 5 Block.',                          fx: [{ block: 5 }] },
  emberFan: { name: 'Ember Fan',       cost: 1, type: 'attack', target: 'enemy', art: 'fan',      text: 'Deal 3. Apply 3 Bara.',                  fx: [{ dmg: 3 }, { burn: 3 }] },
  sambal:   { name: 'Sambal Bomb',     cost: 1, type: 'attack', target: 'enemy', art: 'chili',    text: 'Deal 2× the target\'s Bara.',            fx: [{ burnBurst: 2 }] },
  scarf:    { name: 'Whirlwind Scarf', cost: 2, type: 'attack', target: 'all',   art: 'scarf',    text: 'Deal 5 to ALL. Apply 2 Bara to ALL.',    fx: [{ dmg: 5 }, { burn: 2 }] },
  gamelan:  { name: 'Gamelan Echo',    cost: 1, type: 'skill',  target: 'self',  art: 'gong',     text: 'Your next attack plays twice. Fade.',    fx: [{ echo: 1 }], fade: true },
  jamu:     { name: 'Turmeric Jamu',   cost: 1, type: 'skill',  target: 'self',  art: 'jamu',     text: 'Heal 4. Draw 1. Fade.',                  fx: [{ heal: 4 }, { draw: 1 }], fade: true },
  lionMask: { name: 'Lion Mask',       cost: 1, type: 'skill',  target: 'enemy', art: 'mask',     text: 'Apply 2 Cracked. Gain 4 Block.',         fx: [{ vuln: 2 }, { block: 4 }] },
  wavyKris: { name: 'Wavy Kris',       cost: 2, type: 'attack', target: 'enemy', art: 'wavy',     text: 'Deal 4 damage 3 times.',                 fx: [{ dmg: 4, hits: 3 }] },
  puppet:   { name: 'Shadow Puppet',   cost: 0, type: 'skill',  target: 'self',  art: 'puppet',   text: 'Draw 2 cards.',                          fx: [{ draw: 2 }] },
  flame:    { name: 'Eternal Flame',   cost: 2, type: 'power',  target: 'self',  art: 'flame',    text: 'Each turn: apply 2 Bara to ALL.',        fx: [{ power: 'flame', amount: 2 }] },
  bull:     { name: 'Bull Strength',   cost: 1, type: 'power',  target: 'self',  art: 'bull',     text: 'Gain 2 Might.',                          fx: [{ str: 2 }] },
  umbrella: { name: 'Holy Umbrella',   cost: 2, type: 'skill',  target: 'self',  art: 'umbrella', text: 'Gain 12 Block. Apply 1 Dazed to ALL.',   fx: [{ block: 12 }, { weakAll: 1 }] },
  wildfire: { name: 'Wildfire',        cost: 2, type: 'attack', target: 'enemy', art: 'fire',     text: 'Double target\'s Bara. Deal 8.',         fx: [{ burnDouble: 1 }, { dmg: 8 }] },
  kopi:     { name: 'Kopi Tubruk',     cost: 0, type: 'skill',  target: 'self',  art: 'coffee',   text: 'Gain 2 Energy. Fade.',                   fx: [{ energy: 2 }], fade: true },
  silat:    { name: 'Silat Kick',      cost: 1, type: 'attack', target: 'enemy', art: 'kick',     text: 'Deal 8. If it burns, draw 1.',           fx: [{ dmg: 8 }, { drawIfBurn: 1 }] },
  naga:     { name: 'Fire Naga',       cost: 3, type: 'attack', target: 'all',   art: 'naga',     text: 'Deal 10 to ALL. Apply 4 Bara to ALL.',   fx: [{ dmg: 10 }, { burn: 4 }] },
  rootStep: { name: 'Deer Step',       cost: 1, type: 'power',  target: 'self',  art: 'deer',     text: 'Each turn: gain 3 Block.',               fx: [{ power: 'deer', amount: 3 }] },
};

export const STARTER_DECK = ['kris', 'kris', 'kris', 'kris', 'kris', 'batik', 'batik', 'batik', 'batik', 'emberFan'];

export const REWARD_POOL = {
  common: ['sambal', 'lionMask', 'puppet', 'silat', 'jamu', 'kopi', 'emberFan'],
  uncommon: ['scarf', 'gamelan', 'wavyKris', 'umbrella', 'wildfire', 'bull', 'rootStep'],
  rare: ['flame', 'naga'],
};

export const KEYWORDS = {
  Bara: 'Embers: takes that much damage at turn start, then 1 fewer.',
  Cracked: 'Takes 50% more attack damage.',
  Dazed: 'Deals 25% less attack damage.',
  Might: 'Adds to every hit you deal.',
  Fade: 'Leaves the deck for the rest of the fight.',
};

export const cardOf = (id) => ({ id, ...CARDS[id] });
