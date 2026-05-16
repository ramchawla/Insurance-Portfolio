# Lavoie Insurance Vite Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a runnable React + Vite project that renders the Lavoie Insurance site with all components, CSS, theme system, and image placeholders working locally.

**Architecture:** Vite serves React components with zero-configuration build. CSS variables handle light/dark theme. Components split from monolithic file into individual files. `image-slot` custom element provides placeholders. Project structure follows: `src/components/` (page sections), `src/utils/` (data constants), `src/styles/` (CSS). Everything is static—no backend.

**Tech Stack:** React 18, Vite, CSS variables, localStorage for theme persistence.

---

## File Structure (Before Implementation)

**Files to create:**
```
src/
├── main.jsx                      (Vite entry point)
├── App.jsx                       (Root component)
├── index.html                    (HTML template)
├── image-slot.js                 (Custom element)
├── styles/
│   └── index.css                 (Copied from Claude Design)
├── utils/
│   ├── data.js                   (WHY, PRODUCTS, TESTIMONIALS, STEPS)
│   └── icons.js                  (Icon definitions)
└── components/
    ├── Nav.jsx
    ├── Hero.jsx
    ├── Why.jsx
    ├── Products.jsx
    ├── Social.jsx
    ├── Steps.jsx
    ├── CTA.jsx
    ├── Footer.jsx
    └── shared/
        ├── ThemeToggle.jsx
        ├── Squiggle.jsx
        ├── Sparkle.jsx
        └── DotGrid.jsx
```

---

## Task 1: Initialize Vite Project & Install Dependencies

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `.gitignore`
- Modify: `src/` directory structure (empty)

- [ ] **Step 1: Initialize Vite React project from scratch**

Run:
```bash
cd /Users/ramchawla/Desktop/Portfolio/Insurance-Portfolio
npm create vite@latest . -- --template react
```

Expected: Creates `package.json`, `vite.config.js`, `src/`, `public/`, `index.html`.

- [ ] **Step 2: Install dependencies**

Run:
```bash
npm install
```

Expected: Installs React, React-DOM, and dev dependencies (no warnings).

- [ ] **Step 3: Verify Vite runs**

Run:
```bash
npm run dev
```

Expected: Server starts on `http://localhost:5173`, shows default Vite React page.

- [ ] **Step 4: Stop dev server (Ctrl+C) and commit**

```bash
git add package.json package-lock.json vite.config.js index.html
git commit -m "init: vite react project"
```

---

## Task 2: Set Up CSS & Theme System

**Files:**
- Create: `src/styles/index.css`
- Modify: `src/index.html`
- Modify: `src/main.jsx`

- [ ] **Step 1: Copy CSS file to project**

Copy `/Users/ramchawla/Downloads/styles.css` → `src/styles/index.css`

```bash
cp ~/Downloads/styles.css src/styles/index.css
```

- [ ] **Step 2: Update index.html to reference CSS and set theme**

Replace entire `src/index.html` with:

```html
<!doctype html>
<html lang="en" data-theme="light">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="preconnect" href="https://fonts.googleapis.com"/>
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
    <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet"/>
    <title>Lavoie Insurance — Peace of mind, built on trust</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
    <script src="/src/image-slot.js"></script>
  </body>
</html>
```

- [ ] **Step 3: Update src/main.jsx to import CSS**

Replace entire `src/main.jsx` with:

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

- [ ] **Step 4: Start dev server and verify CSS loads**

Run:
```bash
npm run dev
```

Navigate to `http://localhost:5173`. Expected: Page background is `--bg` color (lilac), no errors in console.

- [ ] **Step 5: Stop server and commit**

```bash
git add src/styles/index.css src/main.jsx index.html
git commit -m "feat: add CSS and configure theme system"
```

---

## Task 3: Create Icons & Data Constants

**Files:**
- Create: `src/utils/icons.js`
- Create: `src/utils/data.js`

- [ ] **Step 1: Create icons.js with all Icon definitions**

Create `src/utils/icons.js`:

