# Subikshan — Portfolio

React + Vite portfolio, styled after the Kai Framer template (light theme, Instrument Serif + BDO Grotesk, orange accent).

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

Deploy: push to the existing Vercel project. `vercel.json` already rewrites routes such as `/about` and `/work/stick` to the SPA.

## Editing content

All text, films, links, FAQs and credits are in **`src/data.js`**. You shouldn't need to touch the components.

- **Add a film:** add an object to `projects` (it shows up in the home index and gets its own `/work/<slug>` page). Put the poster in `public/images/`.
- **YouTube embed:** set `youtube: '<video id>'` on a project.
- **Portrait:** save the photo as `public/images/portrait.jpg`. Until then, the About page shows the Stick poster.
- **Carousel:** the `carousel` array controls the tilted poster strip.

## Structure

```
src/
  data.js               content
  styles.css            all styling (tokens at the top)
  components/
    motion.jsx          reveal / split-text / fit-text / rolling-label helpers
    Loader.jsx          preloader (shown once per session; Esc or click skips it)
    Nav.jsx             floating pill nav + mobile menu
    Hero.jsx            name wordmark + intro + facts
    PosterCarousel.jsx  wave-motion poster strip
    Expertise.jsx  WorkIndex.jsx  Banners.jsx  Faq.jsx  Footer.jsx
  pages/  Home.jsx  About.jsx  Project.jsx
```
