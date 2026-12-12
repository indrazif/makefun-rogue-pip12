// Card faces: cost gem, name banner, painted emblem, rules text and type ribbon.
import { COLORS } from '../core/config.js';
import { roundRect, text, wrap } from './painter.js';

const FRAME = { attack: COLORS.attack, skill: COLORS.skill, power: COLORS.power };

function emblem(ctx, art, w, h) {
  // drawn in a box centred on (0,0) of size w x h
  ctx.lineWidth = 3; ctx.strokeStyle = COLORS.ink; ctx.lineJoin = 'round';
  const fillPath = (c) => { ctx.fillStyle = c; ctx.fill(); ctx.stroke(); };
  ctx.beginPath();
  switch (art) {
    case 'kris': case 'wavy':
      ctx.moveTo(-5, 26);
      for (let i = 1; i <= 7; i++) ctx.quadraticCurveTo(i % 2 ? (art === 'wavy' ? 14 : 8) : (art === 'wavy' ? -14 : -8), 26 - i * 8 + 4, 0, 26 - i * 8);
      ctx.lineTo(5, 26); ctx.closePath(); fillPath('#e6edf3');
      ctx.beginPath(); ctx.rect(-14, 26, 28, 7); fillPath(COLORS.gold);
      if (art === 'wavy') { ctx.beginPath(); ctx.arc(-26, -10, 5, 0, 7); ctx.arc(26, 4, 5, 0, 7); fillPath('#bfe8ff'); }
      break;
    case 'shield':
      ctx.moveTo(0, -30); ctx.lineTo(28, -18); ctx.quadraticCurveTo(26, 18, 0, 32); ctx.quadraticCurveTo(-26, 18, -28, -18); ctx.closePath(); fillPath('#c8862f');
      ctx.fillStyle = '#5a2c10'; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if ((i + j) % 2 === 0) { ctx.beginPath(); ctx.arc(i * 8, j * 9, 2.5, 0, 7); ctx.fill(); }
      break;
    case 'fan':
      ctx.moveTo(0, 26); ctx.arc(0, 26, 46, -Math.PI * 0.85, -Math.PI * 0.15); ctx.closePath(); fillPath(COLORS.ember);
      for (let i = 0; i < 6; i++) { const a = -Math.PI * 0.85 + i * Math.PI * 0.14; ctx.beginPath(); ctx.moveTo(0, 26); ctx.lineTo(Math.cos(a) * 46, 26 + Math.sin(a) * 46); ctx.stroke(); }
      break;
    case 'chili':
      ctx.moveTo(-26, -14); ctx.quadraticCurveTo(10, -24, 28, 22); ctx.quadraticCurveTo(0, 6, -22, -4); ctx.closePath(); fillPath('#e0252b');
      ctx.beginPath(); ctx.moveTo(-26, -14); ctx.lineTo(-34, -24); ctx.lineWidth = 5; ctx.strokeStyle = '#2d8a3e'; ctx.stroke();
      break;
    case 'scarf':
      ctx.moveTo(-36, -10); ctx.bezierCurveTo(-10, -40, 10, 20, 36, -12); ctx.lineTo(36, 4); ctx.bezierCurveTo(10, 36, -10, -24, -36, 6); ctx.closePath(); fillPath('#e05a9a');
      break;
    case 'gong':
      ctx.arc(0, 2, 26, 0, 7); fillPath(COLORS.gold); ctx.beginPath(); ctx.arc(0, 2, 9, 0, 7); fillPath('#b07b16');
      ctx.beginPath(); ctx.moveTo(-34, -30); ctx.lineTo(34, -30); ctx.stroke();
      break;
    case 'jamu':
      ctx.moveTo(-16, -22); ctx.lineTo(16, -22); ctx.lineTo(12, 26); ctx.lineTo(-12, 26); ctx.closePath(); fillPath('#f2a516');
      ctx.beginPath(); ctx.ellipse(22, -6, 8, 14, 0.4, 0, 7); fillPath('#e2c25a');
      break;
    case 'mask':
      ctx.ellipse(0, 0, 28, 32, 0, 0, 7); fillPath('#e8b02a');
      ctx.beginPath(); ctx.ellipse(-10, -6, 6, 5, 0, 0, 7); ctx.ellipse(10, -6, 6, 5, 0, 0, 7); fillPath('#fff');
      ctx.beginPath(); ctx.moveTo(-14, 14); ctx.lineTo(14, 14); ctx.lineTo(0, 22); ctx.closePath(); fillPath(COLORS.blood);
      break;
    case 'puppet':
      ctx.moveTo(0, -30); ctx.lineTo(12, -16); ctx.lineTo(8, 28); ctx.lineTo(-8, 28); ctx.lineTo(-12, -16); ctx.closePath(); fillPath('#3a2a1a');
      ctx.beginPath(); ctx.moveTo(-12, -6); ctx.lineTo(-30, 10); ctx.moveTo(12, -6); ctx.lineTo(30, 6); ctx.stroke();
      break;
    case 'flame': case 'fire':
      ctx.moveTo(0, -32); ctx.quadraticCurveTo(30, -2, 18, 22); ctx.quadraticCurveTo(0, 36, -18, 22); ctx.quadraticCurveTo(-28, 0, -6, -12); ctx.closePath(); fillPath(COLORS.ember);
      ctx.beginPath(); ctx.moveTo(0, -6); ctx.quadraticCurveTo(14, 8, 6, 20); ctx.quadraticCurveTo(-8, 22, -8, 10); ctx.closePath(); fillPath(COLORS.gold);
      if (art === 'fire') { ctx.beginPath(); ctx.moveTo(-34, 28); ctx.lineTo(-24, 6); ctx.lineTo(-18, 28); fillPath('#2d6b3a'); }
      break;
    case 'bull':
      ctx.ellipse(0, 6, 22, 20, 0, 0, 7); fillPath('#5a3a22');
      ctx.beginPath(); ctx.moveTo(-20, -6); ctx.quadraticCurveTo(-40, -14, -34, -32); ctx.quadraticCurveTo(-26, -16, -14, -14); ctx.closePath(); fillPath('#eee3c8');
      ctx.beginPath(); ctx.moveTo(20, -6); ctx.quadraticCurveTo(40, -14, 34, -32); ctx.quadraticCurveTo(26, -16, 14, -14); ctx.closePath(); fillPath('#eee3c8');
      break;
    case 'umbrella':
      ctx.moveTo(-36, 0); ctx.quadraticCurveTo(0, -46, 36, 0); ctx.closePath(); fillPath('#f2c230');
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 30); ctx.stroke();
      break;
    case 'coffee':
      ctx.rect(-18, -10, 32, 32); fillPath('#f4ede0'); ctx.beginPath(); ctx.ellipse(-2, -10, 16, 5, 0, 0, 7); fillPath('#3b2414');
      ctx.beginPath(); ctx.arc(18, 6, 8, -1.4, 1.4); ctx.stroke();
      break;
    case 'kick':
      ctx.moveTo(-30, 20); ctx.lineTo(10, -10); ctx.lineTo(30, -4); ctx.lineTo(28, 6); ctx.lineTo(8, 4); ctx.lineTo(-22, 28); ctx.closePath(); fillPath('#c98b5a');
      ctx.beginPath(); ctx.arc(30, -20, 6, 0, 7); fillPath(COLORS.gold);
      break;
    case 'naga':
      ctx.moveTo(-36, 24); ctx.bezierCurveTo(-30, -20, 0, 30, 10, -10); ctx.lineTo(32, -26); ctx.lineTo(26, -6); ctx.bezierCurveTo(10, 30, -20, -6, -26, 28); ctx.closePath(); fillPath('#2fa86a');
      ctx.beginPath(); ctx.moveTo(32, -26); ctx.lineTo(40, -14); ctx.lineTo(28, -12); fillPath(COLORS.ember);
      break;
    case 'deer':
      ctx.ellipse(0, 8, 14, 18, 0, 0, 7); fillPath('#b07a44');
      ctx.beginPath(); ctx.moveTo(-6, -8); ctx.lineTo(-22, -32); ctx.moveTo(-16, -22); ctx.lineTo(-28, -20); ctx.moveTo(6, -8); ctx.lineTo(22, -32); ctx.moveTo(16, -22); ctx.lineTo(28, -20); ctx.stroke();
      break;
    default:
      ctx.arc(0, 0, 20, 0, 7); fillPath(COLORS.muted);
  }
}

