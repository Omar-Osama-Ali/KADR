# KADR | كادْر
**The Art of Seeing Things Differently.**

A browser-based miniature-world puzzle game built with React, TypeScript, Vite, Three.js and React Three Fiber.

## Run locally
1. Install Node.js 20 or later.
2. Extract this project.
3. Open a terminal in the project folder.
4. Run `npm install`.
5. Run `npm run dev` and open the local URL printed by Vite.

## Production build
- `npm run build`
- `npm run preview`

The production files are generated in `dist/`.

## Deploy to GitHub Pages
This project uses relative Vite asset paths (`base: './'`). Build with `npm run build`, then publish the contents of `dist/` using GitHub Pages or a GitHub Actions workflow. For a project repository, configure the Pages source to the deployment artifact. Client-side paths are currently handled with lightweight pathname routing so direct refresh does not require server rewrites.

## Game content
- 3 worlds: The Studio, The Gallery, The Miniature Town.
- 15 level definitions with six puzzle families and mixed challenges.
- Browser-local progression, stars, world/level unlocking and preferences.
- Responsive desktop and mobile layouts.
- Procedural 3D diorama scenes; no third-party model files required.

## Save data
Progress is stored in `localStorage` under `kadr-save-v1`. No account, backend, analytics or personal data collection is implemented. Reset progress is available in Settings.

## Notes
The dioramas are procedurally constructed from original geometric forms. This first implementation provides the game shell, puzzle interaction layer and 3D world presentation. Some puzzle families currently use structured interaction panels alongside the 3D diorama rather than direct manipulation of individual 3D meshes. The difference-finding interaction is a scene-detail checklist; the two rendered diorama views are not yet authored with distinct per-level visual differences. See `TESTING.md` for verification status and remaining work.

## Interface design
The refined interface system, color tokens, typography, responsive behavior, and accessibility implementation notes are documented in `DESIGN_SYSTEM.md`.

## Browser support
Recent Chromium, Firefox and Safari releases with WebGL support. A device without WebGL may not render the 3D scene.
