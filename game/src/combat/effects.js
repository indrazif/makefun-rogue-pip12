// Damage, block and status math shared by Sekar and the spirits.
// statuses: burn (Bara), weak (Dazed), vuln (Cracked), str (Might)
export function makeFighter(name, hp, extra = {}) {
  return { name, hp, maxHp: hp, block: 0, status: { burn: 0, weak: 0, vuln: 0, str: 0 }, ...extra };
}

export function attackDamage(base, attacker, defender) {
  let dmg = base + (attacker.status.str || 0);
  if (attacker.status.weak > 0) dmg = Math.floor(dmg * 0.75);
  if (defender.status.vuln > 0) dmg = Math.floor(dmg * 1.5);
  return Math.max(0, dmg);
}

// Block soaks first; returns what actually reached HP so the view can pop the right number.
export function takeHit(target, amount) {
  const soaked = Math.min(target.block, amount);
  target.block -= soaked;
  const hpLoss = Math.min(target.hp, amount - soaked);
  target.hp -= hpLoss;
  return { soaked, hpLoss };
}

export function addStatus(target, key, amount) {
  target.status[key] = (target.status[key] || 0) + amount;
}

// Bara burns at the start of its owner's turn, ignoring block, then cools by one.
export function tickBurn(target) {
  const burn = target.status.burn;
  if (burn <= 0) return 0;
  const loss = Math.min(target.hp, burn);
  target.hp -= loss;
  target.status.burn = burn - 1;
  return loss;
}

// Dazed and Cracked count down at the end of the owner's turn.
export function coolDown(target) {
  if (target.status.weak > 0) target.status.weak -= 1;
  if (target.status.vuln > 0) target.status.vuln -= 1;
}

export const isDead = (f) => f.hp <= 0;
