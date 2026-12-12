# Sekar's Spirit Deck

[![bounty](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/indrazif/makefun-rogue-pip12/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/indrazif/makefun-rogue-pip12/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)

Entry for the make.fun bounty **[Make the best roguelike deckbuilder game](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)**.

Sekar, a kris dancer, climbs haunted Mount Kabut through eight floors of Javanese spirits to drive the Mist Tide Queen back into her crater.

- **A full run.** 72 HP, 3 energy, 5 cards a turn. Draw pile, hand, discard, block that fades, and a seeded 8-floor lantern map that ends in a boss.
- **Enemies that tell you their plan.** Tuyul Pickpocket, Mist Wailer, Timber Genderuwo, Banaspati Skull, Hopping Shroud, the Masked Leyak (elite) and the Mist Tide Queen each show their next move (damage ×hits, block, debuff) above their heads.
- **A burn engine.** Bara stacks tick every turn; Sambal Bomb doubles them, Ember Fan and Fire Naga spread them, Eternal Flame feeds them. Cracked, Dazed, Might and Fade change the maths.
- **Choices off the fight.** Mbok Sri's warung, Pak Darmo's incense shrine and Si Kancil's chest offer charms, healing, card removal and upgrades. Each win offers a pick of three cards (or skip).
- **Feel.** Damage numbers, hit flashes, screen shake, aimed-card trails and a small synth soundtrack, all drawn on canvas with no assets.

## Play

Open `game/index.html` from any static server. Click a card, then an enemy (or 1–9 and Enter). E ends the turn. On the map, click a lit lantern or press 1–4. `?seed=123` replays a mountain.

## Layout

- `game/src/core/` – seeded RNG and the rule numbers
- `game/src/data/` – cards, enemies with intent scripts, charms and keepers
- `game/src/combat/` – deck piles, card effects, intents, the battle state machine
- `game/src/map/` – the lantern map generator
- `game/src/run/` – run state and the room-to-room flow
- `game/src/render/` – canvas painter, sprites, card art, effects, combat/map/room screens
- `game/src/audio/`, `game/src/input/` – synth sounds, mouse and keyboard
- `game/src/shots/stage.js` – reaches each screenshot moment by playing the real rules
- `main.ts` – hand-in: copies `game/` and `screenshots/` and writes `dossier.json`

## License

MIT
