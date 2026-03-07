# Mechanics

## Combat

- Turn-based exchange initiated by player action.
- Damage is deterministic and equal to attacker Attack stat.
- Combat result payload includes damage, remaining health, and defeat flag.

## Health

- Entities use `maxHealth` and mutable `health`.
- HP never drops below zero.

## Movement

- Tile map uses grid coordinates and cardinal movement.
- Out-of-bounds movement is blocked.
- Occupied enemy tile blocks movement while enemy is alive.

## Systems reserved for evolution

- Inventory system currently stores string item IDs.
- Dialogue system tracks active single-line text.
- Save system exposes snapshot shape for future persistence.
