// The strip across the top: logo, HP, coins, floor, charms and deck size (plus the cover title).
import { VIEW, COLORS, RULES } from '../core/config.js';
import { panel, text, icon } from './painter.js';
import { CHARMS } from '../data/charms.js';
import { ROOM } from '../map/generate.js';

export function drawCharmIcon(ctx, id, x, y, r) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = '#3a2a18'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = COLORS.gold; ctx.stroke();
  const kind = CHARMS[id].icon, s = r / 16;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 2; ctx.strokeStyle = COLORS.ink;
  ctx.beginPath();
  if (kind === 'lantern') { ctx.ellipse(0, 1, 7, 10, 0, 0, 7); ctx.fillStyle = COLORS.blood; ctx.fill(); ctx.stroke(); ctx.fillStyle = COLORS.gold; ctx.fillRect(-4, -12, 8, 3); }
  else if (kind === 'gem') { ctx.moveTo(0, -10); ctx.lineTo(9, -2); ctx.lineTo(0, 10); ctx.lineTo(-9, -2); ctx.closePath(); ctx.fillStyle = '#c0392b'; ctx.fill(); ctx.stroke(); }
  else if (kind === 'ember') { icon(ctx, 'flame', 0, 0, 20, COLORS.ember); }
  else if (kind === 'jug') { ctx.ellipse(0, 3, 8, 8, 0, 0, 7); ctx.rect(-3, -10, 6, 6); ctx.fillStyle = '#a0522d'; ctx.fill(); ctx.stroke(); }
  else if (kind === 'spoon') { ctx.ellipse(0, -5, 5, 7, 0, 0, 7); ctx.fillStyle = COLORS.gold; ctx.fill(); ctx.stroke(); ctx.fillRect(-1.5, 2, 3, 10); }
  else { ctx.arc(0, 0, 8, 0, 7); ctx.lineWidth = 4; ctx.strokeStyle = COLORS.jade; ctx.stroke(); }
  ctx.restore();
}

export function drawTopBar(ctx, run, { cover = false } = {}) {
  panel(ctx, -4, -4, VIEW.w + 8, 50, 'rgba(18,12,28,0.92)', '#6b5236', 0);
  const hero = run.hero;
  text(ctx, "SEKAR'S SPIRIT DECK", 18, 31, { size: 20, color: COLORS.gold, outline: 3 });
  icon(ctx, 'heart', 280, 22, 24, COLORS.blood);
  text(ctx, `${hero.hp}/${hero.maxHp}`, 298, 30, { size: 19, outline: 3 });
  icon(ctx, 'coin', 400, 22, 22, COLORS.gold);
  text(ctx, String(run.coins), 416, 30, { size: 19, outline: 3 });
  const floor = run.position ? run.position.floor + 1 : 0;
  const here = run.position ? run.map.nodes.get(run.map.key(run.position.floor, run.position.lane)) : null;
  const roomType = run.battle ? run.battle.room : here && here.type;
  text(ctx, `Floor ${floor} of ${RULES.mapFloors}${roomType ? ' · ' + ROOM[roomType].label : ''}`, 640, 30, { size: 18, align: 'center', color: '#ffe6a8', outline: 3 });
  run.charms.forEach((c, i) => drawCharmIcon(ctx, c, 940 + i * 36, 22, 15));
  text(ctx, `Deck ${run.deck.length}`, 1262, 30, { size: 17, align: 'right', outline: 3 });
  if (cover) {
    text(ctx, "SEKAR'S", 520, 92, { size: 36, align: 'center', color: '#fff1c9', outline: 8 });
    text(ctx, 'SPIRIT DECK', 520, 146, { size: 58, align: 'center', color: COLORS.gold, outline: 10 });
    text(ctx, 'roguelike deckbuilder · haunted Mount Kabut', 520, 174, { size: 17, align: 'center', color: '#ffe6a8', outline: 5 });
  }
}
