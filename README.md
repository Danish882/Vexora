# Vexora Digital Technologies - Website

React 18 + Vite + Tailwind CSS v4 + Framer Motion + React Router + React Leaflet.

## Setup
```bash
npm install
cp .env.example .env     # then add your Web3Forms key
npm run dev              # http://localhost:5173
npm run build            # production build in /dist
```

## Where to change things
| What | File |
|---|---|
| Company name, texts, contact details, map coordinates, social links, stats | `src/data/siteConfig.js` |
| Services (Home shows the first 3, Services page shows all) | `src/data/services.js` |
| About timeline | `src/data/timeline.js` |
| Logo | `public/images/logo.png` |
| Service images (optional) | `public/images/services/web.png, app.png, marketing.png, content.png` |

Everything marked `TODO` in `siteConfig.js` is example data from the design and must be replaced with real data.

## Contact form (Web3Forms)
1. Get a free key at https://web3forms.com
2. Put it in `.env` as `VITE_WEB3FORMS_KEY=your_key`
3. On Vercel add the same variable in Project Settings > Environment Variables.

## Deploy on Vercel
1. Push the project to GitHub.
2. Vercel > Add New Project > import the repo (framework: Vite).
3. Add `VITE_WEB3FORMS_KEY`, click Deploy. (`vercel.json` already handles page refresh on /about etc.)
