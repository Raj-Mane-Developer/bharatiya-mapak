<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/17e959a4-3e36-43ce-8773-ba663a3498ef

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Modern Tools Lab
The Modern Tools section adds interactive prism, mirror, lens, vernier-caliper, micrometer-screw-gauge and SI-aware conversion tools, plus a modern-instrument gallery. Core optics equations follow standard geometric-optics relationships; SI reference points follow NIST definitions.

Reference reading:
- NIST SI definitions: https://www.nist.gov/si-redefinition/definitions-si-base-units
- OpenStax reflection and mirror equations: https://openstax.org/books/physics/pages/16-1-reflection
- OpenStax spherical mirrors and sign conventions: https://openstax.org/books/university-physics-volume-3/pages/2-2-spherical-mirrors

## Polished UI update (September 2026)

This version preserves the existing Bharatiya Mapak functionality and refreshes the presentation layer.

### What changed
- Replaced the old vector logo component with the supplied Bharatiya Mapak logo image at `public/bharatiya-mapak-logo.png`.
- Refreshed the global header to a light parchment/cream academic style.
- Removed the converter category bar from the Yantras and Modern Tools pages so those pages have more vertical space.
- Refreshed the Yantras page with a light premium hero, cleaner horizontal library rail, and softer study-section styling.
- Refreshed the Modern Tools page with the same light academic theme instead of the dark hero.
- Preserved the existing interactive instruments, technical diagrams, Test/Control, explanations, Measurements, Modern Tools, and Lens Lab logic.
- Corrected the Yantra library badge from `21+ instruments` to `21 instruments` to match the current data.

### Run in VS Code / PowerShell
Open a terminal in the project root:

```powershell
cd "C:\Users\nana\Downloads\bharatiya-mapak-horizontal-lens-final"
npm.cmd install
npm.cmd run dev
```

Then open:

`http://127.0.0.1:3000/`

If the terminal reports an error, copy the complete PowerShell output. If the browser loads but something is broken, open F12 -> Console and send the first red error.


## Polished V2 — Yantra interaction update

This version preserves the existing nine detailed interactive yantra demos and adds model-specific interactive controls for the remaining twelve instruments, so all 21 instrument entries have a functional Test / Control panel.

The navigation label has also been simplified from “Physics Yantras (9 Lab Tools)” to “Yantras”.

### Test
From the project root in PowerShell:

```powershell
npm.cmd install
npm.cmd run dev
```

Open:

```text
http://127.0.0.1:3000/
```

If the terminal reports an error, copy the complete output. If the page loads but something is broken, open F12 → Console and send the first red error.
