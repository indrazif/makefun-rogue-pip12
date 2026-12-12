// Screenshot staging: ?shot=cover|map|warung|victory builds a real game state with the game's own
// rules (real runs, real fights, real card plays) so each screenshot is a frame of the actual game.
import { newRun, enterRoom, finishBattle } from '../run/run.js';
import { startBattle, playCard } from '../combat/battle.js';
import { makeFx, absorbEvents, stepFx } from '../render/fx.js';
import { nextChoices } from '../map/generate.js';

const SHOT_SEED = 20261213;

// Walk the map by always taking the n-th lit lantern, without fighting (for the map shot).
function walk(run, picks) {
  for (const p of picks) {
    const list = nextChoices(run.map, run.position);
    const node = list[Math.min(p, list.length - 1)];
    run.position = { floor: node.floor, lane: node.lane };
    run.path.push(run.map.key(node.floor, node.lane));
  }
}

function handOf(b, ids) {
  // gather the named cards into the hand from wherever they are in the piles
  const all = [...b.piles.hand, ...b.piles.draw, ...b.piles.discard];
  b.piles.hand = []; b.piles.draw = []; b.piles.discard = [];
  for (const id of ids) {
    const at = all.findIndex((c) => c.id === id);
    b.piles.hand.push(all.splice(at, 1)[0]);
  }
  b.piles.draw = all.slice(0, 9);
  b.piles.discard = all.slice(9);
}

export function stageShot(app, name, positionOf) {
  const run = newRun(SHOT_SEED);
  app.run = run;
  run.deck.push('sambal', 'scarf', 'wavyKris', 'gamelan', 'emberFan', 'silat');
  run.charms.push('emberRing');
  run.coins = 87;
  if (name === 'cover') {
    walk(run, [1, 0, 1, 1, 0]);
    run.hero.hp = 49;
    const b = startBattle(run, ['wailer', 'genderuwo'], run.rng);
    b.room = 'hard';
    run.battle = b;
    handOf(b, ['emberFan', 'kris', 'kris', 'sambal', 'batik', 'wavyKris', 'scarf']);
    playCard(b, b.piles.hand[0], 1);      // Ember Fan on the Genderuwo: 3 damage, 4 Bara (Ember Ring)
    b.events.length = 0;
    b.enemies[0].step = 2;                // Wailer winds up Hair Lash (3×3)
    b.enemies[1].step = 1;                // Genderuwo raises the log: Log Smash 13
    // the moment in the shot: Kris Dance just hit the Wailer (number still popping),
    // Sambal Bomb lifted and aimed at the burning Genderuwo
    const fx = makeFx();
    playCard(b, b.piles.hand[0], 0);
    absorbEvents(fx, b.events, positionOf);
    stepFx(fx, 0.16);
    fx.shake = 0;
    app.fx = fx;
    app.screen = 'combat';
    app.cover = true;
    Object.assign(app.view, { lifted: 1, aiming: true, target: 1 });
    return;
  }
  if (name === 'map') {
    walk(run, [1, 0, 1, 1, 0]);
    run.hero.hp = 41;
    run.deck.push('flame', 'umbrella');
    app.screen = 'map';
    return;
  }
  if (name === 'warung') {
    walk(run, [1, 0, 1]);
    run.hero.hp = 44;
    const node = nextChoices(run.map, run.position).find((n) => n.type === 'warung') || [...run.map.nodes.values()].find((n) => n.type === 'warung');
    enterRoom(run, node.type === 'warung' ? node : { ...node, type: 'warung' });
    if (!run.offer || run.offer.kind !== 'warung') run.offer = { kind: 'warung', charms: ['rootBracelet', 'agate', 'waterJug'] };
    app.screen = 'room';
    return;
  }
  if (name === 'victory') {
    walk(run, [1, 0, 1, 1, 0, 0, 0]);
    run.deck.push('flame', 'umbrella', 'naga');
    run.charms.push('agate');
    const b = startBattle(run, ['queen'], run.rng);
    b.room = 'boss';
    b.enemies[0].hp = 1;
    run.battle = b;
    playCard(b, b.piles.hand.find((c) => c.type === 'attack') || b.piles.hand[0], 0);
    if (b.result !== 'won') { b.enemies[0].hp = 0; b.result = 'won'; }
    run.fights = 7; run.turns = 31; run.cardsPlayed = 96;
    finishBattle(run);
    run.hero.hp = 38;
    run.position = { floor: 7, lane: 0 };
    run.path.push(run.map.key(7, 0));
    app.screen = 'end';
  }
}
