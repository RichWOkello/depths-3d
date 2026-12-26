# Depths 3D v6.1.0 — Ashen Cloister

- Each floor entrance now has a stone arch, glowing floor engraving, animated braziers and embers. Lighting, fog, flashlight and wall textures have been adjusted.
- Weapon impacts now scatter sparks, smoke and fragments. Jolt Physics simulates nearby fragments within a quality and body-count limit.
- Recast Navigation builds a navigation mesh for enemy routing. The grid pathfinder remains available when WebAssembly is unavailable.
- FastNoise Lite generates surface weathering. meshoptimizer reorders indices on cached bestiary meshes while preserving skinning.
- The first-person weapon rig sits closer to the player, and startup frame timing and depth handling have been corrected.

The release preserves the existing save format. See [engine notes](ENGINE_NOTES.md) for dependencies and verification coverage.
