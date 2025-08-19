Sahaay – Collaborative Tech Platform

Overview
This is a Vite + React + TypeScript single-page app styled with Tailwind CSS. It showcases modules for FeedConnect, EmpowerBridge, EduBridge, and an Impact Dashboard. All data is currently static/mock for demo purposes.

Tech Stack
- Build: Vite, TypeScript, React 18
- Styling: Tailwind CSS
- Icons: lucide-react
- Linting: ESLint 9

Local Development
1. Install dependencies
   npm install
2. Run dev server
   npm run dev
3. Build for production
   npm run build
4. Preview production build
   npm run preview

Deployment
The app is a static site. You can deploy the contents of the `dist` folder to any static host. Common options:

Vercel (recommended)
- Zero-config:
  - Push the repo to GitHub/GitLab, import into Vercel
  - Framework preset: Vite
  - Build command: npm run build
  - Output directory: dist
- Alternatively, use the included `vercel.json` (already configured).

Netlify
- One-click setup:
  - Build command: npm run build
  - Publish directory: dist
- SPA fallback is configured via `netlify.toml`.

GitHub Pages
- This project sets Vite base to a relative path so it works under a subpath.
- Steps:
  1) Build: npm run build
  2) Publish the contents of the `dist` folder to the `gh-pages` branch (use your preferred method)
  3) Enable GitHub Pages for that branch in your repository settings

Notes
- Routing: The app uses local state for section switching; no router is required.
- Backend: Forms and data are UI-only. Replace mock data and wire up APIs as needed.
- Tailwind: Already configured; css is imported in `src/main.tsx` via `src/index.css`.
