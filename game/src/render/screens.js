// Non-fight screens: title, card reward, the keepers' rooms (warung, shrine, chest), victory and defeat.
import { VIEW, COLORS } from '../core/config.js';
import { panel, text, wrap, roundRect } from './painter.js';
import { drawCard } from './cardArt.js';
import { cardOf } from '../data/cards.js';
import { CHARMS, KEEPERS } from '../data/charms.js';
import { drawCharmIcon, drawTopBar } from './topBar.js';
import { drawHero, drawEnemy } from './sprites.js';
import { drawNightSlope } from './scenery.js';

function dim(ctx, a = 0.55) { ctx.fillStyle = `rgba(10,6,16,${a})`; ctx.fillRect(0, 0, VIEW.w, VIEW.h); }

// Keeper portraits: Mbok Sri (jamu seller), Pak Darmo (shrine keeper), Si Kancil (mouse-deer).
function drawKeeper(ctx, who, x, y, t) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 2) * 2);
  ctx.lineWidth = 3; ctx.strokeStyle = COLORS.ink;
  const blob = (cx, cy, rx, ry, c) => { ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill(); ctx.stroke(); };
  if (who === 'chest') {
    blob(0, -60, 50, 38, '#b07a44'); blob(42, -110, 22, 18, '#b07a44');
    blob(50, -114, 4, 4, COLORS.ink);
    ctx.beginPath(); ctx.moveTo(-40, -30); ctx.lineTo(-44, 0); ctx.moveTo(30, -30); ctx.lineTo(34, 0); ctx.stroke();
  } else {
    blob(0, -70, 58, 74, who === 'warung' ? '#c0392b' : '#3d5a3a');
    if (who === 'warung') { ctx.fillStyle = COLORS.gold; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(-30 + i * 12, -60 + (i % 2) * 14, 4, 0, 7); ctx.fill(); } }
    blob(0, -168, 34, 38, '#b47a4c');
    if (who === 'warung') blob(0, -196, 36, 18, '#1a1010'); else { ctx.beginPath(); ctx.rect(-34, -210, 68, 22); ctx.fillStyle = '#5a3a1a'; ctx.fill(); ctx.stroke(); }
    blob(-11, -168, 4, 4, COLORS.ink); blob(11, -168, 4, 4, COLORS.ink);
    ctx.beginPath(); ctx.arc(0, -154, 10, 0.2, Math.PI - 0.2); ctx.stroke();
    if (who === 'warung') { // the jamu basket of bottles
      ctx.beginPath(); ctx.rect(-80, -60, 60, 40); ctx.fillStyle = '#8a5a2e'; ctx.fill(); ctx.stroke();
      ['#f2a516', '#2fbf8f', '#e0252b'].forEach((c, i) => { ctx.beginPath(); ctx.rect(-74 + i * 18, -86, 12, 28); ctx.fillStyle = c; ctx.fill(); ctx.stroke(); });
    }
  }
  ctx.restore();
}

export function drawTitle(ctx, view) {
  drawNightSlope(ctx, view.t);
  drawHero(ctx, 330, 560, 1.5, view.t);
  drawEnemy(ctx, 'queen', 960, 560, 1, view.t);
  text(ctx, "SEKAR'S", 640, 150, { size: 52, align: 'center', color: '#fff1c9', outline: 10 });
  text(ctx, 'SPIRIT DECK', 640, 230, { size: 90, align: 'center', color: COLORS.gold, outline: 12 });
  text(ctx, 'Climb haunted Mount Kabut with a deck of kris dances, batik shields and ember fans.', 640, 280, { size: 20, align: 'center', outline: 5 });
  panel(ctx, 500, 600, 280, 64, 'rgba(74,44,16,0.95)', COLORS.gold, 30);
  text(ctx, 'Press Enter to climb', 640, 641, { size: 24, align: 'center', outline: 4 });
  view.choiceHits = [{ action: 'start', x: 500, y: 600, w: 280, h: 64 }];
}

export function drawCardReward(ctx, view) {
  const { run } = view;
  drawNightSlope(ctx, view.t); dim(ctx);
  text(ctx, 'THE SPIRITS SCATTER', 640, 120, { size: 44, align: 'center', color: COLORS.gold, outline: 8 });
  text(ctx, `+ coins · choose one card to add to your deck (1–3), or skip`, 640, 160, { size: 20, align: 'center', outline: 4 });
  view.choiceHits = [];
  run.offer.cards.forEach((id, i) => {
    const x = 330 + i * 230, y = 210, hot = view.hoverChoice === i;
    drawCard(ctx, cardOf(id), x - (hot ? 8 : 0), y - (hot ? 12 : 0), hot ? 190 : 176, { glow: hot });
    view.choiceHits.push({ action: 'card', id, x, y, w: 176, h: 246 });
  });
  panel(ctx, 560, 560, 160, 50, 'rgba(40,28,20,0.9)', '#8a7350', 24);
  text(ctx, 'Skip (S)', 640, 592, { size: 20, align: 'center' });
  view.choiceHits.push({ action: 'skip', x: 560, y: 560, w: 160, h: 50 });
  drawTopBar(ctx, run);
}

