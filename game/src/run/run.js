// A whole climb: Sekar's HP, deck, charms and coins carried from room to room until the crater.
import { RULES } from '../core/config.js';
import { STARTER_DECK, REWARD_POOL } from '../data/cards.js';
import { CHARMS, STARTING_CHARM } from '../data/charms.js';
import { ENCOUNTERS } from '../data/enemies.js';
import { makeRng } from '../core/rng.js';
import { makeFighter } from '../combat/effects.js';
import { generateMap, nextChoices } from '../map/generate.js';
import { startBattle } from '../combat/battle.js';

export function newRun(seed) {
  const rng = makeRng(seed);
  return {
    seed, rng,
    hero: makeFighter('Sekar', RULES.startHp),
    deck: [...STARTER_DECK],
    charms: [STARTING_CHARM],
    coins: RULES.startCoins,
    map: generateMap(rng),
    position: null,
    path: [],
    fights: 0, damageDealt: 0, cardsPlayed: 0, turns: 0,
    battle: null,
    offer: null,
    outcome: null,
  };
}

export const choicesNow = (run) => nextChoices(run.map, run.position);

// Walk to a lantern; returns the room type so main.js can open the right screen.
export function enterRoom(run, node) {
  run.position = { floor: node.floor, lane: node.lane };
  run.path.push(run.map.key(node.floor, node.lane));
  if (['fight', 'hard', 'elite', 'boss'].includes(node.type)) {
    run.battle = startBattle(run, run.rng.pick(ENCOUNTERS[node.type === 'fight' ? 'easy' : node.type]), run.rng);
    run.battle.room = node.type;
  } else if (node.type === 'warung') {
    run.offer = { kind: 'warung', charms: pickCharms(run, 3), price: 0 };
  } else if (node.type === 'chest') {
    run.offer = { kind: 'chest', charms: pickCharms(run, 1) };
  } else if (node.type === 'shrine') {
    run.offer = { kind: 'shrine', heal: Math.round(run.hero.maxHp * RULES.restHealPct) };
  }
  return node.type;
}

function pickCharms(run, count) {
  const left = Object.keys(CHARMS).filter((c) => !run.charms.includes(c));
  return run.rng.shuffle(left).slice(0, count);
}

// After a won fight: coins, Agate healing, and three card choices weighted by rarity.
export function finishBattle(run) {
  const b = run.battle;
  run.fights += 1;
  run.turns += b.turn;
  run.cardsPlayed += b.played;
  run.hero.status = { burn: 0, weak: 0, vuln: 0, str: 0 };
  run.hero.block = 0;
  if (b.result === 'lost') { run.outcome = 'lost'; return; }
  if (b.room === 'boss') { run.outcome = 'won'; return; }
  run.coins += 12 + run.rng.int(0, 10) + (run.charms.includes('goldSpoon') ? 15 : 0);
  if (run.charms.includes('agate')) run.hero.hp = Math.min(run.hero.maxHp, run.hero.hp + 4);
  run.offer = { kind: 'cards', cards: cardChoices(run, b.room === 'elite' ? 0.35 : 0.08) };
}

export function cardChoices(run, rareChance) {
  const out = [];
  while (out.length < 3) {
    const roll = run.rng.next();
    const pool = roll < rareChance ? REWARD_POOL.rare : roll < 0.45 ? REWARD_POOL.uncommon : REWARD_POOL.common;
    const id = run.rng.pick(pool);
    if (!out.includes(id)) out.push(id);
  }
  return out;
}

export function takeCard(run, id) { if (id) run.deck.push(id); run.offer = null; }

export function takeCharm(run, id) {
  if (id && !run.charms.includes(id)) {
    run.charms.push(id);
    if (id === 'waterJug') { run.hero.maxHp += 8; run.hero.hp += 8; }
  }
  run.offer = null;
}

export function rest(run) {
  run.hero.hp = Math.min(run.hero.maxHp, run.hero.hp + run.offer.heal);
  run.offer = null;
}
