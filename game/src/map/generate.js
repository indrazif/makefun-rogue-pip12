// The mountain map: lanterns on branching paths from the foot of Mount Kabut to the crater shrine.
import { RULES } from '../core/config.js';

export const ROOM = {
  fight:  { label: 'Spirit Fight', short: 'Fight' },
  hard:   { label: 'Fierce Spirits', short: 'Fierce' },
  elite:  { label: 'Masked Elite', short: 'Elite' },
  warung: { label: "Mbok Sri's Warung", short: 'Warung' },
  shrine: { label: 'Incense Shrine', short: 'Rest' },
  chest:  { label: "Kancil's Chest", short: 'Chest' },
  boss:   { label: 'Crater: Mist Tide Queen', short: 'BOSS' },
};

export function generateMap(rng) {
  const floors = RULES.mapFloors, lanes = RULES.lanesPerFloor;
  const nodes = new Map();
  const key = (f, l) => `${f}:${l}`;
  const touch = (f, l) => {
    if (!nodes.has(key(f, l))) nodes.set(key(f, l), { floor: f, lane: l, next: new Set(), type: null });
    return nodes.get(key(f, l));
  };
  // three wandering trails, so routes cross and split
  const starts = rng.shuffle([0, 1, 2, 3]).slice(0, 3);
  for (const start of starts) {
    let lane = start;
    for (let f = 0; f < floors - 1; f++) {
      const here = touch(f, lane);
      let nextLane = Math.max(0, Math.min(lanes - 1, lane + rng.int(-1, 1)));
      if (f === floors - 2) nextLane = -1;
      if (nextLane === -1) { here.next.add(key(floors - 1, 0)); continue; }
      here.next.add(key(f + 1, nextLane));
      lane = nextLane;
    }
  }
  touch(floors - 1, 0).type = 'boss';
  for (const n of nodes.values()) {
    if (n.type) continue;
    n.type = roomFor(n.floor, rng);
  }
  return { nodes, floors, lanes, key };
}

function roomFor(floor, rng) {
  if (floor === 0) return 'fight';
  if (floor === 3) return 'chest';
  if (floor === 6) return 'shrine';
  const roll = rng.next();
  if (floor >= 4 && roll < 0.22) return 'elite';
  if (roll < 0.42) return floor >= 2 ? 'hard' : 'fight';
  if (roll < 0.58) return 'warung';
  if (roll < 0.7) return 'shrine';
  return floor >= 3 ? 'hard' : 'fight';
}

// Lanterns the player may walk to next.
export function nextChoices(map, position) {
  const list = [];
  if (!position) {
    for (const n of map.nodes.values()) if (n.floor === 0) list.push(n);
  } else {
    const here = map.nodes.get(map.key(position.floor, position.lane));
    for (const k of here.next) list.push(map.nodes.get(k));
  }
  return list.sort((a, b) => a.lane - b.lane);
}
