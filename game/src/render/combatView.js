// The fight screen: Sekar, the spirits with their intents, the hand, energy, piles and the gong.
import { VIEW, COLORS, RULES } from '../core/config.js';
import { panel, text, bar, icon, statusRow, roundRect } from './painter.js';
import { drawHero, drawEnemy, LOOK_HEIGHT } from './sprites.js';
import { drawCard } from './cardArt.js';
import { drawNightSlope } from './scenery.js';
import { drawFloats, shakeOffset } from './fx.js';
import { describeIntent } from '../combat/intents.js';
import { canPlay } from '../combat/battle.js';
import { drawTopBar } from './topBar.js';

export const HERO_SPOT = { x: 260, y: 455 };
export const GROUND = 455;
const CARD_W = 138;

export function enemySpots(b) {
  const n = b.enemies.length;
  if (n === 1) return [{ x: b.enemies[0].boss ? 930 : 900, y: GROUND }];
  return b.enemies.map((_, i) => ({ x: 800 + i * (n === 2 ? 265 : 175), y: GROUND }));
}

export function handLayout(b, liftedIndex = -1) {
  const n = b.piles.hand.length;
  const step = Math.min(CARD_W - 8, 700 / Math.max(1, n));
  const total = step * (n - 1) + CARD_W;
  const left = 640 - total / 2;
  return b.piles.hand.map((card, i) => {
    const mid = (n - 1) / 2;
    const angle = (i - mid) * 0.045;
    const lifted = i === liftedIndex;
    return { card, x: left + i * step, y: 506 + Math.abs(i - mid) * 6 - (lifted ? 42 : 0), w: CARD_W, angle: lifted ? 0 : angle, lifted };
  });
}

export const END_BUTTON = { x: 1088, y: 520, w: 160, h: 62 };

function drawIntent(ctx, enemy, hero, x, y) {
  const d = describeIntent(enemy, hero);
  const look = { attack: ['sword', COLORS.blood], block: ['shield', COLORS.sky], buff: ['up', COLORS.gold], debuff: ['spiral', COLORS.violet] }[d.kind];
  panel(ctx, x - 62, y - 30, 124, 50, 'rgba(20,12,30,0.9)', look[1], 14);
  icon(ctx, look[0], x - 36, y - 5, 30, look[1]);
  text(ctx, d.text || '!', x + 10, y + 6, { size: 26, align: 'center', outline: 5 });
  if (d.raw.weak || d.raw.vuln || d.raw.burn) icon(ctx, d.raw.burn ? 'flame' : d.raw.vuln ? 'crack' : 'spiral', x + 46, y - 5, 18, d.raw.burn ? COLORS.ember : COLORS.violet);
  text(ctx, d.label, x, y + 40, { size: 15, align: 'center', color: '#ffd9a0', outline: 4 });
}

function fighterPlate(ctx, f, x, y, w) {
  bar(ctx, x - w / 2, y, w, 18, f.hp / f.maxHp, f === null ? COLORS.blood : '#d8343f', `${f.hp}/${f.maxHp}`);
  if (f.block > 0) {
    icon(ctx, 'shield', x - w / 2 - 6, y + 9, 30, COLORS.sky);
    text(ctx, String(f.block), x - w / 2 - 6, y + 15, { size: 15, align: 'center', outline: 3 });
  }
  statusRow(ctx, f, x - w / 2, y + 36);
}

