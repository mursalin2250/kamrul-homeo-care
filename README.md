# CareNova React

Migration of the CareNova Webflow template to React.

## Stack
- React 19.3
- Vite 8.4
- Tailwind CSS 4 (`@tailwindcss/vite`)
- React Router 8
- GSAP 3.15 + `@gsap/react` + ScrollTrigger

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

```bash
npm run build
npm run preview
```

## Routes
- `/` — Home
- `/about` — About
- `/blogs` — Blogs
- `/contact` — Contact
- `/style-guide` — Style Guide

Missing Webflow pages (services, pricing, blog details, etc.) are intentionally not implemented.

## Notes
- Original Webflow CSS is loaded from `/public/assets/css/carenova.webflow.css` with local asset paths.
- Onest font is self-hosted.
- Forms keep structure and validation; submission does **not** fake success (no Webflow backend).
- License / “Powered by Webflow” text removed from footer.
