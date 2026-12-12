// Boot: canvas, the frame loop and which screen draws; ?shot=… stages a screenshot moment.
import { makeApp, stepFlow } from './run/flow.js';
import { drawCombat, HERO_SPOT, enemySpots } from './render/combatView.js';
import { drawMap } from './render/mapView.js';
import { drawTitle, drawCardReward, drawKeeperRoom, drawRunEnd } from './render/screens.js';
import { absorbEvents, stepFx } from './render/fx.js';
import { LOOK_HEIGHT } from './render/sprites.js';
import { bindMouse } from './input/mouse.js';
import { bindKeyboard } from './input/keyboard.js';
import { stageShot } from './shots/stage.js';

const canvas = document.getElementById('screen');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const app = makeApp(Number(params.get('seed')) || (Date.now() % 100000) + 1);
window.spiritDeck = app;

// Where a fighter stands on screen, so damage numbers rise from the right head.
function positionOf(who) {
  const b = app.run && app.run.battle;
  if (!b) return null;
  if (who === b.hero) return { x: HERO_SPOT.x, y: HERO_SPOT.y - 210 };
  const i = b.enemies.indexOf(who);
  if (i < 0) return null;
  const p = enemySpots(b)[i];
  return { x: p.x, y: p.y - LOOK_HEIGHT[who.look] * 0.75 };
}

function draw(t) {
  const view = Object.assign(app.view, { run: app.run, battle: app.run && app.run.battle, fx: app.fx, t, cover: !!app.cover });
  if (app.screen === 'title') drawTitle(ctx, view);
  else if (app.screen === 'map') drawMap(ctx, view);
  else if (app.screen === 'combat') drawCombat(ctx, view);
  else if (app.screen === 'reward') drawCardReward(ctx, view);
  else if (app.screen === 'room') drawKeeperRoom(ctx, view);
  else if (app.screen === 'end') drawRunEnd(ctx, view);
}

let last = performance.now(), clock = 0;
const shot = params.get('shot');
if (shot) stageShot(app, shot, positionOf);

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shot) {
    clock += dt;
    if (app.run && app.run.battle) absorbEvents(app.fx, app.run.battle.events, positionOf);
    stepFx(app.fx, dt);
    stepFlow(app, dt);
  }
  draw(shot ? 1.3 : clock);
  requestAnimationFrame(frame);
}

bindMouse(canvas, app);
bindKeyboard(app);
draw(0);
document.body.dataset.ready = '1';
requestAnimationFrame(frame);
