// Hand-drawn (vector) figures: Sekar the kris dancer and the spirits of Mount Kabut.
import { COLORS } from '../core/config.js';

function ellipse(ctx, x, y, rx, ry, fill, stroke = COLORS.ink, lw = 3) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); }
}

function poly(ctx, pts, fill, stroke = COLORS.ink, lw = 3) {
  ctx.beginPath();
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
  ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); }
}

function shadow(ctx, w) {
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 0, w, w * 0.18, 0, 0, Math.PI * 2); ctx.fill();
}

// Sekar: batik sarong, red sash, gold crown, kris raised. (x, y) is her feet.
export function drawHero(ctx, x, y, scale = 1, t = 0, lunge = 0) {
  ctx.save();
  ctx.translate(x + lunge * 40, y);
  shadow(ctx, 70 * scale);
  ctx.scale(scale, scale);
  const bob = Math.sin(t * 2.2) * 3;
  ctx.translate(0, bob);
  // sarong with batik dots
  poly(ctx, [-34, 0, 34, 0, 24, -110, -24, -110], '#7a3b1d');
  ctx.fillStyle = COLORS.gold;
  for (let r = 0; r < 4; r++) for (let c = -2; c <= 2; c++) { ctx.beginPath(); ctx.arc(c * 11 + (r % 2) * 5, -16 - r * 24, 3, 0, Math.PI * 2); ctx.fill(); }
  // torso and sash
  poly(ctx, [-24, -110, 24, -110, 20, -170, -20, -170], '#1f6f5c');
  poly(ctx, [-26, -118, 26, -126, 26, -112, -26, -104], COLORS.blood);
  poly(ctx, [18, -118, 46, -70, 36, -66, 12, -112], COLORS.blood);
  // arms: left on hip, right raising the kris
  poly(ctx, [-20, -165, -44, -128, -34, -120, -14, -150], '#c98b5a');
  poly(ctx, [18, -165, 56, -196, 62, -186, 22, -150], '#c98b5a');
  // kris: wavy blade
  ctx.save();
  ctx.translate(60, -192); ctx.rotate(-0.5);
  ctx.beginPath(); ctx.moveTo(-4, 0);
  for (let i = 1; i <= 6; i++) ctx.quadraticCurveTo((i % 2 ? 9 : -9), -i * 12 + 6, 0, -i * 12);
  ctx.lineTo(4, 0); ctx.closePath();
  ctx.fillStyle = '#dfe7ef'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = COLORS.ink; ctx.stroke();
  poly(ctx, [-9, 2, 9, 2, 6, 14, -6, 14], COLORS.gold, COLORS.ink, 2.5);
  ctx.restore();
  // head, hair bun, gold crown
  ellipse(ctx, 0, -190, 20, 23, '#c98b5a');
  ellipse(ctx, -14, -200, 14, 12, '#1a1010');
  poly(ctx, [-20, -206, -12, -232, -4, -212, 0, -240, 4, -212, 12, -232, 20, -206], COLORS.gold);
  ellipse(ctx, 0, -228, 4, 4, COLORS.blood, COLORS.ink, 2);
  // face
  ctx.fillStyle = COLORS.ink;
  ctx.beginPath(); ctx.arc(6, -192, 2.6, 0, Math.PI * 2); ctx.arc(-6, -192, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, -183, 6, 0.2, Math.PI - 0.2); ctx.stroke();
  ctx.restore();
}

