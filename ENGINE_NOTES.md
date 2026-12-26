# Depths 3D v6.1.0 engine notes

Built from RichWOkello/depths-3d main at 7304aa262e32820ae33e4b6cb9785276b519d7d9, v6.0.0, The Bestiary Expansion. The save format is retained.

## Run and review

Open PLAY_DIRECTLY.html in Chrome or Edge, with internet for Three.js r128. For the hosted layout run python -m http.server 8000 in the project directory, then visit http://localhost:8000/. The hosted game serves the new modules from src/ and src/vendor/. The direct and Colab builds embed them. If WebAssembly or dynamic imports are unavailable, the game retains the grid pathfinder and simple shard movement. No extra account or CDN is required for these libraries.

## Changes

- FastNoise Lite 1.1.1 from Auburn/FastNoiseLite, revision 785f37a9ad76e283586a379675085f2063ae03f7. Seeded seamless weathering and roughness run during theme creation. Maze generation and floor layouts are untouched.
- meshoptimizer from zeux/meshoptimizer, revision 67a14bf4845963b35b67f857234ab3baf62260d9. The encoder reorders triangle indices on cached bestiary bodies at three detail levels per species. The inverse vertex mapping preserves the original rig indices. Three.js r128 skinning is enabled on bodies and wing membranes.
- Recast Navigation via @recast-navigation/core, generators and wasm 0.43.0. A navigation mesh is built from walkable cells when needed. Route targets are cached briefly. A level change or opened secret wall invalidates the mesh. Direct pursuit, grid fallback, collision and attack logic remain in the game.
- Jolt Physics via jolt-physics 0.30.0. Up to 48 burst shards use dynamic spheres and a static ground collider at quality >= 0.75. Extra shards retain basic motion. Jolt does not control the player, enemies, damage, walls or ragdolls.
- Licenses accompany the modules in src/vendor. The Recast module imports point to local files. The build strips ES export syntax from the two inlined JS libraries.

Effekseer effects and Material Maker textures require authored assets and are not included. Godot extensions, Wicked Engine and ozz-animation are not integrated. No performance increase is claimed. Full campaign, Colab, phone and sustained frame-rate testing remain open.

## Verification

Run from the project root with Node.js, Python, Pillow and nbformat.

    python build.py
    node --check src/game.js
    node tests/engine_modules.mjs
    node tests/mesh_integrity.cjs /path/to/three.r128.min.js
    python tests/engine_browser.py /path/to/three.r128.min.js

The last test uses Python Playwright and a Chromium executable specified by CHROMIUM. It supplies a local Three.js r128 copy for the game's CDN request, instruments the game in memory, and limits rendering to one animation frame per launch for software WebGL. It does not benchmark frame rates. The older test reports describe v6.0.0.

## Ashen Cloister visual revision

This cumulative revision adds a stone arch, a luminous floor engraving, paired animated braziers and embers at the entry of each floor. These are visual props, with no new collision volumes or objectives. Global fill lighting, fog, flashlight and wall texture scale are adjusted. Non-explosive impacts now throw bright fragments, sparks and smoke. The first-person pass restores depth writes before clearing the depth buffer. The original nine floor themes and level generation remain in place.

The new visual features use Three.js and the game's procedural textures. Jolt simulates the shard motion within its quality and body-count limits. The glow and smoke use the existing sprite system. This build has no external effect asset pack.
The revision also moves the first-person firearm rig inward and prevents negative frame deltas during startup. Firearm damage, aim calculations and weapon slots are unchanged.
