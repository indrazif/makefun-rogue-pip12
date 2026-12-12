// Tuning numbers and the shared palette of Sekar's Spirit Deck.
export const VIEW = { w: 1280, h: 720 };

export const RULES = {
  startHp: 72,
  energyPerTurn: 3,
  handSize: 5,
  maxHand: 10,
  mapFloors: 8,         // floor 8 is the boss shrine at the crater
  lanesPerFloor: 4,
  restHealPct: 0.3,
  startCoins: 60,
};

export const COLORS = {
  ink: '#1b1226',
  night: '#211735',
  mist: '#3a2d55',
  paper: '#f6e7c4',
  paperDark: '#e2c99a',
  gold: '#f2b632',
  ember: '#ff6a2b',
  blood: '#d8343f',
  jade: '#2fbf8f',
  sky: '#55b6ff',
  violet: '#a77bff',
  muted: '#b9a88c',
  attack: '#c8432f',
  skill: '#2f7fc8',
  power: '#8a4fd0',
  curse: '#4a4a4a',
};

export const FONT = (px, weight = 'bold') => `${weight} ${px}px Georgia, 'Times New Roman', serif`;
