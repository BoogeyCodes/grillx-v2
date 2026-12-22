# GRILLX by AW (v2)

Website for **GRILLX by AW**, a flame-grill restaurant at 83-Commercial, Rose Block,
Park View City, Lahore. Open daily till 3 AM.

**Live:** https://boogeycodes.github.io/grillx-v2/

## What's in it

- **Landing page with a rotating marble table.** Eight signature dishes turn on a
  lazy-susan. The dish in front is "served": ingredients burst out, steam rises,
  the screen takes on that dish's colour and its name rises huge behind the table.
  It turns by itself; drag it, click a plate, or use the arrows and keys.
- **A page for every menu section** (burgers, pizza, steaks, wraps, wings…), each
  with its own entrance animation and its own spinning table of that section's dishes.
- **Full menu** with search, plus a **Visit** page with the map and opening hours.
- **Ordering:** add extras and notes, review the cart, then send the order on WhatsApp.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
```

GitHub Pages deploys automatically on every push to `main`
(`.github/workflows/deploy.yml`, built with `VITE_BASE_PATH=/grillx-v2/`).

## Stack

React 18, Vite 5, Tailwind CSS 3, GSAP (ScrollTrigger), Lenis smooth scrolling.
All menu content and prices live in `src/data/menu.js`.

Logo and restaurant photo are used with the owner's permission.
