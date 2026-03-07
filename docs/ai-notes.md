# AI Notes

## 2026-03-07 bootstrap rationale

- Started from a minimal but extensible architecture to satisfy required systems while keeping complexity low.
- Chose deterministic damage (no RNG) for reliable tests and easier balancing in early iterations.
- Implemented rectangular shape entities instead of sprites to remove asset pipeline friction in first prototype.
- Included placeholder inventory/dialogue/save systems now so future agents can add gameplay without disruptive refactors.
- Added explicit docs + game-design + agent workflow files to keep onboarding clear for autonomous continuation.
