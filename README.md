# SONORA S1

A responsive wireless headphone landing page built with React, Vite, Tailwind CSS, Framer Motion, Lenis and GSAP. A small server middleware verifies sign-ins.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Set `SONORA_USERNAME` and `SONORA_PASSWORD` in `.env.local` before starting the server. This workspace already has the requested credentials configured. For a new setup, copy `.env.example` to `.env.local` and fill in the values. The file is excluded from version control. Restart Vite after changing it.

Open the local URL printed by Vite.

To use the current development address:

```sh
npm run dev -- --host 0.0.0.0 --port 5188 --strictPort
```

Open http://localhost:5188/ or the network address printed by Vite.

Sign-in uses an HTTP-only, SameSite session cookie with an eight-hour expiry. Sessions are cleared when the server restarts. Login attempts are rate-limited. Use HTTPS and set `SONORA_SECURE_COOKIE=true` for any deployment beyond a trusted local network. The supplied short password is weak and should be changed before public use.

## Production build

```sh
npm run build
npm run preview
```

The production files are written to `dist/`.

## Project structure

- `src/App.jsx` contains the page sections, navigation and local finish selection.
- `src/main.jsx` mounts the React application.
- `src/styles.css` contains the Tailwind theme, responsive styling and motion styles.
- `src/useExperienceMotion.js` coordinates Lenis with the GSAP ticker and ScrollTrigger.
- `public/images/` contains the optimized product renders and earcup detail image.

The product specifications are static concept data. The finish dial updates both product views using local React state. Drag the dial, use its previous and next buttons, or focus it and use the arrow keys. The two-row desktop header stays visible while scrolling. On small screens, the brand header stays at the top and a fixed navigation bar sits at the bottom. Product visuals are rendered images; the project does not include a 3D model. Motion respects the device's reduced-motion preference.

Lenis smooths wheel and section-link scrolling. GSAP handles the hero entrance, section reveals and subtle image parallax. Touch scrolling stays native. Reduced-motion mode disables these effects.

## Layout verification

The page was inspected in Chromium at 1440px, 768px and 375px. Screenshots of the viewport and full page are in `output/playwright/`. Checks confirmed no horizontal page overflow, missing anchor targets or failed image loads. Mobile navigation, keyboard dismissal, finish selection and reduced-motion behavior were also checked.