```jsx
export const Icon = {
  sun: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>,
  moon: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>,
  arrow: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="arrow" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  check: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12l5 5L20 7"/></svg>,
  shield: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 2L4 5v7c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V5l-8-3z"/><path d="M9 12l2 2 4-4"/></svg>,
  heart: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  bolt: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
  hand: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M8 14V5a2 2 0 1 1 4 0v6M12 11V3a2 2 0 1 1 4 0v8M16 11V5a2 2 0 1 1 4 0v9c0 4.5-3 8-7 8s-7-3.5-7-8v-2l-2-3a2 2 0 0 1 3-3l1 1.5"/></svg>,
  wallet: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="6" width="20" height="14" rx="2"/><path d="M2 10h20M17 15h2"/></svg>,
  clock: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  chart: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 21h18M5 21V10M10 21V5M15 21v-8M20 21V13"/></svg>,
  stethoscope: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 3v6a5 5 0 0 0 10 0V3M4 3h4M14 3h4M11 14v3a4 4 0 0 0 8 0v-1"/><circle cx="19" cy="16" r="2"/></svg>,
  doc: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h4"/></svg>,
  phone: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.96.72 2.88a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.11-.45c.92.35 1.88.59 2.88.72a2 2 0 0 1 1.72 2.03z"/></svg>,
  chat: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>,
  star: (p) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
};
```

- [ ] **Step 2: Create data.js with constants**

Create `src/utils/data.js`:

```js
export const AGENT_NAME = 'Renée Lavoie';
export const AGENT_FIRST = 'Renée';
export const BRAND_SHORT = 'Lavoie';

export const WHY = [
  { icon: 'hand',   tag:'01', title:'Personal attention',    body:"You're not a quota. We listen first, recommend after — every conversation starts with your story.", color:'v1' },
  { icon: 'bolt',   tag:'02', title:'Always responsive',     body:'Replies within 24 hours, every time. No phone tree, no chatbot — just a human who picks up.', color:'v2' },
  { icon: 'wallet', tag:'03', title:'Budget-friendly',       body:'Plans that fit real budgets. I find what works for you — not what pads commission.', color:'v3' },
  { icon: 'heart',  tag:'04', title:'In it for the long run',body:'Long-term partnership, not a one-time sale. Your life shifts; so should your coverage.', color:'v4' },
];

export const PRODUCTS = [
  { tag:'A', icon:'clock', title:'Term Life Insurance',
    blurb:'Affordable coverage for a fixed term. Ideal for young families, mortgages, and the years that need the most protection.',
    benefits:['10, 20, or 30-year terms', 'Convertible to permanent coverage', 'Budget-friendly monthly premiums'] },
  { tag:'B', icon:'chart', title:'Universal Life',
    blurb:'Permanent protection with a tax-advantaged investment component. Coverage that grows with you.',
    benefits:['Lifetime coverage, locked-in rates', 'Tax-advantaged growth', 'Flexible premium and death benefit'] },
  { tag:'C', icon:'stethoscope', title:'Critical Illness',
    blurb:"A tax-free lump-sum if you're diagnosed with a covered condition. Recover without the financial weight.",
    benefits:['25+ conditions covered', 'Tax-free benefit payout', 'Use the money however you need'] },
  { tag:'D', icon:'doc', title:'Simplified & Guaranteed Life',
    blurb:"Easier approval for those who don't qualify for standard underwriting. No medical for many plans.",
    benefits:['No medical exam options', 'Fast approval', 'Coverage available across ages'] },
];

export const TESTIMONIALS = [
  { name:'Sarah M.',    role:'Small business owner', stars:5, photoId:'social-1',
    quote:'She actually called me back. Twice. That alone put her ahead of every other agent I talked to. Coverage that fit, no upsells.' },
  { name:'The Reyes Family', role:'Family of four', stars:5, photoId:'social-2',
    quote:'We needed coverage in 48 hours before a family event. She made it happen — and explained every line of it.' },
  { name:'Daniel K.',   role:'First-time buyer', stars:5, photoId:'social-3',
    quote:'Felt like talking to a friend who happens to know insurance inside out. Zero pressure, zero jargon.' },
];

export const STEPS = [
  { n:1, icon:'phone',  title:'Book a free call', body:'A free 15-minute conversation. No commitment, no pressure — just listening.' },
  { n:2, icon:'chat',   title:"We map your needs", body:"We talk through your life, your priorities, and your budget — then look at what fits." },
  { n:3, icon:'shield', title:'You stay protected', body:'Get the coverage that matches your life. Adjust it as things change. I stay in your corner.' },
];
```

