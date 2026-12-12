// One fight: Sekar's turn (energy, hand, cards) then the spirits' turn (their shown intents).
import { RULES } from '../core/config.js';
import { ENEMIES } from '../data/enemies.js';
import { makeFighter, attackDamage, takeHit, addStatus, tickBurn, coolDown, isDead } from './effects.js';
import { makePiles, drawCards, discardHand, moveAfterPlay } from './deck.js';
import { actIntent } from './intents.js';

export function startBattle(run, encounter, rng) {
  const enemies = encounter.map((id, i) => {
    const def = ENEMIES[id];
    const hp = def.hp + rng.int(-2, 2) * (def.boss ? 0 : 1);
    return makeFighter(def.name, hp, { id, look: def.look, script: def.script, step: rng.int(0, def.boss ? 0 : def.script.length - 1), elite: !!def.elite, boss: !!def.boss, slot: i });
  });
  const hero = run.hero;
  hero.block = 0;
  hero.status = { burn: 0, weak: 0, vuln: 0, str: 0 };
  const b = { run, rng, hero, enemies, piles: makePiles(run.deck, rng), energy: 0, turn: 0, echo: 0, powers: { flame: 0, deer: 0 }, events: [], result: null, played: 0 };
  if (run.charms.includes('rootBracelet')) hero.block = 6;
  startTurn(b);
  if (run.charms.includes('redLantern')) b.energy += 1;
  return b;
}

const emberBonus = (b) => (b.run.charms.includes('emberRing') ? 1 : 0);
export const livingEnemies = (b) => b.enemies.filter((e) => !isDead(e));

export function startTurn(b) {
  b.turn += 1;
  const keep = b.turn === 1 ? b.hero.block : 0;
  b.hero.block = keep;
  const burnt = tickBurn(b.hero);
  if (burnt) b.events.push({ who: b.hero, kind: 'burn', hpLoss: burnt });
  if (b.powers.deer) { b.hero.block += b.powers.deer; b.events.push({ who: b.hero, kind: 'block', amount: b.powers.deer }); }
  if (b.powers.flame) for (const e of livingEnemies(b)) addStatus(e, 'burn', b.powers.flame + emberBonus(b));
  b.energy = RULES.energyPerTurn;
  drawCards(b.piles, RULES.handSize, b.rng);
  checkEnd(b);
}

export function canPlay(b, card) {
  return !b.result && card.cost <= b.energy;
}

// Play one card. targetIndex picks the enemy for 'enemy' cards.
export function playCard(b, card, targetIndex = 0) {
  if (!canPlay(b, card)) return false;
  const alive = livingEnemies(b);
  let target = b.enemies[targetIndex];
  if (card.target === 'enemy' && (!target || isDead(target))) target = alive[0];
  b.energy -= card.cost;
  moveAfterPlay(b.piles, card);
  const repeats = card.type === 'attack' && b.echo > 0 ? 2 : 1;
  if (card.type === 'attack' && b.echo > 0) b.echo -= 1;
  for (let r = 0; r < repeats; r++) {
    const targets = card.target === 'all' ? livingEnemies(b) : card.target === 'enemy' ? [target] : [];
    for (const fx of card.fx) applyFx(b, fx, targets);
  }
  b.played += 1;
  checkEnd(b);
  return true;
}

function hitEnemy(b, enemy, base) {
  if (isDead(enemy)) return;
  const res = takeHit(enemy, attackDamage(base, b.hero, enemy));
  b.events.push({ who: enemy, kind: 'hit', ...res });
}

function applyFx(b, fx, targets) {
  const hero = b.hero;
  if (fx.dmg) for (const t of targets) for (let h = 0; h < (fx.hits || 1); h++) hitEnemy(b, t, fx.dmg);
  if (fx.burn) for (const t of targets) if (!isDead(t)) { addStatus(t, 'burn', fx.burn + emberBonus(b)); b.events.push({ who: t, kind: 'status', key: 'burn', amount: fx.burn + emberBonus(b) }); }
  if (fx.burnBurst) for (const t of targets) hitEnemy(b, t, t.status.burn * fx.burnBurst - hero.status.str);
  if (fx.burnDouble) for (const t of targets) t.status.burn *= 2;
  if (fx.vuln) for (const t of targets) { addStatus(t, 'vuln', fx.vuln); b.events.push({ who: t, kind: 'status', key: 'vuln', amount: fx.vuln }); }
  if (fx.weakAll) for (const t of livingEnemies(b)) addStatus(t, 'weak', fx.weakAll);
  if (fx.block) { hero.block += fx.block; b.events.push({ who: hero, kind: 'block', amount: fx.block }); }
  if (fx.heal) { const h = Math.min(fx.heal, hero.maxHp - hero.hp); hero.hp += h; b.events.push({ who: hero, kind: 'heal', amount: h }); }
  if (fx.draw) drawCards(b.piles, fx.draw, b.rng);
  if (fx.drawIfBurn && targets.some((t) => t.status.burn > 0)) drawCards(b.piles, fx.drawIfBurn, b.rng);
  if (fx.energy) b.energy += fx.energy;
  if (fx.echo) b.echo += fx.echo;
  if (fx.str) addStatus(hero, 'str', fx.str);
  if (fx.power) b.powers[fx.power] += fx.amount;
}

// The gong: Sekar's turn ends, each living spirit burns, drops its block and acts.
export function endTurn(b) {
  if (b.result) return;
  discardHand(b.piles);
  coolDown(b.hero);
  for (const e of livingEnemies(b)) {
    const burnt = tickBurn(e);
    if (burnt) b.events.push({ who: e, kind: 'burn', hpLoss: burnt });
    if (isDead(e)) continue;
    e.block = 0;
    b.events.push(...actIntent(e, b.hero));
    coolDown(e);
    if (isDead(b.hero)) break;
  }
  checkEnd(b);
  if (!b.result) startTurn(b);
}

function checkEnd(b) {
  if (b.result) return;
  if (isDead(b.hero)) b.result = 'lost';
  else if (livingEnemies(b).length === 0) b.result = 'won';
}
