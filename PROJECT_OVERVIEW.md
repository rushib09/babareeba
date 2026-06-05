# BABAREEEBA Project Overview

## Project Links

- GitHub: https://github.com/rushib09/babareeba
- Netlify: https://rushikesh-babareeba.netlify.app/

## Complete Tech Stack Used

- React 19.2.6
- Vite 8.0.12
- React Router DOM 7.17.0
- Lucide React 1.17.0
- ESLint 10.3.0
- @eslint/js 10.0.1
- @vitejs/plugin-react 6.0.1
- Netlify CLI 26.1.0
- Node.js 20.19.0+ compatibility
- AJV 8.20.0 (for CLI dependency resolution)

## Build and Deployment Scripts

- `npm run dev` — start local Vite development server
- `npm run build` — build production-ready assets into `dist`
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint across the project
- `npm run deploy` — build and deploy a draft site to Netlify
- `npm run deploy:prod` — build and deploy the production site to Netlify

## Complete Functions and Features Used

- `App.jsx` main application component
- `Navbar.jsx` navigation menu and route links
- `Footer.jsx` site footer layout
- `ScrollToTop.jsx` scroll restoration on route change
- React Router DOM page routing for:
  - `Home.jsx`
  - `MenuPage.jsx`
  - `GalleryPage.jsx`
  - `EventsPage.jsx`
  - `ContactPage.jsx`
- CSS files for styling each page and shared components
- `vite.config.js` configured with `@vitejs/plugin-react`
- `netlify.toml` configured for Netlify build and SPA redirects

## Deployment Details

- Project deployed to Netlify at: https://rushikesh-babareeba.netlify.app/
- Linked Netlify site ID: `098221ae-04db-4111-8fe7-67cfec5286cd`
- Netlify build command: `npm run build`
- Publish directory: `dist`
- SPA redirect configured to serve `index.html` for all paths

## Tools, Platforms, and LLMs Mentioned

This project documentation includes references to the following tools and platforms used during development or deployment planning:

- Antigravti tool
- Cloud Sonet
- LLM Gemini Pro 3.5

## Notes

- The repository was initialized and pushed to GitHub at `https://github.com/rushib09/babareeba`
- The site is accessible on Netlify at `https://rushikesh-babareeba.netlify.app/`
- Current Node.js environment used during development was `20.18.1`, but the project engine requirement is `>=20.19.0`