- [ ] **Step 3: Commit**

```bash
git add src/utils/icons.js src/utils/data.js
git commit -m "feat: add icon definitions and data constants"
```

---

## Task 4: Create Shared Components

**Files:**
- Create: `src/components/shared/ThemeToggle.jsx`
- Create: `src/components/shared/Squiggle.jsx`
- Create: `src/components/shared/Sparkle.jsx`
- Create: `src/components/shared/DotGrid.jsx`

- [ ] **Step 1: Create ThemeToggle.jsx**

Create `src/components/shared/ThemeToggle.jsx`:

```jsx
import { Icon } from '../../utils/icons';

export function ThemeToggle({ theme, onToggle }) {
  return (
    <button className="theme-btn" onClick={onToggle} aria-label="Toggle theme">
      {theme === 'light' ? <Icon.moon/> : <Icon.sun/>}
    </button>
  );
}
```

- [ ] **Step 2: Create Squiggle.jsx**

Create `src/components/shared/Squiggle.jsx`:

```jsx
export function Squiggle({ style, w = 100 }) {
  return (
    <svg className="squiggle" viewBox="0 0 100 30" width={w} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={style}>
      <path d="M2 15 Q15 2, 28 15 T54 15 T80 15 T98 15"/>
    </svg>
  );
}
```

- [ ] **Step 3: Create Sparkle.jsx**

Create `src/components/shared/Sparkle.jsx`:

```jsx
export function Sparkle({ style, size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor" style={style}>
      <path d="M7 0 L8 5.5 L14 7 L8 8.5 L7 14 L6 8.5 L0 7 L6 5.5 Z"/>
    </svg>
  );
}
```

- [ ] **Step 4: Create DotGrid.jsx**

Create `src/components/shared/DotGrid.jsx`:

```jsx
export function DotGrid({ style, cols = 6, rows = 4 }) {
  return (
    <svg className="dot-grid" width={cols*14} height={rows*14} style={style}>
      {Array.from({length: rows}).map((_, r) =>
        Array.from({length: cols}).map((_, c) =>
          <circle key={`${r}-${c}`} cx={c*14+4} cy={r*14+4} r="1.6" fill="currentColor"/>
        )
      )}
    </svg>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/shared/
git commit -m "feat: add shared components (theme toggle, squiggle, sparkle, dot grid)"
```

---

## Task 5: Create Page Section Components (Part 1: Nav, Hero, Why)

**Files:**
- Create: `src/components/Nav.jsx`
- Create: `src/components/Hero.jsx`
- Create: `src/components/Why.jsx`

- [ ] **Step 1: Create Nav.jsx**

Create `src/components/Nav.jsx`:

```jsx
import { Icon } from '../utils/icons';
import { ThemeToggle } from './shared/ThemeToggle';
import { AGENT_FIRST, BRAND_SHORT } from '../utils/data';

export function Nav({ theme, onToggleTheme }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a className="brand" href="#"><span className="mark">{AGENT_FIRST[0]}</span> {BRAND_SHORT} <span style={{fontStyle:'italic', color:'var(--ink-3)'}}>insurance</span></a>
        <div className="nav-links">
          <a>Products</a>
          <a>Why me</a>
          <a>How it works</a>
          <a>About</a>
        </div>
        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme}/>
          <a className="btn btn-primary" href="#cta">Schedule a call <Icon.arrow/></a>
        </div>
      </div>
    </nav>
  );
}
```

- [ ] **Step 2: Create Hero.jsx**

Create `src/components/Hero.jsx`:

