// Backdrops: the night slope of Mount Kabut with mist, a split temple gate and lantern strings.
import { VIEW, COLORS } from '../core/config.js';

export function drawNightSlope(ctx, t, { crater = false } = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW.h);
  g.addColorStop(0, crater ? '#3a1630' : '#1d1638');
  g.addColorStop(0.55, crater ? '#6b2a3a' : '#3b2e5e');
  g.addColorStop(1, '#16101f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  // moon
  ctx.fillStyle = '#fbe9b8';
  ctx.beginPath(); ctx.arc(1080, 120, 46, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = crater ? '#3a1630' : '#1d1638';
  ctx.beginPath(); ctx.arc(1098, 108, 40, 0, Math.PI * 2); ctx.fill();
  // far volcano with a glowing crater
  ctx.fillStyle = '#2a2147';
  ctx.beginPath(); ctx.moveTo(380, 420); ctx.lineTo(660, 150); ctx.lineTo(740, 150); ctx.lineTo(1040, 420); ctx.closePath(); ctx.fill();
  ctx.fillStyle = crater ? '#ff6a2b' : '#c4542e';
  ctx.beginPath(); ctx.ellipse(700, 152, 42, 8, 0, 0, Math.PI * 2); ctx.fill();
  // split temple gate silhouette
  ctx.fillStyle = '#140e22';
  for (const side of [-1, 1]) {
    const cx = 640 + side * 120;
    ctx.beginPath();
    ctx.moveTo(cx - 50 * side, 430); ctx.lineTo(cx - 50 * side, 250);
    for (let i = 0; i < 5; i++) { ctx.lineTo(cx - (50 - i * 8) * side, 250 - i * 26); ctx.lineTo(cx - (42 - i * 8) * side, 250 - i * 26); }
    ctx.lineTo(cx + 6 * side, 120); ctx.lineTo(cx + 6 * side, 430); ctx.closePath(); ctx.fill();
  }
  // lantern string
  ctx.strokeStyle = '#0008'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 70); ctx.quadraticCurveTo(320, 140, 640, 80); ctx.quadraticCurveTo(960, 140, 1280, 70); ctx.stroke();
  for (let i = 1; i < 12; i++) {
    const x = i * 107, y = 70 + Math.sin((i / 12) * Math.PI * 2) * 0 + (i % 6 === 0 ? 10 : 50 - Math.abs(Math.sin((i * Math.PI) / 6)) * 4);
    const glow = 0.7 + Math.sin(t * 2 + i) * 0.15;
    ctx.fillStyle = `rgba(255,120,60,${0.18 * glow})`; ctx.beginPath(); ctx.arc(x, y + 14, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = i % 2 ? COLORS.blood : COLORS.gold; ctx.beginPath(); ctx.ellipse(x, y + 14, 9, 13, 0, 0, Math.PI * 2); ctx.fill();
  }
  // ground and drifting mist
  ctx.fillStyle = '#231a33'; ctx.fillRect(0, 430, VIEW.w, VIEW.h - 430);
  ctx.fillStyle = '#2d2242'; ctx.beginPath(); ctx.ellipse(640, 440, 760, 40, 0, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 6; i++) {
    const x = ((t * 18 + i * 260) % 1600) - 160;
    ctx.fillStyle = 'rgba(220,210,255,0.06)';
    ctx.beginPath(); ctx.ellipse(x, 400 + (i % 3) * 30, 220, 26, 0, 0, Math.PI * 2); ctx.fill();
  }
}
