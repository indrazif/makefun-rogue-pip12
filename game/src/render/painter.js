// Canvas drawing helpers: panels, outlined text, word wrap and the small icon set.
import { COLORS, FONT } from '../core/config.js';

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function panel(ctx, x, y, w, h, fill = 'rgba(27,18,38,0.86)', stroke = COLORS.gold, r = 12) {
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = stroke;
  ctx.stroke();
}

export function text(ctx, str, x, y, { size = 18, color = COLORS.paper, align = 'left', weight = 'bold', outline = 0, outlineColor = COLORS.ink, baseline = 'alphabetic' } = {}) {
  ctx.font = FONT(size, weight);
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  if (outline) {
    ctx.lineJoin = 'round';
    ctx.lineWidth = outline;
    ctx.strokeStyle = outlineColor;
    ctx.strokeText(str, x, y);
  }
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
}

export function wrap(ctx, str, maxWidth, size, weight = 'bold') {
  ctx.font = FONT(size, weight);
  const words = str.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

export function bar(ctx, x, y, w, h, frac, color, label) {
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = '#0008';
  ctx.fill();
  if (frac > 0) {
    roundRect(ctx, x, y, Math.max(h, w * Math.min(1, frac)), h, h / 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#000a';
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.stroke();
  if (label) text(ctx, label, x + w / 2, y + h / 2 + 1, { size: h - 3, align: 'center', baseline: 'middle', outline: 3 });
}

// Small vector icons used by intents, statuses, the top bar and charms.
export function icon(ctx, kind, x, y, s, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s / 20, s / 20);
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = COLORS.ink;
  ctx.fillStyle = color;
  ctx.beginPath();
  switch (kind) {
    case 'sword':
      ctx.moveTo(-2, 8); ctx.lineTo(-2, -9); ctx.lineTo(0, -12); ctx.lineTo(2, -9); ctx.lineTo(2, 8); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.rect(-7, 6, 14, 3); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.rect(-1.5, 9, 3, 4); ctx.fill(); ctx.stroke();
      break;
    case 'shield':
      ctx.moveTo(0, -10); ctx.lineTo(9, -6); ctx.quadraticCurveTo(9, 6, 0, 11); ctx.quadraticCurveTo(-9, 6, -9, -6); ctx.closePath();
      ctx.fill(); ctx.stroke();
      break;
    case 'flame':
      ctx.moveTo(0, -11); ctx.quadraticCurveTo(10, -1, 6, 7); ctx.quadraticCurveTo(0, 13, -6, 7); ctx.quadraticCurveTo(-9, 0, -2, -4); ctx.quadraticCurveTo(-1, -8, 0, -11);
      ctx.fill(); ctx.stroke();
      break;
    case 'heart':
      ctx.moveTo(0, 9); ctx.bezierCurveTo(-12, 0, -9, -10, 0, -4); ctx.bezierCurveTo(9, -10, 12, 0, 0, 9);
      ctx.fill(); ctx.stroke();
      break;
    case 'up':
      ctx.moveTo(0, -10); ctx.lineTo(9, 1); ctx.lineTo(4, 1); ctx.lineTo(4, 10); ctx.lineTo(-4, 10); ctx.lineTo(-4, 1); ctx.lineTo(-9, 1); ctx.closePath();
      ctx.fill(); ctx.stroke();
      break;
    case 'spiral':
      ctx.arc(0, 0, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.strokeStyle = COLORS.ink; ctx.arc(0, 0, 5, 0, Math.PI * 1.5); ctx.stroke();
      break;
    case 'crack':
      ctx.arc(0, 0, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-3, -9); ctx.lineTo(1, -2); ctx.lineTo(-2, 2); ctx.lineTo(3, 9); ctx.stroke();
      break;
    case 'coin':
      ctx.arc(0, 0, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.rect(-3, -3, 6, 6); ctx.stroke();
      break;
    case 'chest':
      ctx.rect(-10, -4, 20, 13); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-10, -4); ctx.quadraticCurveTo(0, -14, 10, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.rect(-2, -2, 4, 5); ctx.fillStyle = COLORS.ink; ctx.fill();
      break;
    case 'mask':
      ctx.ellipse(0, 0, 9, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.fillStyle = COLORS.ink; ctx.arc(-4, -2, 2, 0, 7); ctx.arc(4, -2, 2, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-4, 5); ctx.lineTo(4, 5); ctx.lineTo(0, 9); ctx.closePath(); ctx.fill();
      break;
    case 'bowl':
      ctx.moveTo(-10, -2); ctx.lineTo(10, -2); ctx.quadraticCurveTo(9, 9, 0, 9); ctx.quadraticCurveTo(-9, 9, -10, -2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-3, -5); ctx.quadraticCurveTo(-6, -9, -2, -12); ctx.moveTo(3, -5); ctx.quadraticCurveTo(0, -9, 4, -12); ctx.stroke();
      break;
    case 'crown':
      ctx.moveTo(-10, 7); ctx.lineTo(-10, -6); ctx.lineTo(-5, 0); ctx.lineTo(0, -9); ctx.lineTo(5, 0); ctx.lineTo(10, -6); ctx.lineTo(10, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
      break;
    default:
      ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

export const STATUS_LOOK = {
  burn: { icon: 'flame', color: COLORS.ember, name: 'Bara' },
  weak: { icon: 'spiral', color: '#9aa7b8', name: 'Dazed' },
  vuln: { icon: 'crack', color: '#ff9db0', name: 'Cracked' },
  str: { icon: 'up', color: COLORS.gold, name: 'Might' },
};

export function statusRow(ctx, fighter, x, y) {
  let cx = x;
  for (const key of ['burn', 'vuln', 'weak', 'str']) {
    const n = fighter.status[key];
    if (!n) continue;
    const look = STATUS_LOOK[key];
    icon(ctx, look.icon, cx + 10, y, 20, look.color);
    text(ctx, String(n), cx + 22, y + 9, { size: 15, outline: 3 });
    cx += 40;
  }
}