```jsx
import { Icon } from '../utils/icons';
import { Squiggle, Sparkle } from './shared/Squiggle';

export function Hero() {
  return (
    <section className="hero" id="hero">
      <Squiggle style={{top:120, right:'45%', color:'var(--warm)'}} w={70}/>
      <Sparkle style={{position:'absolute', top:200, left:'40%', color:'var(--accent)'}} size={20}/>
      <div className="container">
        <div className="hero-grid">
          <div>
            <span className="eyebrow">Trusted since 2022 · ivari licensed advisor</span>
            <h1 style={{marginTop:24}}>
              Peace of mind,<br/>built on <span className="italic">trust</span>.
            </h1>
            <p className="lead hero-sub">
              Personalized life insurance for Canadian families and individuals who actually care about their future — not the upsell.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary btn-lg" href="#cta">Schedule a free call <Icon.arrow/></a>
              <a className="btn btn-ghost btn-lg" href="#how">See how it works</a>
            </div>
            <div className="hero-trust">
              <div className="hero-trust-avatars">
                <image-slot id="trust-1" shape="circle" placeholder=""></image-slot>
                <image-slot id="trust-2" shape="circle" placeholder=""></image-slot>
                <image-slot id="trust-3" shape="circle" placeholder=""></image-slot>
                <image-slot id="trust-4" shape="circle" placeholder=""></image-slot>
              </div>
              <div className="hero-trust-text">
                <strong>20+ families protected</strong><br/>
                <span style={{color:'var(--ink-3)'}}>and counting</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo-main">
              <image-slot id="hero-main" shape="rect" placeholder="Drop hero family photo" style={{width:'100%', height:'100%'}}></image-slot>
            </div>
            <div className="hero-photo-small">
              <image-slot id="hero-small" shape="rect" placeholder="Couple / candid photo" style={{width:'100%', height:'100%'}}></image-slot>
            </div>
            <div className="hero-badge">
              <div className="hero-badge-icon"><Icon.shield/></div>
              <div className="hero-badge-text">
                <strong>ivari licensed</strong>
                <span>life · critical illness</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create Why.jsx**

Create `src/components/Why.jsx`:

```jsx
import { Icon } from '../utils/icons';
import { DotGrid } from './shared/DotGrid';
import { WHY } from '../utils/data';

