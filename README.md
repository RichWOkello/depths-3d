# Depths 3D v6.1.0 — Ashen Cloister

**Browser-based dark-fantasy 3D dungeon shooter** · JavaScript / Three.js · By Richard Okello

[**Play on GitHub Pages**](https://richwokello.github.io/depths-3d/) · [Source repository](https://github.com/RichWOkello/depths-3d)

Ashen Cloister adds a stone arch, luminous floor engraving and animated braziers to each floor entrance. The update also adds dungeon surface weathering, navigation meshes, bestiary mesh optimization and physics-driven impact debris. See [engine notes](ENGINE_NOTES.md) for details. The game requires internet access to load Three.js.

## Gameplay

- First-person dungeon exploration, eight existing weapon slots, ranged and melee combat, relics and equipment.
- Themed dungeon regions, portal vortex and rune objectives, bosses and difficulty modes.
- Soul Forge perk selection and upgrade shop, progress saves, minimap, HUD and audio systems.
- Six horror-style procedural enemies: **Flesh Brute, Crypt Crawler, Flesh Imp, Gaunt Hooded Wraith, Necromancer and Winged Gargoyle**.
- The Necromancer has a detailed recessed skull, layered hood and robes, ornamented staff, casting wisps and magical effects.
- The remaining creatures received a five-species reference-fidelity pass: facial structure, claws, body proportions, skeletal/rib details, wing geometry and textures.

## Run

**Browser**: Open `PLAY_DIRECTLY.html` in Chrome or Edge, or launch a local HTTP server from the project root (`python -m http.server 8000`) and visit `http://localhost:8000`.

**Google Colab**: Open `depths_3d.ipynb`, connect a Python runtime and run the first code cell. It starts the game iframe. The optional viewer cell shows the reference comparison gallery. The notebook embeds readable HTML/JavaScript, not a compressed executable payload.

**Bestiary turntable**: Open `BESTIARY_VIEWER.html`. Drag to rotate; use the character buttons, animation modes and face comparison. The viewer includes embedded reference crops.

**Editing and rebuilding**: Edit `src/game_base.js` (game), `src/bestiary_pass.js` (creatures) or `src/game.html` (markup), then run `python -m pip install pillow nbformat` (first setup, with Node.js on your PATH) and `python build.py` to regenerate `src/game.js`, `index.html`, `PLAY_DIRECTLY.html` and the notebook. Avoid directly editing generated `src/game.js` unless you also copy those changes back to the source modules.

## Controls

WASD movement, mouse look, Space/F attack, 1–8 weapons, R reload, E interact/portal, X rune switch, C guard, Esc pause, M map, N map orientation, `[ / ]` minimap zoom, L flashlight. See in-game menus for other actions.

## Release status and limitations

The browser build requires WebGL. See [engine notes](ENGINE_NOTES.md) for the scope of automated checks and remaining device testing.

Read [RELEASE_NOTES.md](RELEASE_NOTES.md), [TEST_REPORT.md](TEST_REPORT.md) and [FEATURE_MATCH_REPORT.md](FEATURE_MATCH_REPORT.md) for coverage and known gaps. Original v5.2.0 notes are preserved under `docs/development_history_v5_2/`.
