# Architecture

- `src/app/App.tsx`: screens, route handling, UI state and gameplay orchestration.
- `src/data/game.ts`: typed world and 15-level content definitions.
- `src/game/WorldScene.tsx`: reusable procedural Three.js diorama scenes.
- `src/systems/progress.ts`: versioned local save, unlock logic and completion scoring.
- `src/styles/global.css`: responsive design system and component styling.

## Gameplay model
Puzzle definitions are data-driven. The game component selects an interaction renderer based on `PuzzleKind`. Completion is derived from submitted answers, not a generic completion button. The progress system stores best stars and unlocks levels sequentially.

## Future extension seams
Move puzzle renderers into `src/game/puzzles/`, separate navigation state from game state, add unit tests for each validator, add authored per-level scene compositions, and implement Web Audio with user-initiated playback.