export function Why() {
  return (
    <section id="why">
      <DotGrid style={{top:80, right:60, color:'var(--accent)'}}/>
      <div className="container">
        <div className="why-head">
          <div>
            <span className="eyebrow">Why people stay</span>
            <h2 style={{marginTop:18}}>It's not just insurance.<br/>It's <span className="italic">someone in your corner</span>.</h2>
          </div>
          <p className="lead">
            You're choosing a person, not a policy. Here's what that actually looks like when life happens — and when it doesn't.
          </p>
        </div>
        <div className="why-grid">
          {WHY.map((w) => {
            const I = Icon[w.icon];
            return (
              <div className="why-card" key={w.tag}>
                <span className="why-num">{w.tag}</span>
                <div className={`why-icon ${w.color}`}><I/></div>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Fix import in Hero.jsx (Sparkle not destructured)**

Update line 3 in `src/components/Hero.jsx`:

```jsx
import { Squiggle } from './shared/Squiggle';
import { Sparkle } from './shared/Sparkle';
```

- [ ] **Step 5: Commit**

```bash
git add src/components/Nav.jsx src/components/Hero.jsx src/components/Why.jsx
git commit -m "feat: create nav, hero, and why sections"
```

---

## Task 6: Create Page Section Components (Part 2: Products, Social, Steps)

**Files:**
- Create: `src/components/Products.jsx`
- Create: `src/components/Social.jsx`
- Create: `src/components/Steps.jsx`

- [ ] **Step 1: Create Products.jsx**

Create `src/components/Products.jsx`:

```jsx
import { Icon } from '../utils/icons';
import { Squiggle } from './shared/Squiggle';
import { PRODUCTS } from '../utils/data';

export function Products() {
  return (
    <section className="products" id="products">
      <Squiggle style={{top:80, left:'12%', color:'var(--accent)'}} w={90}/>
      <div className="container">
        <div className="products-head">
          <span className="eyebrow">What I offer</span>
          <h2 style={{marginTop:18}}>Four ways to <span className="italic">stay covered</span>.</h2>
          <p className="lead" style={{marginTop:20}}>
            A full ivari product line — from term coverage to permanent universal life. We find what actually fits.
          </p>
        </div>
        <div className="products-grid">
          {PRODUCTS.map(p => {
            const I = Icon[p.icon];
            return (
              <div className="product-card" key={p.tag}>
                <span className="product-tag">/ {p.tag}</span>
                <div className="product-icon"><I/></div>
                <h3>{p.title}</h3>
                <p className="blurb">{p.blurb}</p>
                <ul className="product-benefits">
                  {p.benefits.map(b => (
                    <li key={b}><span className="check"><Icon.check/></span>{b}</li>
                  ))}
                </ul>
                <a className="product-link">Learn more <Icon.arrow/></a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create Social.jsx**

Create `src/components/Social.jsx`:

```jsx
import { TESTIMONIALS } from '../utils/data';

export function Social() {
  return (
    <section id="social">
      <div className="container">
        <div className="why-head" style={{marginBottom:48}}>
          <div>
            <span className="eyebrow">In their words</span>
            <h2 style={{marginTop:18}}>What clients <span className="italic">actually</span> say.</h2>
          </div>
          <p className="lead">Real conversations, real follow-through. The same care after the policy starts as before.</p>
        </div>
        <div className="social-grid">
          {TESTIMONIALS.map((t) => (
            <div className="testimonial" key={t.photoId}>
              <div className="testimonial-photo">
                <image-slot id={t.photoId} shape="rect" placeholder="Client photo" style={{width:'100%', height:'100%'}}></image-slot>
              </div>
              <div className="testimonial-stars">{'★'.repeat(t.stars)}</div>
              <p>"{t.quote}"</p>
              <div className="testimonial-attrib">
                <div className="testimonial-name">{t.name}</div>
                <div className="testimonial-role">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="stats">
          <div className="stat">
            <div className="stat-num"><span className="italic">20</span>+</div>
            <div className="stat-lbl">Families protected</div>
          </div>
          <div className="stat">
            <div className="stat-num"><span className="italic">24</span>h</div>
            <div className="stat-lbl">Response time, max</div>
          </div>
          <div className="stat">
            <div className="stat-num"><span className="italic">2022</span></div>
            <div className="stat-lbl">Trusted since</div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create Steps.jsx**

Create `src/components/Steps.jsx`:

```jsx
import { Icon } from '../utils/icons';
import { STEPS } from '../utils/data';

export function Steps() {
  return (
    <section className="steps" id="how">
      <div className="container">
        <div className="steps-head">
          <span className="eyebrow">How it works</span>
          <h2 style={{marginTop:18}}>Three steps. <span className="italic">No surprises.</span></h2>
        </div>
        <div className="steps-grid">
          <div className="steps-line"/>
          {STEPS.map(s => {
            const I = Icon[s.icon];
            return (
              <div className="step" key={s.n}>
                <div className="step-num">{s.n}</div>
                <div style={{color:'var(--accent-deep)', marginBottom:14, display:'flex', justifyContent:'center'}}><I width="28" height="28"/></div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add src/components/Products.jsx src/components/Social.jsx src/components/Steps.jsx
git commit -m "feat: create products, social, and steps sections"
```

---

## Task 7: Create Page Section Components (Part 3: CTA & Footer)

**Files:**
- Create: `src/components/CTA.jsx`
- Create: `src/components/Footer.jsx`

- [ ] **Step 1: Create CTA.jsx**

Create `src/components/CTA.jsx`:

```jsx
import { Icon } from '../utils/icons';
import { DotGrid, Sparkle } from './shared/DotGrid';

export function CTA() {
  return (
    <section id="cta" className="section-tight">
      <div className="container">
        <div className="cta-wrap">
          <DotGrid style={{bottom:-20, left:-20}} cols={10} rows={6}/>
          <Sparkle style={{position:'absolute', top:40, right:40, color:'rgba(255,255,255,0.3)'}} size={28}/>
          <div>
            <span className="eyebrow">Ready when you are</span>
            <h2 style={{marginTop:18}}>Let's protect what matters.</h2>
            <p>
              A free 15-minute call. No pressure, no jargon — just a real conversation about what coverage actually fits your life.
            </p>
            <div style={{display:'flex', gap:12, flexWrap:'wrap'}}>
              <a className="btn btn-primary btn-lg">Schedule a call <Icon.arrow/></a>
              <a className="btn btn-ghost btn-lg">Send an email</a>
            </div>
          </div>
          <div className="cta-photo">
            <image-slot id="cta-photo" shape="rect" placeholder="Warm family moment" style={{width:'100%', height:'100%'}}></image-slot>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Fix import in CTA.jsx (both Sparkle and DotGrid)**

Update top of `src/components/CTA.jsx`:

```jsx
import { Icon } from '../utils/icons';
import { DotGrid } from './shared/DotGrid';
import { Sparkle } from './shared/Sparkle';
```

- [ ] **Step 3: Create Footer.jsx**

Create `src/components/Footer.jsx`:

```jsx
import { AGENT_NAME, AGENT_FIRST, BRAND_SHORT } from '../utils/data';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand"><span className="mark">{AGENT_FIRST[0]}</span> {BRAND_SHORT} <span style={{fontStyle:'italic', color:'var(--ink-3)'}}>insurance</span></div>
            <p className="footer-blurb">Licensed life insurance advisor with ivari. Serving Canadian families across Ontario.</p>
            <div className="mono" style={{fontSize:11, color:'var(--ink-3)', marginTop:14, letterSpacing:'0.1em'}}>LICENSE #XXX-XXXX</div>
          </div>
          <div>
            <h4>Products</h4>
            <ul className="footer-links">
              <li><a>Term life</a></li>
              <li><a>Universal life</a></li>
              <li><a>Critical illness</a></li>
              <li><a>Simplified life</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul className="footer-links">
              <li><a>hello@lavoie.ca</a></li>
              <li><a>(XXX) XXX-XXXX</a></li>
              <li><a>Book a call ↗</a></li>
              <li><a>LinkedIn ↗</a></li>
            </ul>
          </div>
          <div>
            <h4>Quick callback</h4>
            <p style={{fontSize:14, color:'var(--ink-2)', margin:'0 0 14px'}}>Drop your details. I'll reach out within 24 hours.</p>
            <form className="footer-form" onSubmit={e => e.preventDefault()}>
              <input type="text" placeholder="Your name"/>
              <input type="text" placeholder="Email or phone"/>
              <button type="submit" className="btn btn-primary" style={{justifyContent:'center'}}>Request a callback</button>
            </form>
          </div>
        </div>
        <div className="footer-bot">
          <span>© 2026 {AGENT_NAME} Insurance · All rights reserved.</span>
          <span>
            <a>Privacy</a><a>Terms</a><a>Accessibility</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add src/components/CTA.jsx src/components/Footer.jsx
git commit -m "feat: create CTA and footer sections"
```

---

## Task 8: Create image-slot Custom Element

**Files:**
- Create: `src/image-slot.js`

- [ ] **Step 1: Create image-slot.js**

Create `src/image-slot.js`:

```js
class ImageSlot extends HTMLElement {
  connectedCallback() {
    const shape = this.getAttribute('shape') || 'rect';
    const placeholder = this.getAttribute('placeholder') || 'Image';
    
    // Create wrapper div
    const wrapper = document.createElement('div');
    wrapper.className = 'image-slot-wrapper';
    wrapper.style.cssText = `
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      background: var(--accent-soft);
      border-radius: inherit;
      color: var(--accent-deep);
      font-size: 14px;
      text-align: center;
      padding: 16px;
      box-sizing: border-box;
      font-weight: 500;
    `;
    wrapper.textContent = placeholder || '◆';
    
    // Apply shape-specific styling
    if (shape === 'circle') {
      wrapper.style.borderRadius = '50%';
    }
    
    this.appendChild(wrapper);
  }
}

customElements.define('image-slot', ImageSlot);
```

- [ ] **Step 2: Verify image-slot in index.html (already added)**

Check that `src/index.html` has this line (added in Task 2):
```html
<script src="/src/image-slot.js"></script>
```

- [ ] **Step 3: Test locally**

Run:
```bash
npm run dev
```

Navigate to `http://localhost:5173`. Expected: Page loads, all image-slot elements show purple placeholder boxes with text.

- [ ] **Step 4: Commit**

```bash
git add src/image-slot.js
git commit -m "feat: add image-slot custom element for placeholders"
```

---

## Task 9: Create App Root Component

**Files:**
- Create: `src/App.jsx`

- [ ] **Step 1: Create App.jsx with all sections**

Create `src/App.jsx`:

```jsx
import { useState, useEffect } from 'react';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Why } from './components/Why';
import { Products } from './components/Products';
import { Social } from './components/Social';
import { Steps } from './components/Steps';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('site-theme') || 'light'; }
    catch { return 'light'; }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('site-theme', theme); } catch {}
  }, [theme]);

  const toggle = () => setTheme(t => t === 'light' ? 'dark' : 'light');

  return (
    <>
      <Nav theme={theme} onToggleTheme={toggle}/>
      <Hero/>
      <Why/>
      <Products/>
      <Social/>
      <Steps/>
      <CTA/>
      <Footer/>
    </>
  );
}

export default App;
```

- [ ] **Step 2: Start dev server and test all sections render**

Run:
```bash
npm run dev
```

Navigate to `http://localhost:5173`.

Expected:
- Nav bar visible at top with brand logo and theme toggle
- Hero section with title "Peace of mind, built on trust"
- Why section with 4 cards
- Products section with 4 cards (Term, Universal, Critical, Simplified)
- Social section with testimonials and stats
- Steps section with 3 numbered steps
- CTA section with call-to-action
- Footer with brand and links
- No console errors

- [ ] **Step 3: Test theme toggle**

Click sun/moon icon in nav. Expected: Page switches to dark mode, switches back to light on click. Background color and text color change. localStorage persists across page reload.

- [ ] **Step 4: Test responsive breakpoints**

Use browser DevTools to test at:
- 375px (mobile): all sections stack vertically, nav links hidden
- 768px (tablet): 2-column layouts appear
- 1024px (laptop): full grid layouts visible
- 1440px (desktop): full width

Expected: No horizontal scroll, all text readable, images scale proportionally.

- [ ] **Step 5: Commit**

```bash
git add src/App.jsx
git commit -m "feat: create App root component with full page layout"
```

---

## Task 10: Build for Production & Verify

**Files:**
- Verify: `dist/` output
- Verify: `.gitignore` ignores build artifacts

- [ ] **Step 1: Update .gitignore if needed**

Verify `dist/` and `node_modules/` are in `.gitignore`:

```
dist
node_modules
.env.local
.env.*.local
```

- [ ] **Step 2: Build production bundle**

Run:
```bash
npm run build
```

Expected: Output shows:
```
✓ 123 modules transformed.
dist/index.html                   4.50 kB │ gzip: 1.50 kB
dist/assets/index-ABC.js          45.2 kB │ gzip: 12.1 kB
```

No errors. `dist/` folder created.

- [ ] **Step 3: Preview production build locally**

Run:
```bash
npm run preview
```

Navigate to URL shown (usually `http://localhost:4173`).

Expected: Page looks identical to dev version. All sections visible, theme toggle works, responsive breakpoints work.

- [ ] **Step 4: Verify no console errors**

Open DevTools Console. Expected: No errors, no warnings related to missing components or undefined values.

- [ ] **Step 5: Stop servers and commit**

```bash
git add package.json vite.config.js
git commit -m "feat: verify production build ready for Vercel"
```

---

## Task 11: Final QA & Documentation

**Files:**
- Create: `README.md` (update existing)

- [ ] **Step 1: Update README.md with setup instructions**

Replace entire `/Users/ramchawla/Desktop/Portfolio/Insurance-Portfolio/README.md`:

```markdown
# Lavoie Insurance Site

A lightweight React + Vite marketing site for Renée Lavoie Insurance.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173` to see the site.

## Project Structure

- `src/components/` — Page sections (Nav, Hero, Why, Products, Social, Steps, CTA, Footer)
- `src/components/shared/` — Reusable components (ThemeToggle, Squiggle, Sparkle, DotGrid)
- `src/styles/index.css` — CSS with lilac color palette and light/dark theme
- `src/utils/data.js` — Content constants (WHY, PRODUCTS, TESTIMONIALS, STEPS)
- `src/utils/icons.js` — SVG icon definitions
- `src/image-slot.js` — Custom HTML element for image placeholders
- `vite.config.js` — Vite configuration (zero-config React)

## Features

- ✓ Light/dark theme toggle (persisted in localStorage)
- ✓ Responsive design (375px–1440px)
- ✓ Fast dev server with HMR (Vite)
- ✓ Production-ready build (`npm run build`)
- ✓ Image placeholders via custom `<image-slot>` element

## Customize

### Colors & Typography
Edit `src/styles/index.css`:
- CSS variables at top (`:root` and `[data-theme="dark"]`)
- Font families: Instrument Serif, Manrope, JetBrains Mono

### Content
Edit `src/utils/data.js`:
- `AGENT_NAME`, `BRAND_SHORT`
- `WHY`, `PRODUCTS`, `TESTIMONIALS`, `STEPS` arrays

### Images
Replace `<image-slot>` tags with `<img>` tags pointing to your images:

```jsx
// Before:
<image-slot id="hero-main" shape="rect" placeholder="..."></image-slot>

// After:
<img src="/path/to/image.jpg" alt="Hero family photo" />
```

## Deploy to Vercel

1. Build locally:
   ```bash
   npm run build
   ```

2. Upload `dist/` folder to Vercel (drag-and-drop or git push).

3. (Optional) Connect GitHub repo for auto-deploy on push.

---

**Built with:** React 18, Vite, CSS Variables  
**Design:** Lilac palette, serif + sans-serif typography  
**License:** All rights reserved
```

- [ ] **Step 2: Verify all files exist**

Run:
```bash
find src -type f | sort
```

Expected: All component files, utilities, CSS, and image-slot.js present. No missing files.

- [ ] **Step 3: Run final dev test**

```bash
npm run dev
```

Expected:
- Server starts instantly
- Page loads in browser
- All sections visible
- No errors in console
- Theme toggle works
- Responsive design works

- [ ] **Step 4: Final commit**

```bash
git add README.md
git commit -m "docs: add setup and deployment instructions"
```

- [ ] **Step 5: View git log**

Run:
```bash
git log --oneline | head -15
```

Expected: Clean commit history showing each feature added incrementally.

---

## Self-Review Checklist

**Spec Coverage:**
- ✓ Vite setup (`Task 1`)
- ✓ CSS & theme system (`Task 2`)
- ✓ Components split from monolithic file (`Tasks 4–7`)
- ✓ image-slot custom element (`Task 8`)
- ✓ Theme toggle (light/dark) (`Task 9`)
- ✓ Responsive design verified (`Task 10`)
- ✓ Production build ready (`Task 10`)
- ✓ Documentation & deployment (`Task 11`)

**Placeholder Check:**
- ✓ All code blocks complete (no "TBD" or "implement later")
- ✓ Exact file paths provided
- ✓ Exact npm commands shown
- ✓ Expected outputs described
- ✓ No "similar to Task N" references

**Type/Function Consistency:**
- ✓ `Icon` imported from `src/utils/icons.js` everywhere
- ✓ Data constants imported from `src/utils/data.js`
- ✓ Component props consistent (e.g., `theme`, `onToggle` in ThemeToggle)
- ✓ CSS class names match styles.css (e.g., `.hero-grid`, `.product-card`)

**No Gaps:**
- ✓ All 8 page sections implemented (Nav, Hero, Why, Products, Social, Steps, CTA, Footer)
- ✓ All shared components created (ThemeToggle, Squiggle, Sparkle, DotGrid)
- ✓ Theme persistence works (localStorage)
- ✓ Responsive breakpoints covered

---

## Execution Ready

**Total Steps:** 45 sub-steps across 11 tasks  
**Estimated Time:** 30–45 minutes (including testing)  
**Commits:** 11 (one per task, clean history)  
**Output:** Runnable `npm run dev` + production `dist/` ready for Vercel
```

