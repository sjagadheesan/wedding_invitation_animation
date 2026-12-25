# K. Teyashree & S. Balakrishnan — Royal Cinematic Wedding Invitation

A mobile-first, animated Indian wedding invitation website built with React, Vite, TypeScript, Tailwind CSS, and Framer Motion, featuring a 7-scene royal storybook sequence, live IST countdown, traditional Tamil Nadu Nadaswaram & Thavil instrumental music, Google Maps venue link, and WhatsApp/Web Share integration.

---

## Wedding Details (Centralized Configuration)

All names, parents' details, event dates, reception data, wording, and scene timings live in a single file:

- [`src/config/weddingConfig.ts`](src/config/weddingConfig.ts)

### Updating Reception Details

The original invitation card does not specify separate reception details. Currently, `weddingConfig.reception` mirrors the wedding ceremony schedule with `provisional: true`. Once confirmed:

1. Open `src/config/weddingConfig.ts`.
2. Update `reception.date`, `reception.time`, `reception.venue`, and `reception.location`.
3. Set `reception.provisional = false`.
4. Commit and push to `main` to redeploy automatically.

---

## Local Development

### Prerequisites

- Node.js 20+ and npm 10+

### Installation & Run

```bash
npm install
npm run dev
```

### Typecheck & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Asset Notes

- Custom illustrations are stored in `src/assets/illustrations/` (`palace-doors.jpg`, `ganesha-lotus.jpg`, `royal-arch-scroll.jpg`, `couple-wedding-base.jpg`, `couple-portrait.jpg`, `wedding-ceremony.jpg`, `reception-couple-stage.jpg`).
- Scene 6 (Grand Reception) pairs `reception-couple-stage.jpg` (the consistent illustrated bride in pastel pink lehenga and groom in dark royal-blue sherwani) with layered GSAP/Framer Motion crystal chandeliers, hanging floral garlands, twinkling fairy lights, and floating petals.
- Scene 7 (Family Portrait & Closing) uses a layered custom SVG family composition under a floral canopy with fairy lights. If you wish to swap in a custom painted family portrait later, place it in `src/assets/illustrations/` and update `FamilyClosingScene.tsx`.
- Traditional Tamil Nadu instrumental Nadaswaram & Thavil audio is at `public/audio/tamil-wedding-nadaswaram.wav`.

---

## GitHub Pages Deployment

This project is pre-configured with `base: './'` in `vite.config.ts` and an automatic deployment workflow at `.github/workflows/deploy.yml`.

### Repository Setup & Publishing

1. Initialize a Git repository and push to GitHub on the `main` branch:
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Add royal cinematic wedding invitation website"
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` will automatically run `npm ci && npm run build` and deploy `dist/` to GitHub Pages.