// Draw one card. (x, y) is the top-left corner; w is the width (height = 1.4 w).
export function drawCard(ctx, card, x, y, w, { playable = true, lifted = false, angle = 0, glow = false } = {}) {
  const h = w * 1.4, k = w / 150;
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(angle);
  ctx.translate(-w / 2, -h / 2);
  if (glow || lifted) { ctx.shadowColor = playable ? COLORS.gold : '#000'; ctx.shadowBlur = 22 * k; }
  roundRect(ctx, 0, 0, w, h, 12 * k);
  ctx.fillStyle = FRAME[card.type]; ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 3 * k; ctx.strokeStyle = playable ? '#2a1a10' : '#000'; ctx.stroke();
  // paper body
  roundRect(ctx, 7 * k, 34 * k, w - 14 * k, h - 41 * k, 8 * k);
  ctx.fillStyle = COLORS.paper; ctx.fill();
  // name banner
  text(ctx, card.name, w / 2 + 8 * k, 24 * k, { size: Math.round(16 * k), align: 'center', outline: 3 * k, color: '#fff7e0' });
  // art window
  roundRect(ctx, 14 * k, 40 * k, w - 28 * k, 82 * k, 6 * k);
  const g = ctx.createLinearGradient(0, 40 * k, 0, 122 * k);
  g.addColorStop(0, card.type === 'attack' ? '#f6c6a8' : card.type === 'skill' ? '#bfe0f6' : '#dcc8f6'); g.addColorStop(1, COLORS.paperDark);
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 2 * k; ctx.strokeStyle = '#6b5236'; ctx.stroke();
  ctx.save(); ctx.translate(w / 2, 81 * k); ctx.scale(k * 1.05, k * 1.05); emblem(ctx, card.art); ctx.restore();
  // type ribbon
  text(ctx, card.type.toUpperCase(), w / 2, 136 * k, { size: Math.round(11 * k), align: 'center', color: FRAME[card.type] });
  // rules text
  const lines = wrap(ctx, card.text, w - 26 * k, Math.round(14 * k));
  lines.forEach((ln, i) => text(ctx, ln, w / 2, (158 + i * 17) * k, { size: Math.round(14 * k), align: 'center', color: '#2a1a10' }));
  // cost gem
  ctx.beginPath(); ctx.arc(16 * k, 16 * k, 17 * k, 0, Math.PI * 2);
  ctx.fillStyle = playable ? '#3fd0ff' : '#6b7280'; ctx.fill(); ctx.lineWidth = 3 * k; ctx.strokeStyle = COLORS.ink; ctx.stroke();
  text(ctx, String(card.cost), 16 * k, 23 * k, { size: Math.round(22 * k), align: 'center', outline: 4 * k });
  if (!playable) { roundRect(ctx, 0, 0, w, h, 12 * k); ctx.fillStyle = 'rgba(10,6,16,0.35)'; ctx.fill(); }
  ctx.restore();
}
