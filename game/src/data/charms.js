// Charms (relics) Sekar can carry. Each hooks one moment of the run.
export const CHARMS = {
  rootBracelet: { name: 'Root Bracelet', icon: 'ring',    text: 'Start each fight with 6 Block.' },
  redLantern:   { name: 'Red Lantern',   icon: 'lantern', text: '+1 Energy on the first turn of a fight.' },
  agate:        { name: 'Agate Ring',    icon: 'gem',     text: 'Heal 4 after every fight.' },
  emberRing:    { name: 'Ember Ring',    icon: 'ember',   text: 'Every Bara you apply is 1 higher.' },
  waterJug:     { name: 'Clay Water Jug', icon: 'jug',    text: '+8 max HP.' },
  goldSpoon:    { name: 'Gold Spoon',    icon: 'spoon',   text: '+15 coins after every fight.' },
};

export const STARTING_CHARM = 'redLantern';

// Who keeps each kind of room, so every stop on the map has a named face and a line to say.
export const KEEPERS = {
  warung: { name: 'Mbok Sri', role: 'jamu seller', lines: ['"Hungry, Sekar? The mist eats the weak first."', '"One charm, one coin pouch. Choose with your belly."'] },
  shrine: { name: 'Pak Darmo', role: 'shrine keeper', lines: ['"Sit by the incense. The mountain can wait an hour."'] },
  chest:  { name: 'Si Kancil', role: 'mouse-deer trickster', lines: ['"I found this in the Queen\'s pocket. Do not tell her."'] },
};
