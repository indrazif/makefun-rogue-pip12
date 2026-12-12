// The spirits of Mount Kabut. Each has a looping intent script, read one step per turn,
// so the player always sees the next move before it lands.
// intent kinds: attack {dmg, hits} · block {block} · buff {str} · debuff {weak|vuln|burn} · mixes of those
export const ENEMIES = {
  tuyul: {
    name: 'Tuyul Pickpocket', hp: 22, look: 'tuyul',
    script: [
      { label: 'Snatch', dmg: 7 },
      { label: 'Trip', dmg: 4, weak: 1 },
      { label: 'Hide', block: 8 },
    ],
  },
  wailer: {
    name: 'Mist Wailer', hp: 30, look: 'wailer',
    script: [
      { label: 'Wail', weak: 2 },
      { label: 'Claw', dmg: 9 },
      { label: 'Hair Lash', dmg: 3, hits: 3 },
    ],
  },
  genderuwo: {
    name: 'Timber Genderuwo', hp: 46, look: 'genderuwo',
    script: [
      { label: 'Roar', str: 3 },
      { label: 'Log Smash', dmg: 13 },
      { label: 'Bark Up', dmg: 7, block: 8 },
    ],
  },
  banaspati: {
    name: 'Banaspati Skull', hp: 18, look: 'skull',
    script: [
      { label: 'Fire Spit', dmg: 4, burn: 2 },
      { label: 'Flare', dmg: 8 },
    ],
  },
  pocong: {
    name: 'Hopping Shroud', hp: 26, look: 'shroud',
    script: [
      { label: 'Hop Slam', dmg: 10 },
      { label: 'Wrap Up', block: 10 },
      { label: 'Double Hop', dmg: 5, hits: 2 },
    ],
  },
  leyak: {
    name: 'Masked Leyak', hp: 68, look: 'leyak', elite: true,
    script: [
      { label: 'Twin Fangs', dmg: 6, hits: 2 },
      { label: 'Evil Eye', vuln: 2, dmg: 4 },
      { label: 'Night Feast', dmg: 17 },
    ],
  },
  queen: {
    name: 'Mist Tide Queen', hp: 112, look: 'queen', boss: true,
    script: [
      { label: 'Coral Crown', block: 14, str: 2 },
      { label: 'Wave Lash', dmg: 5, hits: 3 },
      { label: 'Riptide', dmg: 10, vuln: 2 },
      { label: 'Great Tsunami', dmg: 20 },
    ],
  },
};

// Encounters by danger: early floors meet small groups, later floors bigger ones.
export const ENCOUNTERS = {
  easy: [['tuyul'], ['banaspati', 'banaspati'], ['pocong'], ['tuyul', 'banaspati']],
  hard: [['wailer', 'tuyul'], ['genderuwo'], ['pocong', 'banaspati'], ['wailer', 'banaspati']],
  elite: [['leyak']],
  boss: [['queen']],
};
