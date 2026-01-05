# Sehat Saathi Frontend

## Structure
- `public/index.html`: Main entry HTML for mobile-first React app
- `public/styles.css`: Global CSS (mobile optimized)
- `src/main.jsx`: React entry/bootstrapping (to be split into components soon)

## Get Started
1. Install dependencies: `npm install`
2. Run dev server: `npm run dev` or `npx vite` (if using Vite)
3. Access app at http://localhost:5173

---
All main logic is being moved into React components. The huge `main.jsx` will be broken down into `/components` and `/pages` soon. Static assets live under `public`.
