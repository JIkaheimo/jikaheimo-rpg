# Agent Instructions (Repository Scope)

## Mission

Maintain an evolving browser RPG that remains playable and understandable by future AI agents.

## Workflow (required)

1. Read documentation in `/docs` and `/game-design` before coding.
2. Identify missing or outdated behavior.
3. Update documentation first when design changes.
4. Implement code in modular systems.
5. Add/adjust tests.
6. Update docs/changelog/ai-notes after implementation.

## Development commands

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run test`
- `npm run lint`

## Structural expectations

- Keep Phaser runtime logic in `src/scenes` and system-specific logic in `src/systems`.
- Keep entities as data-first classes in `src/entities`.
- Keep UI text/HUD logic in `src/ui`.
- Add tests for deterministic rules.

## Documentation requirements

Every feature or behavior change must update:

- `docs/gameplay.md`
- `docs/mechanics.md`
- `docs/architecture.md`
- `docs/changelog.md`
- `docs/ai-notes.md`
