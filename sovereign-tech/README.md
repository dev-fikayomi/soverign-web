# Sovereign Tech & Innovations — Website

A pixel-faithful recreation of the Sovereign Tech multi-page site, built with
**React + TypeScript + Vite + Tailwind CSS**.

## Pages
| Route            | Page          |
|------------------|---------------|
| `/`              | Home / Landing |
| `/who-we-are`    | Who We Are     |
| `/what-we-do`    | What We Do     |
| `/our-products`  | Our Products   |
| `/contact`       | Contact Us     |
| `/thank-you`     | Thank You      |

## Run locally
```bash
npm install
npm run dev
```
Then open the URL Vite prints (default http://localhost:5173).

## Build for production
```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build
```

## Deploy
The build output in `/dist` is fully static. Deploy to Vercel, Netlify,
Cloudflare Pages, GitHub Pages, etc.

> SPA routing note: configure your host to rewrite all routes to `index.html`
> (Netlify: `/* /index.html 200`; Vercel auto-handles this).

## Notes
- Fonts: Sora (display) + Plus Jakarta Sans (body), loaded via Google Fonts.
- Brand colors live in `tailwind.config.js` under `theme.extend.colors`.
- Product screenshots / team photos in the original mockups are represented
  with styled placeholders. Drop your real images into `/public` and swap the
  placeholder blocks (search for `bg-gradient-to-br from-navy` / `TeamPhoto`).
- The contact form routes to `/thank-you` on submit — wire `submit()` in
  `src/pages/ContactUs.tsx` to your email/back-end service.
