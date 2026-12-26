# Changelog

## [6.1.0] — Ashen Cloister

- Each floor entrance now has a stone arch, glowing floor engraving, animated braziers and embers. Lighting, fog, flashlight and wall textures have been adjusted.
- Weapon impacts now scatter sparks, smoke and fragments. Jolt Physics simulates nearby fragments within a quality and body-count limit.
- Recast Navigation builds a navigation mesh for enemy routing. The grid pathfinder remains available when WebAssembly is unavailable.
- FastNoise Lite generates surface weathering. meshoptimizer reorders indices on cached bestiary meshes while preserving skinning.
- The first-person weapon rig sits closer to the player, and startup frame timing and depth handling have been corrected.

The release preserves the existing save format. See [engine notes](ENGINE_NOTES.md) for dependencies and verification coverage.

## [6.0.0] — 2026-11-07 — The Bestiary Expansion

**Consolidated major update** from the v5.0.0 base through the v5.1.0 development and v5.2.0 bestiary development passes. No intermediate releases are required to install this bundle.

### Game and systems
- Procedural swirling theme-colored portal gateway, seal/unseal phases, atmospheric effects and portal transitions.
- Darker Infernal Sanctum palettes, procedural surface materials and improved dungeon atmosphere.
- Stamina-aware directional dodge and blocking, equipment/relic bonuses, mastery progression and save-field compatibility.
- Two-step perk selection and tabbed Soul Forge shop, minimap refinements, consolidated weapon/ammo HUD and icon set.
- Viewmodel camera, revised weapon gripping and animation logic, procedurally generated music and effect updates.

### Six-monster bestiary
- Flesh Brute: heavier anatomy, scarred jaw and roaring face, swollen torso, longer arms.
- Crypt Crawler: spine and rib structure, skeletal muzzle, talons and low movement style.
- Flesh Imp: oversized head, glossy eyes with pupil animation, asymmetric tissue and mouth details.
- Gaunt Hooded Wraith: narrow anatomy, skull, torn shroud, gliding and teleport-related effects.
- Necromancer: recessed skull and deep hood, layered ritual robes, rune-lit staff, skull ornaments and casting wisps.
- Winged Gargoyle: horned beaked face, membrane wings, articulated tail and short aerial attacks.
- Added comparison Bestiary Viewer and procedural-model GLB fallback.

### Compatibility and distribution
- Updated gameplay version constant, menus, page titles, notebook launcher and release metadata to **v6.0.0**.
- Rebuildable source and integrated standalone HTML, Colab and GitHub Pages outputs.
- Existing v5.0.0 save schema compatibility intentionally preserved.

### Known limitations
- Real WebGL and device FPS verification pending; not a photorealistic reference-image reconstruction.
- Some visual controls and advanced mechanics have only simulation-level coverage.

See `docs/development_history_v5_2/CHANGELOG.md` for the archived development history.
