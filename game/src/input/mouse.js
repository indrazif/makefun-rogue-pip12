// Mouse: hover lifts cards and lights lanterns; clicks play, aim, ring the gong and pick rewards.
import { VIEW } from '../core/config.js';
import { END_BUTTON } from '../render/combatView.js';
import { pickCard, aimAt, ringGong, chooseLantern, chooseOffer, startClimb, resetAim } from '../run/flow.js';
import { unlockAudio } from '../audio/synth.js';

const inside = (r, x, y) => x >= r.x && y >= r.y && x <= r.x + r.w && y <= r.y + r.h;

function toCanvas(canvas, e) {
  const r = canvas.getBoundingClientRect();
  return [((e.clientX - r.left) / r.width) * VIEW.w, ((e.clientY - r.top) / r.height) * VIEW.h];
}

function cardUnder(view, x, y) {
  const hits = view.cardHits || [];
  for (let i = hits.length - 1; i >= 0; i--) {
    const c = hits[i];
    if (inside({ x: c.x, y: c.y, w: c.w, h: c.w * 1.4 }, x, y)) return i;
  }
  return -1;
}

export function bindMouse(canvas, app) {
  canvas.addEventListener('mousemove', (e) => {
    const [x, y] = toCanvas(canvas, e);
    const v = app.view;
    if (app.screen === 'combat') {
      v.hoverEnd = inside(END_BUTTON, x, y);
      if (v.aiming) { const hit = (v.enemyHits || []).find((h) => inside(h, x, y)); if (hit) v.target = hit.index; }
    } else if (app.screen === 'map') {
      v.hoverNode = ((v.mapHits || []).find((h) => inside(h, x, y)) || {}).node || null;
    } else {
      const hits = v.choiceHits || [];
      v.hoverChoice = hits.findIndex((h) => inside(h, x, y) && (h.action === 'card' || h.action === 'charm'));
    }
  });
  canvas.addEventListener('mousedown', (e) => {
    unlockAudio();
    canvas.focus();
    const [x, y] = toCanvas(canvas, e);
    const v = app.view;
    if (e.button === 2) { resetAim(app); return; }
    if (app.screen === 'combat') {
      const ci = cardUnder(v, x, y);
      if (ci >= 0) return pickCard(app, ci);
      if (v.aiming) { const hit = (v.enemyHits || []).find((h) => inside(h, x, y)); if (hit) return aimAt(app, hit.index); }
      if (inside(END_BUTTON, x, y)) return ringGong(app);
      resetAim(app);
    } else if (app.screen === 'map') {
      const hit = (v.mapHits || []).find((h) => inside(h, x, y));
      if (hit) chooseLantern(app, hit.node);
    } else {
      const hit = (v.choiceHits || []).find((h) => inside(h, x, y));
      if (!hit) return;
      if (hit.action === 'start') startClimb(app);
      else if (hit.action === 'restart') { app.screen = 'title'; }
      else chooseOffer(app, hit.action, hit.id);
    }
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
}