const LOOKS = {
  tuyul(ctx, t) {
    ellipse(ctx, 0, -40, 30, 36, '#8fa39a');
    ellipse(ctx, -34, -70, 14, 20, '#8fa39a'); ellipse(ctx, 34, -70, 14, 20, '#8fa39a');
    ellipse(ctx, 0, -86, 30, 28, '#9fb4aa');
    ellipse(ctx, -11, -90, 7, 9, '#fff'); ellipse(ctx, 11, -90, 7, 9, '#fff');
    ellipse(ctx, -10, -89, 3, 4, COLORS.ink, null); ellipse(ctx, 12, -89, 3, 4, COLORS.ink, null);
    poly(ctx, [-10, -72, 10, -72, 0, -64], '#fff', COLORS.ink, 2);
    // the stolen coin pouch
    ellipse(ctx, 34, -26 + Math.sin(t * 4) * 3, 14, 12, '#c49a3a');
  },
  wailer(ctx, t) {
    const sway = Math.sin(t * 1.6) * 6;
    poly(ctx, [-36, 0, 36, 0, 22 + sway, -150, -22 + sway, -150], '#e9e4dc');
    poly(ctx, [-30 + sway, -150, 30 + sway, -150, 46 + sway, -40, -46 + sway, -40], '#1a1018');
    ellipse(ctx, sway, -160, 22, 26, '#d8d2c8');
    poly(ctx, [-24 + sway, -170, 24 + sway, -170, 30 + sway, -100, -30 + sway, -100], '#120c12', null);
    ellipse(ctx, sway - 4, -150, 4, 6, COLORS.blood, null);
  },
  genderuwo(ctx, t) {
    poly(ctx, [-60, 0, 60, 0, 56, -150, -56, -150], '#5a3a22');
    for (let i = 0; i < 9; i++) poly(ctx, [-56 + i * 14, -150, -48 + i * 14, -170, -40 + i * 14, -150], '#4a2e1a', COLORS.ink, 2);
    ellipse(ctx, 0, -176, 40, 34, '#6b4429');
    ellipse(ctx, -14, -182, 8, 6, COLORS.ember, null); ellipse(ctx, 14, -182, 8, 6, COLORS.ember, null);
    poly(ctx, [-18, -160, 18, -160, 12, -150, -12, -150], '#fff', COLORS.ink, 2);
    // the log club
    ctx.save(); ctx.translate(66, -100); ctx.rotate(-0.4 + Math.sin(t * 2) * 0.08);
    poly(ctx, [-12, 60, 12, 60, 20, -70, -20, -70], '#8a5a2e'); ctx.restore();
  },
  skull(ctx, t) {
    for (let i = 0; i < 5; i++) {
      const a = t * 6 + i;
      poly(ctx, [-26 + i * 13, -60, -18 + i * 13, -110 - Math.sin(a) * 14, -10 + i * 13, -60], i % 2 ? COLORS.ember : COLORS.gold, null);
    }
    ellipse(ctx, 0, -62, 30, 28, '#efe4cf');
    ellipse(ctx, -11, -66, 8, 9, COLORS.ink, null); ellipse(ctx, 11, -66, 8, 9, COLORS.ink, null);
    ellipse(ctx, -11, -66, 3, 3, COLORS.ember, null); ellipse(ctx, 11, -66, 3, 3, COLORS.ember, null);
    poly(ctx, [-12, -44, 12, -44, 8, -36, -8, -36], '#efe4cf', COLORS.ink, 2);
  },
  shroud(ctx, t) {
    const hop = Math.abs(Math.sin(t * 3)) * 14;
    ctx.translate(0, -hop);
    poly(ctx, [-26, 0, 26, 0, 30, -120, 0, -150, -30, -120], '#efeae0');
    ctx.lineWidth = 3; ctx.strokeStyle = '#9b8f78';
    for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-28, -i * 26); ctx.lineTo(28, -i * 26 - 6); ctx.stroke(); }
    poly(ctx, [-6, -150, 6, -150, 12, -168, -12, -168], '#efeae0');
    ellipse(ctx, 0, -112, 16, 14, '#5d5048', null);
    ellipse(ctx, -6, -114, 3, 3, '#fff', null); ellipse(ctx, 6, -114, 3, 3, '#fff', null);
  },
  leyak(ctx, t) {
    poly(ctx, [-40, 0, 40, 0, 50, -120, -50, -120], '#3d1830');
    ellipse(ctx, 0, -166, 56, 54, '#d8343f');
    for (let i = 0; i < 10; i++) { const a = Math.PI + (i / 9) * Math.PI; poly(ctx, [Math.cos(a) * 50, -166 + Math.sin(a) * 50, Math.cos(a) * 80, -166 + Math.sin(a) * 82, Math.cos(a + 0.18) * 52, -166 + Math.sin(a + 0.18) * 52], '#f2f0e6', COLORS.ink, 2); }
    ellipse(ctx, -20, -178, 15, 13, '#fff'); ellipse(ctx, 20, -178, 15, 13, '#fff');
    ellipse(ctx, -20, -176, 6, 7, COLORS.ink, null); ellipse(ctx, 20, -176, 6, 7, COLORS.ink, null);
    poly(ctx, [-28, -142, 28, -142, 20, -126, -20, -126], '#2a0b12');
    poly(ctx, [-20, -142, -14, -126, -8, -142], '#fff', COLORS.ink, 1.5); poly(ctx, [8, -142, 14, -126, 20, -142], '#fff', COLORS.ink, 1.5);
    poly(ctx, [-8, -128, 8, -128, 4 + Math.sin(t * 5) * 4, -60, -4, -60], COLORS.blood);
  },
  queen(ctx, t) {
    const sway = Math.sin(t * 1.2) * 5;
    poly(ctx, [-90, 0, 90, 0, 40, -190, -40, -190], '#1c8a7a');
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.strokeStyle = '#bff3ea'; ctx.lineWidth = 3; ctx.arc(-70 + i * 28, -18 - (i % 2) * 8, 16, Math.PI, 0); ctx.stroke(); }
    poly(ctx, [-40, -190, 40, -190, 30, -250, -30, -250], '#14695e');
    poly(ctx, [-30, -246, -64, -206 + sway, -52, -200, -24, -236], '#d6b07a');
    poly(ctx, [30, -246, 70, -280 + sway, 76, -270, 26, -232], '#d6b07a');
    // trident of coral
    ctx.lineWidth = 6; ctx.strokeStyle = '#ff7f6e'; ctx.beginPath(); ctx.moveTo(74, -276 + sway); ctx.lineTo(96, -360); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(84, -340); ctx.lineTo(80, -372); ctx.moveTo(108, -344); ctx.lineTo(114, -374); ctx.stroke();
    ellipse(ctx, 0, -278, 28, 32, '#d6b07a');
    poly(ctx, [-32, -290, -28, -330, -14, -306, 0, -344, 14, -306, 28, -330, 32, -290], '#ff7f6e');
    ctx.fillStyle = '#0d3d38'; ctx.beginPath(); ctx.moveTo(-28, -284); ctx.quadraticCurveTo(-60, -200, -44, -140); ctx.lineTo(-30, -150); ctx.quadraticCurveTo(-36, -230, -20, -284); ctx.fill();
    ellipse(ctx, -9, -282, 4, 3, COLORS.ink, null); ellipse(ctx, 9, -282, 4, 3, COLORS.ink, null);
    ctx.lineWidth = 2; ctx.strokeStyle = COLORS.ink; ctx.beginPath(); ctx.moveTo(-6, -264); ctx.lineTo(6, -264); ctx.stroke();
  },
};

export const LOOK_HEIGHT = { tuyul: 120, wailer: 190, genderuwo: 210, skull: 130, shroud: 175, leyak: 230, queen: 380 };

export function drawEnemy(ctx, look, x, y, scale = 1, t = 0, flash = 0) {
  ctx.save();
  ctx.translate(x, y);
  shadow(ctx, (look === 'queen' ? 110 : 55) * scale);
  ctx.scale(scale, scale);
  LOOKS[look](ctx, t);
  ctx.restore();
  if (flash > 0) {
    ctx.save(); ctx.globalAlpha = flash * 0.28; ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.ellipse(x, y - LOOK_HEIGHT[look] * scale / 2, 70 * scale, LOOK_HEIGHT[look] * scale / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
}
