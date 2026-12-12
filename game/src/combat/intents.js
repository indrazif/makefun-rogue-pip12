// Enemy intents: what each spirit will do next, shown above its head before it acts.
import { attackDamage, takeHit, addStatus } from './effects.js';

export function currentIntent(enemy) {
  return enemy.script[enemy.step % enemy.script.length];
}

export function advanceIntent(enemy) {
  enemy.step += 1;
}

// What the intent badge says: the real damage after Might, Dazed and Sekar's Cracked.
export function describeIntent(enemy, hero) {
  const it = currentIntent(enemy);
  const parts = [];
  let kind = 'buff';
  if (it.dmg) {
    kind = 'attack';
    const each = attackDamage(it.dmg, enemy, hero);
    parts.push(it.hits ? `${each}×${it.hits}` : `${each}`);
  }
  if (it.block) { parts.push(`+${it.block}`); if (kind === 'buff') kind = 'block'; }
  if (it.weak || it.vuln || it.burn) { if (kind === 'buff') kind = 'debuff'; }
  if (!parts.length && it.str) parts.push(`+${it.str} Might`);
  if (!parts.length && it.weak) parts.push(`Dazed ${it.weak}`);
  return { kind, label: it.label, text: parts.join(' '), raw: it };
}

// Carry out the intent; returns events for the view (hits, blocks, statuses).
export function actIntent(enemy, hero) {
  const it = currentIntent(enemy);
  const events = [];
  if (it.block) { enemy.block += it.block; events.push({ who: enemy, kind: 'block', amount: it.block }); }
  if (it.str) { addStatus(enemy, 'str', it.str); events.push({ who: enemy, kind: 'status', key: 'str', amount: it.str }); }
  if (it.dmg) {
    for (let h = 0; h < (it.hits || 1); h++) {
      const res = takeHit(hero, attackDamage(it.dmg, enemy, hero));
      events.push({ who: hero, kind: 'hit', ...res });
      if (hero.hp <= 0) break;
    }
  }
  if (it.weak) { addStatus(hero, 'weak', it.weak); events.push({ who: hero, kind: 'status', key: 'weak', amount: it.weak }); }
  if (it.vuln) { addStatus(hero, 'vuln', it.vuln); events.push({ who: hero, kind: 'status', key: 'vuln', amount: it.vuln }); }
  if (it.burn) { addStatus(hero, 'burn', it.burn); events.push({ who: hero, kind: 'status', key: 'burn', amount: it.burn }); }
  advanceIntent(enemy);
  return events;
}
