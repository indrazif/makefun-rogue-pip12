// Turns player intent (pick a card, aim, end the turn, choose a lantern or a reward) into game changes.
import { newRun, choicesNow, enterRoom, finishBattle, takeCard, takeCharm, rest } from '../run/run.js';
import { playCard, endTurn, canPlay, livingEnemies } from '../combat/battle.js';
import { makeFx } from '../render/fx.js';
import { sfx } from '../audio/synth.js';

export function makeApp(seed) {
  return { screen: 'title', run: null, seed, fx: makeFx(), view: { lifted: -1, aiming: false, target: -1, hoverChoice: -1 }, pendingEnd: 0 };
}

export function startClimb(app) {
  app.run = newRun(app.seed);
  app.seed = (app.seed * 48271 + 11) % 2147483647;
  app.screen = 'map';
}

export function chooseLantern(app, node) {
  const type = enterRoom(app.run, node);
  sfx.pick();
  if (app.run.battle) {
    app.screen = 'combat';
    app.fx = makeFx();
    app.fx.banner = { text: type === 'boss' ? 'THE QUEEN RISES!' : type === 'elite' ? 'A MASKED ELITE!' : 'SPIRITS AHEAD!', t: 0 };
    resetAim(app);
  } else {
    app.screen = 'room';
  }
}

export function resetAim(app) { Object.assign(app.view, { lifted: -1, aiming: false, target: -1 }); }

// Click or number key on a card in hand.
export function pickCard(app, index) {
  const b = app.run.battle;
  const card = b.piles.hand[index];
  if (!card || b.result) return;
  if (!canPlay(b, card)) { app.fx.shake = 4; return; }
  if (card.target === 'enemy') {
    if (app.view.lifted === index && app.view.aiming) { aimAt(app, app.view.target); return; }
    const alive = livingEnemies(b);
    Object.assign(app.view, { lifted: index, aiming: true, target: b.enemies.indexOf(alive[0]) });
    sfx.pick();
  } else {
    resolvePlay(app, card, 0);
  }
}

export function cycleTarget(app) {
  const b = app.run.battle;
  if (!app.view.aiming) return;
  const alive = b.enemies.map((e, i) => (e.hp > 0 ? i : -1)).filter((i) => i >= 0);
  const at = alive.indexOf(app.view.target);
  app.view.target = alive[(at + 1) % alive.length];
}

export function aimAt(app, enemyIndex) {
  const b = app.run.battle;
  if (!app.view.aiming) return;
  const card = b.piles.hand[app.view.lifted];
  resolvePlay(app, card, enemyIndex);
}

function resolvePlay(app, card, target) {
  const b = app.run.battle;
  if (!playCard(b, card, target)) return;
  sfx.card();
  if (card.type === 'attack') { app.fx.lunge = 1; sfx.hit(); }
  if (card.fx.some((f) => f.block)) sfx.block();
  resetAim(app);
  if (b.result) app.pendingEnd = 0.9;
}

export function ringGong(app) {
  const b = app.run.battle;
  if (b.result) return;
  resetAim(app);
  sfx.gong();
  endTurn(b);
  if (b.result) app.pendingEnd = 1.1;
}

// Called each frame: once a fight is decided, move on after a short beat so the last hit lands.
export function stepFlow(app, dt) {
  if (app.screen !== 'combat' || !app.pendingEnd) return;
  app.pendingEnd -= dt;
  if (app.pendingEnd > 0) return;
  app.pendingEnd = 0;
  finishBattle(app.run);
  app.run.battle = null;
  if (app.run.outcome) { app.screen = 'end'; (app.run.outcome === 'won' ? sfx.win : sfx.lose)(); }
  else app.screen = 'reward';
}

export function chooseOffer(app, action, id) {
  const run = app.run;
  if (action === 'card') takeCard(run, id);
  else if (action === 'charm') takeCharm(run, id);
  else if (action === 'rest') rest(run);
  else if (action === 'skip') { run.offer = null; }
  sfx.pick();
  app.view.hoverChoice = -1;
  app.screen = 'map';
}

export const lanterns = (app) => choicesNow(app.run);