export function drawKeeperRoom(ctx, view) {
  const { run, t } = view;
  const kind = run.offer.kind;
  const keeper = KEEPERS[kind === 'chest' ? 'chest' : kind];
  drawNightSlope(ctx, t); dim(ctx, 0.4);
  // stall roof for the warung
  if (kind === 'warung') { ctx.fillStyle = '#8a2a1a'; ctx.beginPath(); ctx.moveTo(60, 230); ctx.lineTo(260, 150); ctx.lineTo(460, 230); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#5a3a1a'; ctx.fillRect(80, 230, 12, 300); ctx.fillRect(430, 230, 12, 300); }
  drawKeeper(ctx, kind, 260, 560, t);
  drawHero(ctx, 470, 600, 0.8, t);
  // dialogue box
  panel(ctx, 520, 90, 720, 140, 'rgba(246,231,196,0.96)', '#6b5236', 14);
  text(ctx, `${keeper.name}, ${keeper.role}`, 548, 128, { size: 22, color: '#8a2a1a' });
  const line = keeper.lines[(run.path.length) % keeper.lines.length];
  wrap(ctx, line, 660, 21, 'normal').forEach((ln, i) => text(ctx, ln, 548, 164 + i * 28, { size: 21, color: '#2a1a10', weight: 'normal' }));
  view.choiceHits = [];
  if (kind === 'shrine') {
    panel(ctx, 560, 300, 300, 140, 'rgba(20,40,30,0.92)', COLORS.jade, 16);
    text(ctx, 'Rest by the incense', 710, 350, { size: 24, align: 'center', color: COLORS.jade, outline: 3 });
    text(ctx, `Heal ${run.offer.heal} HP (1)`, 710, 395, { size: 22, align: 'center' });
    view.choiceHits.push({ action: 'rest', x: 560, y: 300, w: 300, h: 140 });
  } else {
    text(ctx, kind === 'warung' ? 'Take one charm (1–3) — Mbok Sri asks nothing today' : 'Take the charm (1)', 880, 280, { size: 20, align: 'center', color: '#ffe6a8', outline: 4 });
    run.offer.charms.forEach((id, i) => {
      const x = 540 + i * 240, y = 300, hot = view.hoverChoice === i;
      panel(ctx, x, y, 220, 240, hot ? 'rgba(74,44,16,0.96)' : 'rgba(30,20,40,0.94)', COLORS.gold, 16);
      drawCharmIcon(ctx, id, x + 110, y + 62, 40);
      text(ctx, CHARMS[id].name, x + 110, y + 138, { size: 20, align: 'center', color: COLORS.gold, outline: 3 });
      wrap(ctx, CHARMS[id].text, 190, 17).forEach((ln, j) => text(ctx, ln, x + 110, y + 170 + j * 22, { size: 17, align: 'center' }));
      view.choiceHits.push({ action: 'charm', id, x, y, w: 220, h: 240 });
    });
  }
  panel(ctx, 1080, 600, 160, 50, 'rgba(40,28,20,0.9)', '#8a7350', 24);
  text(ctx, 'Leave (S)', 1160, 632, { size: 20, align: 'center' });
  view.choiceHits.push({ action: 'skip', x: 1080, y: 600, w: 160, h: 50 });
  drawTopBar(ctx, run);
}

// End of a run, either way: a table of what happened on the climb.
export function drawRunEnd(ctx, view) {
  const { run, t } = view;
  const won = run.outcome === 'won';
  drawNightSlope(ctx, t, { crater: true }); dim(ctx, 0.35);
  if (won) {
    ctx.save(); ctx.globalAlpha = 0.55; ctx.translate(330, 640); ctx.rotate(-0.25); drawEnemy(ctx, 'queen', 0, 0, 0.62, 0); ctx.restore();
    drawHero(ctx, 190, 640, 1.2, t);
  } else drawEnemy(ctx, 'queen', 250, 640, 0.9, t);
  text(ctx, won ? 'THE MIST LIFTS!' : 'SEKAR FALLS IN THE MIST', 790, 120, { size: won ? 64 : 48, align: 'center', color: won ? COLORS.gold : '#ff8a7a', outline: 10 });
  text(ctx, won ? 'The Mist Tide Queen is beaten. Mount Kabut sleeps tonight.' : 'The spirits keep the mountain. Another dawn, another deck.', 790, 162, { size: 21, align: 'center', outline: 4 });
  panel(ctx, 470, 190, 640, 266, 'rgba(20,12,30,0.92)', COLORS.gold, 16);
  const rows = [
    ['Floors climbed', `${run.position ? run.position.floor + 1 : 0} of 8`],
    ['Fights won', String(run.fights - (won ? 0 : 1))],
    ['Turns taken · cards played', `${run.turns} · ${run.cardsPlayed}`],
    ['Charms', run.charms.map((c) => CHARMS[c].name).join(', ')],
    ['HP left', `${run.hero.hp}/${run.hero.maxHp}`],
    ['Seed', String(run.seed)],
  ];
  rows.forEach(([k, v], i) => {
    const y = 232 + i * 37;
    roundRect(ctx, 490, y - 25, 600, 33, 6); ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.09)'; ctx.fill();
    text(ctx, k, 510, y, { size: 19, color: COLORS.muted });
    text(ctx, v.length > 40 ? v.slice(0, 39) + '…' : v, 1070, y, { size: 19, align: 'right' });
  });
  // the deck that made the climb, one of each card
  const kinds = [...new Set(run.deck)].slice(-7);
  text(ctx, `FINAL DECK · ${run.deck.length} cards`, 790, 482, { size: 17, align: 'center', color: COLORS.gold, outline: 3 });
  kinds.forEach((id, i) => drawCard(ctx, cardOf(id), 790 - kinds.length * 42 + i * 84, 492, 78));
  const rank = won ? (run.hero.hp > run.hero.maxHp * 0.5 ? 'GUARDIAN OF KABUT' : 'MIST WALKER') : 'LOST LANTERN';
  text(ctx, `Rank: ${rank}`, 790, 640, { size: 30, align: 'center', color: COLORS.gold, outline: 6 });
  text(ctx, 'Press Enter for a new climb', 790, 682, { size: 18, align: 'center', outline: 4 });
  view.choiceHits = [{ action: 'restart', x: 470, y: 610, w: 640, h: 90 }];
}
