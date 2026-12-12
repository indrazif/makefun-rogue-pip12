// Keyboard: 1–5 cards, Tab target, Enter confirm, E gong, Esc cancel, 1–3 lanterns and rewards, M mute.
import { pickCard, cycleTarget, aimAt, ringGong, chooseLantern, chooseOffer, startClimb, resetAim, lanterns } from '../run/flow.js';
import { toggleMute, unlockAudio } from '../audio/synth.js';

export function bindKeyboard(app) {
  window.addEventListener('keydown', (e) => {
    unlockAudio();
    const k = e.key.toLowerCase();
    if (k === 'm') { toggleMute(); return; }
    const num = Number(e.key);
    if (app.screen === 'title') { if (k === 'enter' || k === ' ') startClimb(app); return; }
    if (app.screen === 'end') { if (k === 'enter') app.screen = 'title'; return; }
    if (app.screen === 'combat') {
      if (k === 'tab') { e.preventDefault(); cycleTarget(app); }
      else if (num >= 1 && num <= 9) pickCard(app, num - 1);
      else if (k === 'enter' && app.view.aiming) aimAt(app, app.view.target);
      else if (k === 'e') ringGong(app);
      else if (k === 'escape') resetAim(app);
      return;
    }
    if (app.screen === 'map') {
      const list = lanterns(app);
      if (num >= 1 && num <= list.length) chooseLantern(app, list[num - 1]);
      return;
    }
    const offer = app.run.offer;
    if (!offer) return;
    if (k === 's') return chooseOffer(app, 'skip');
    if (offer.kind === 'cards' && num >= 1 && num <= 3) chooseOffer(app, 'card', offer.cards[num - 1]);
    else if (offer.kind === 'shrine' && num === 1) chooseOffer(app, 'rest');
    else if (offer.charms && num >= 1 && num <= offer.charms.length) chooseOffer(app, 'charm', offer.charms[num - 1]);
  });
}
