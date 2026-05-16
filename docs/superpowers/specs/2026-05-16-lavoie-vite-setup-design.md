# Lavoie Insurance Site — Vite Setup Design

**Date:** 2026-05-16  
**Scope:** React + Vite lightweight project structure for existing design  
**Goal:** Runnable local dev environment that renders the Lavoie Insurance components

## Architecture

### Stack
- **Build:** Vite (React 18 + JSX)
- **Styling:** CSS variables (existing `styles.css`)
- **Runtime:** No dependencies beyond React/ReactDOM
- **Target:** Static marketing site (no backend, no CMS)

### File Structure
```
Insurance-Portfolio/
├── src/
│   ├── main.jsx           (entry point)
│   ├── App.jsx            (main component wrapper)
│   ├── styles/
│   │   └── index.css      (copied from Claude Design)
│   ├── components/
│   │   ├── Nav.jsx
│   │   ├── Hero.jsx
│   │   ├── Why.jsx
│   │   ├── Products.jsx
│   │   ├── Social.jsx
│   │   ├── Steps.jsx
│   │   ├── CTA.jsx
│   │   ├── Footer.jsx
│   │   └── shared/
│   │       ├── Icons.jsx  (all Icon definitions)
│   │       ├── Squiggle.jsx
│   │       ├── Sparkle.jsx
│   │       ├── DotGrid.jsx
│   │       └── ThemeToggle.jsx
│   ├── utils/
│   │   └── data.js        (WHY, PRODUCTS, TESTIMONIALS, STEPS constants)
│   ├── index.html         (template)
│   └── image-slot.js      (custom element for image placeholders)
├── public/
│   └── placeholder.svg    (simple SVG placeholders)
├── vite.config.js
├── package.json
└── .gitignore
```

## Components & Data Flow

### Theme Management
- State: `App.jsx` owns `theme` (light/dark)
- Storage: `localStorage` persists preference
- CSS: `[data-theme="dark"]` selector in styles.css handles both modes

### Image Placeholders
- `image-slot` custom element renders colored boxes with text
- Styled by CSS (`.image-slot` classes override appearance)
- User can swap `<image-slot>` with `<img>` tags later

### Data
- Constants (WHY, PRODUCTS, TESTIMONIALS, STEPS) in `utils/data.js`
- Shared across components via imports
- Easy to update content without touching JSX

## Deliverables

1. ✓ Vite config + boilerplate
2. ✓ Component split from monolithic file
3. ✓ CSS copied and verified
4. ✓ image-slot.js working
5. ✓ Theme toggle functional (light/dark)
6. ✓ Responsive grid breakpoints working
7. ✓ `npm run dev` starts dev server on localhost:5173
8. ✓ `npm run build` produces production bundle

## Success Criteria

- [ ] `npm install` runs without warnings
- [ ] `npm run dev` starts instantly (Vite speed)
- [ ] All sections visible: Hero → Why → Products → Social → Steps → CTA → Footer
- [ ] Theme toggle switches between light/dark
- [ ] Responsive: works at 375px, 768px, 1024px, 1440px
- [ ] No console errors
- [ ] No missing icons or layout shifts
- [ ] Ready for manual Vercel deploy

## Next Steps After This

1. User tests locally (`npm run dev`)
2. Swap placeholder images with real assets
3. Wire up contact form (Formspree/Resend)
4. Deploy `dist/` to Vercel via drag-and-drop or git

---

**Implementation Plan:** Invoke writing-plans skill to generate detailed step-by-step sequence.
