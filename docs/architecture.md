# Architecture

## Stack

- TypeScript
- Phaser 3 (rendering and scene runtime)
- Vite (dev/build)
- Vitest (unit tests)
- ESLint StandardJS style

## Runtime module layout

- `src/engine`: game bootstrap and Phaser config.
- `src/scenes`: scene implementations (`MainScene` currently).
- `src/entities`: reusable entity models and stats.
- `src/systems`: game rules and domain services.
- `src/ui`: HUD and visual status composition.

## System map

- Scene System: Phaser scene lifecycle in `MainScene`.
- Entity System: `Character`, `Player`, `Enemy` classes.
- Combat System: deterministic attack resolution.
- Inventory System: minimal item list management.
- Dialogue System: active line state holder.
- Save System: serializable health snapshot.

## Testing strategy

- Unit tests prioritize deterministic systems (`CombatSystem`, `GridMap`).
- UI and Phaser rendering validated manually in browser during dev sessions.