export function drawCombat(ctx, view) {
  const { run, battle: b, fx, t } = view;
  const [sx, sy] = shakeOffset(fx);
  ctx.save();
  ctx.translate(sx, sy);
  drawNightSlope(ctx, t, { crater: b.room === 'boss' });
  // Sekar
  drawHero(ctx, HERO_SPOT.x, HERO_SPOT.y, 1.12, t, fx.lunge);
  fighterPlate(ctx, b.hero, HERO_SPOT.x, HERO_SPOT.y + 16, 190);
  text(ctx, 'SEKAR', HERO_SPOT.x, HERO_SPOT.y + 76, { size: 18, align: 'center', color: '#ffe6a8', outline: 4 });
  // spirits
  const spots = enemySpots(b);
  view.enemyHits = [];
  b.enemies.forEach((e, i) => {
    if (e.hp <= 0) return;
    const p = spots[i];
    const scale = e.boss ? 1 : e.elite ? 1.05 : 1.15;
    const h = LOOK_HEIGHT[e.look] * scale;
    if (view.target === i && view.aiming) {
      ctx.save(); ctx.strokeStyle = COLORS.gold; ctx.lineWidth = 4; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.ellipse(p.x, p.y, 90, 22, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
    drawEnemy(ctx, e.look, p.x, p.y, scale, t + i, fx.flash.get(e) || 0);
    drawIntent(ctx, e, b.hero, p.x, p.y - h - 52);
    fighterPlate(ctx, e, p.x, p.y + 16, 170);
    text(ctx, e.name, p.x, p.y - h - 96, { size: 18, align: 'center', color: e.boss ? '#ff9a8a' : e.elite ? '#ffcf6b' : COLORS.paper, outline: 4 });
    view.enemyHits.push({ index: i, x: p.x - 90, y: p.y - h - 20, w: 180, h: h + 40 });
  });
  ctx.restore();

  drawTopBar(ctx, run, { cover: view.cover });
  // energy orb
  const ex = 96, ey = 566;
  const og = ctx.createRadialGradient(ex - 12, ey - 14, 6, ex, ey, 52);
  og.addColorStop(0, '#ffe9a0'); og.addColorStop(0.5, COLORS.ember); og.addColorStop(1, '#7a1f10');
  ctx.beginPath(); ctx.arc(ex, ey, 52, 0, Math.PI * 2); ctx.fillStyle = og; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = COLORS.gold; ctx.stroke();
  text(ctx, `${b.energy}/${RULES.energyPerTurn}`, ex, ey + 13, { size: 38, align: 'center', outline: 6 });
  text(ctx, 'ENERGY', ex, ey + 72, { size: 15, align: 'center', color: COLORS.gold, outline: 4 });
  // piles
  pile(ctx, 34, 666, 'DECK', b.piles.draw.length, '#3b6fb0');
  pile(ctx, 1186, 666, 'DISCARD', b.piles.discard.length, '#7a4a2a');
  if (b.piles.faded.length) text(ctx, `Faded ${b.piles.faded.length}`, 1220, 652, { size: 13, align: 'center', color: COLORS.muted, outline: 3 });
  // end-turn gong
  const eb = END_BUTTON, hot = view.hoverEnd;
  panel(ctx, eb.x, eb.y, eb.w, eb.h, hot ? '#7a4a12' : '#4a2c10', COLORS.gold, 30);
  ctx.beginPath(); ctx.arc(eb.x + 32, eb.y + 31, 20, 0, Math.PI * 2); ctx.fillStyle = COLORS.gold; ctx.fill(); ctx.strokeStyle = COLORS.ink; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.arc(eb.x + 32, eb.y + 31, 7, 0, Math.PI * 2); ctx.fillStyle = '#b07b16'; ctx.fill();
  text(ctx, 'END TURN', eb.x + 100, eb.y + 38, { size: 20, align: 'center', outline: 4 });
  text(ctx, `Turn ${b.turn}`, eb.x + eb.w / 2, eb.y - 10, { size: 15, align: 'center', color: COLORS.muted, outline: 3 });
  // hand
  const lay = handLayout(b, view.lifted);
  view.cardHits = lay;
  const order = lay.map((_, i) => i).filter((i) => i !== view.lifted);
  if (view.lifted >= 0 && view.lifted < lay.length) order.push(view.lifted);
  for (const i of order) {
    const L = lay[i];
    drawCard(ctx, L.card, L.x, L.y, L.lifted ? L.w * 1.12 : L.w, { playable: canPlay(b, L.card), lifted: L.lifted, angle: L.angle });
    text(ctx, String(i + 1), L.x + L.w - 14, L.y + L.w * 1.4 - 8, { size: 12, align: 'center', color: '#6b5236' });
  }
  // aiming arrow from the lifted card to its target
  if (view.aiming && view.lifted >= 0 && lay[view.lifted] && view.target >= 0) {
    const from = lay[view.lifted], to = spots[view.target];
    const fx0 = from.x + from.w * 0.56, fy0 = from.y;
    const tx = to.x, ty = to.y - 110;
    ctx.save(); ctx.strokeStyle = COLORS.gold; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.setLineDash([2, 16]);
    ctx.beginPath(); ctx.moveTo(fx0, fy0); ctx.quadraticCurveTo((fx0 + tx) / 2, fy0 - 260, tx, ty); ctx.stroke();
    ctx.setLineDash([]); ctx.fillStyle = COLORS.gold;
    ctx.beginPath(); ctx.arc(tx, ty, 12, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  drawFloats(ctx, fx);
  if (fx.banner) {
    const a = Math.min(1, fx.banner.t * 4, (1.4 - fx.banner.t) * 3);
    ctx.globalAlpha = Math.max(0, a);
    panel(ctx, 390, 270, 500, 80, 'rgba(20,12,30,0.92)', COLORS.gold, 16);
    text(ctx, fx.banner.text, 640, 322, { size: 34, align: 'center', color: COLORS.gold, outline: 5 });
    ctx.globalAlpha = 1;
  }
}

function pile(ctx, x, y, label, n, color) {
  for (let i = 2; i >= 0; i--) { roundRect(ctx, x + i * 3, y - i * 3, 58, 40, 6); ctx.fillStyle = color; ctx.fill(); ctx.strokeStyle = COLORS.ink; ctx.lineWidth = 2; ctx.stroke(); }
  text(ctx, String(n), x + 32, y + 28, { size: 22, align: 'center', outline: 4 });
  text(ctx, label, x + 32, y + 2 - 10, { size: 12, align: 'center', color: COLORS.paper, outline: 3 });
  void VIEW;
}
