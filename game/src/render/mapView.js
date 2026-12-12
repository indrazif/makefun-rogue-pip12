// The climb map: lantern rooms on branching trails, the road walked so far and the crater boss on top.
import { VIEW, COLORS } from '../core/config.js';
import { panel, text, icon, roundRect } from './painter.js';
import { drawTopBar } from './topBar.js';
import { ROOM, nextChoices } from '../map/generate.js';
import { drawHero } from './sprites.js';
import { CARDS } from '../data/cards.js';

const ROOM_LOOK = {
  fight: ['sword', '#e8e2d4'], hard: ['sword', COLORS.blood], elite: ['mask', '#d8343f'],
  warung: ['bowl', COLORS.gold], shrine: ['flame', COLORS.jade], chest: ['chest', '#c49a3a'], boss: ['crown', '#ff7f6e'],
};

export function nodePos(map, n) {
  if (n.type === 'boss') return { x: 470, y: 112 };
  return { x: 215 + n.lane * 170, y: 668 - n.floor * 76 };
}

function lantern(ctx, n, p, { lit, visited, hover }) {
  const look = ROOM_LOOK[n.type];
  const r = n.type === 'boss' ? 44 : 24;
  if (lit) { ctx.fillStyle = 'rgba(255,190,90,0.25)'; ctx.beginPath(); ctx.arc(p.x, p.y, r + 16 + (hover ? 6 : 0), 0, Math.PI * 2); ctx.fill(); }
  ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
  ctx.fillStyle = visited ? '#5a4326' : n.type === 'boss' ? '#5a1a2a' : '#2a2140'; ctx.fill();
  ctx.lineWidth = lit ? 4 : 2; ctx.strokeStyle = lit ? COLORS.gold : visited ? COLORS.gold : '#7d6f99'; ctx.stroke();
  icon(ctx, look[0], p.x, p.y, n.type === 'boss' ? 46 : 26, look[1]);
}

export function drawMap(ctx, view) {
  const { run, t } = view;
  const map = run.map;
  const g = ctx.createLinearGradient(0, 0, 0, VIEW.h);
  g.addColorStop(0, '#3a1a2e'); g.addColorStop(1, '#14101e');
  ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  // parchment slope
  ctx.fillStyle = '#2b2140';
  ctx.beginPath(); ctx.moveTo(90, 720); ctx.lineTo(400, 60); ctx.lineTo(540, 60); ctx.lineTo(850, 720); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,106,43,0.35)'; ctx.beginPath(); ctx.ellipse(470, 72, 80, 14, 0, 0, Math.PI * 2); ctx.fill();
  const choices = nextChoices(map, run.position);
  const visited = new Set(run.path);
  // trails
  for (const n of map.nodes.values()) {
    const a = nodePos(map, n);
    for (const k of n.next) {
      const m = map.nodes.get(k), b = nodePos(map, m);
      const walked = visited.has(map.key(n.floor, n.lane)) && visited.has(k);
      ctx.save(); ctx.strokeStyle = walked ? COLORS.gold : 'rgba(200,190,230,0.45)'; ctx.lineWidth = walked ? 6 : 3; ctx.setLineDash(walked ? [] : [6, 9]);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.restore();
    }
  }
  view.mapHits = [];
  for (const n of map.nodes.values()) {
    const p = nodePos(map, n);
    const lit = choices.includes(n);
    lantern(ctx, n, p, { lit, visited: visited.has(map.key(n.floor, n.lane)), hover: view.hoverNode === n });
    if (lit) {
      const idx = choices.indexOf(n) + 1;
      text(ctx, String(idx), p.x + 26, p.y - 18, { size: 18, color: COLORS.gold, outline: 4 });
      view.mapHits.push({ node: n, x: p.x - 30, y: p.y - 30, w: 60, h: 60 });
    }
  }
  text(ctx, 'Mist Tide Queen', 470, 180, { size: 18, align: 'center', color: '#ff9a8a', outline: 4 });
  // Sekar's token on the current room
  const here = run.position ? nodePos(map, map.nodes.get(map.key(run.position.floor, run.position.lane))) : { x: 470, y: 712 };
  drawHero(ctx, here.x, here.y + 10 + Math.sin(t * 3) * 2, 0.26, t);
  // side panel: legend, route note and the deck
  panel(ctx, 880, 64, 380, 640, 'rgba(20,12,30,0.9)', COLORS.gold, 16);
  text(ctx, 'THE ROAD AHEAD', 1070, 102, { size: 24, align: 'center', color: COLORS.gold, outline: 4 });
  const legend = ['fight', 'hard', 'elite', 'warung', 'shrine', 'chest', 'boss'];
  legend.forEach((k, i) => {
    const y = 140 + i * 34;
    icon(ctx, ROOM_LOOK[k][0], 912, y, 22, ROOM_LOOK[k][1]);
    text(ctx, ROOM[k].label, 934, y + 6, { size: 16, color: COLORS.paper });
  });
  const counts = {};
  for (const id of run.deck) counts[id] = (counts[id] || 0) + 1;
  text(ctx, `YOUR DECK · ${run.deck.length} cards`, 1070, 408, { size: 18, align: 'center', color: COLORS.gold, outline: 3 });
  Object.entries(counts).forEach(([id, c], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 900 + col * 182, y = 424 + row * 30;
    roundRect(ctx, x, y, 172, 24, 6);
    ctx.fillStyle = { attack: COLORS.attack, skill: COLORS.skill, power: COLORS.power }[CARDS[id].type]; ctx.fill();
    text(ctx, `${CARDS[id].cost}  ${CARDS[id].name}${c > 1 ? ' ×' + c : ''}`, x + 8, y + 17, { size: 14, outline: 3 });
  });
  text(ctx, choices.length ? `Pick a lit lantern (1–${choices.length})` : '', 1070, 686, { size: 16, align: 'center', color: '#ffe6a8' });
  drawTopBar(ctx, run);
}
