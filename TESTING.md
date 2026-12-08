# KADR QA status

## Automated checks
No automated test suite has been executed in this delivery environment. Run `npm test` after installing dependencies (Vitest is configured in package.json; add tests as the next QA task).

## Manual verification checklist
- [ ] `npm install` completes without dependency errors.
- [ ] `npm run build` completes without TypeScript or Vite errors.
- [ ] Home screen and all three world cards render.
- [ ] World 2 unlocks after completing all five Studio levels.
- [ ] World 3 unlocks after completing all five Gallery levels.
- [ ] Each of the 15 levels loads and has its intended interaction family.
- [ ] Correct and incorrect answers are handled distinctly.
- [ ] Completion state saves after refresh.
- [ ] Settings and reset confirmation work.
- [ ] Mobile portrait and landscape layouts have no horizontal overflow.
- [ ] Keyboard focus is visible and reduced-motion preference is respected.
- [ ] Inspect browser console and WebGL performance on a mid-range mobile device.

## Known limitations to resolve before calling this production-ready
1. The level-specific 3D scene dressing is currently a shared procedural diorama per world; individual level-specific 3D object states are not yet wired into the scene.
2. Find-the-difference uses selectable named details, but the paired views do not yet render unique, genuinely different scene variants. It is a functional checklist interaction, not yet a visual spot-the-difference implementation.
3. Some mixed-level progression is intentionally simplified and needs playtesting. In particular, Level 5 and Level 15 should receive dedicated end-to-end validation.
4. No original audio assets are bundled. Sound preference toggles are present but audio playback is not yet implemented.
5. The current scene is interactive for orbit viewing, but puzzle objects are not directly draggable in 3D. Object placement is represented through explicit position/target controls.
6. Run a real browser/device QA pass and resolve any findings before public launch.
