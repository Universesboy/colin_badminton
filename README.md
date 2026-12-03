# Colin Badminton

Source for [colinbadminton.com](https://colinbadminton.com): React 18 + React Router 7, built with Vite, deployed to GitHub Pages.

## Commands

- `npm start` — dev server at http://localhost:5173
- `npm run build` — production build into `build/`, then `scripts/route-pages.js` writes `highlights.html`, `training.html`, `achievements.html` and `contact.html` so inner pages load with HTTP 200 on Pages
- `npm run preview` — serve the built `build/` folder locally

Static files (images, videos, `CNAME`, `404.html`, `manifest.json`) live in `public/` and are copied as-is. The page shell is `index.html` at the repo root.

Merging to `main` runs the "Deploy static content to Pages" workflow, which publishes `build/`.
