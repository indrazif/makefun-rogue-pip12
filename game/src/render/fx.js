// Juice: damage numbers that pop and fall, screen shake, hit flashes and the played-card flight.
import { COLORS } from '../core/config.js';
import { text } from './painter.js';

export function makeFx() {
  return { floats: [], shake: 0, flash: new Map(), lunge: 0, flying: null, banner: null };
}

// Turn combat events into floating numbers above whoever they touched.
export function absorbEvents(fx, events, positionOf) {
  for (const ev of events.splice(0)) {
    const p = positionOf(ev.who);
    if (!p) continue;
    const jitter = (fx.floats.length % 3) * 22 - 22;
    if (ev.kind === 'hit' || ev.kind === 'burn') {
      if (ev.hpLoss > 0) fx.floats.push({ x: p.x + jitter, y: p.y, text: `-${ev.hpLoss}`, color: ev.kind === 'burn' ? COLORS.ember : '#ffffff', size: 40 + Math.min(24, ev.hpLoss), age: 0 });
      if (ev.soaked > 0) fx.floats.push({ x: p.x - 40, y: p.y + 30, text: `${ev.soaked} blocked`, color: COLORS.sky, size: 20, age: 0 });
      fx.flash.set(ev.who, 1);
      fx.shake = Math.max(fx.shake, Math.min(14, 4 + (ev.hpLoss || 0) / 2));
    } else if (ev.kind === 'block') {
      fx.floats.push({ x: p.x, y: p.y + 20, text: `+${ev.amount} Block`, color: COLORS.sky, size: 24, age: 0 });
    } else if (ev.kind === 'heal') {
      fx.floats.push({ x: p.x, y: p.y, text: `+${ev.amount}`, color: COLORS.jade, size: 32, age: 0 });
    } else if (ev.kind === 'status') {
      const names = { burn: 'Bara', weak: 'Dazed', vuln: 'Cracked', str: 'Might' };
      fx.floats.push({ x: p.x + 50, y: p.y + 40, text: `${names[ev.key]} +${ev.amount}`, color: ev.key === 'burn' ? COLORS.ember : COLORS.gold, size: 20, age: 0 });
    }
  }
}

export function stepFx(fx, dt) {
  for (const f of fx.floats) f.age += dt;
  fx.floats = fx.floats.filter((f) => f.age < 1.3);
  fx.shake = Math.max(0, fx.shake - dt * 40);
  for (const [k, v] of fx.flash) { if (v - dt * 4 <= 0) fx.flash.delete(k); else fx.flash.set(k, v - dt * 4); }
  fx.lunge = Math.max(0, fx.lunge - dt * 3);
  if (fx.flying) { fx.flying.t += dt * 3.2; if (fx.flying.t >= 1) fx.flying = null; }
  if (fx.banner) { fx.banner.t += dt; if (fx.banner.t > 1.4) fx.banner = null; }
}

export function drawFloats(ctx, fx) {
  for (const f of fx.floats) {
    const rise = f.age < 0.25 ? f.age * 160 : 40 + (f.age - 0.25) * 30;
    const pop = f.age < 0.12 ? 0.6 + f.age * 4 : 1;
    ctx.globalAlpha = Math.min(1, 2.2 - f.age * 1.7);
    text(ctx, f.text, f.x, f.y - rise, { size: Math.round(f.size * pop), align: 'center', color: f.color, outline: 6 });
    ctx.globalAlpha = 1;
  }
}

export function shakeOffset(fx) {
  if (!fx.shake) return [0, 0];
  const s = fx.shake;
  return [Math.sin(fx.shake * 13.1) * s * 0.6, Math.cos(fx.shake * 17.3) * s * 0.4];
}
