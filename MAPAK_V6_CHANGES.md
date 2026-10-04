# Bharatiya Mapak — Screenshot-Matched V6

## What changed

- Removed the old global Length / Land / Weight / Volume / Time / Numbers navigation row.
- Kept measurement-category switching inside the converter page itself, so converter functionality is still accessible.
- Changed the top masthead to the dark burgundy + antique-gold reference style.
- Reworked the Physics Yantras page into a vertical laboratory layout matching the supplied screenshots:
  - one full-width instrument station per yantra
  - interactive physics lab on the left
  - instrument title, explanation, physics principle and history on the right
  - modern equivalent and accuracy notes
  - consistent gold/burgundy parchment styling
- Removed the old searchable thumbnail-library/selected-instrument arrangement.
- Kept the existing interactive instrument models and control logic.
- Added responsive behavior for tablets and phones.
- Preserved the existing converter, source modal, language switcher and modern-tools functionality.

## Main files changed

- `src/components/Navbar.tsx`
- `src/components/ConverterDashboard.tsx`
- `src/components/InstrumentsPage.tsx`
- `src/App.tsx`
- `src/index.css`

## Run

```bash
npm install
npm run dev
```

Then open the local URL shown by the development server.

The project is still a Vite + React + TypeScript application.
