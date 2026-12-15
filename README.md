# Arnav Dondapati — Portfolio

React + Vite + Tailwind CSS + Motion. Black / white / grey editorial design with
smooth scrolling, scroll-triggered text reveals, magnetic buttons, a custom cursor,
project detail pages and a mobile menu. Respects `prefers-reduced-motion`.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in /dist
npm run preview  # serve the production build locally
```

Deploy the `dist` folder to Vercel, Netlify, GitHub Pages or any static host.

## Make it yours

**Almost everything lives in one file: `src/data/content.js`.**
Anything in `[BRACKETS]` is a placeholder.

| What | Where |
| --- | --- |
| Name, role, intro, availability badge, email | `site` in `src/data/content.js` |
| Social links (GitHub / LinkedIn / Instagram) | `site.socials` — empty strings show as disabled items, never broken links |
| About text, college, year, goals | `about` |
| Stats counters | `about.stats` — `null` shows a dash; put a real number to get an animated counter |
| Skills | `skills` (only the technologies you listed) |
| Projects, links, thumbnails | `projects` — leave `github` / `demo` as `''` until you have them |
| Education, certifications, hackathons, workshops | `journey` |
| "What I do" list | `services` |

**Assets**

- Profile photo: add `public/images/profile.jpg`, then set `site.photo` to `'/images/profile.jpg'`
  (a 3:4 portrait works best).
- Project thumbnails: add files to `public/images/` and update each project's `image`
  (about 1600×1100 works well). The current ones are generated placeholders.
- Resume: replace `public/resume.pdf` with your real PDF.

**SEO** — in `index.html` update the `<title>`, description, Open Graph tags,
uncomment the canonical link and set your real URL. Add an `og:image` when you have one.

## Design tweaks

- Colours and fonts: `tailwind.config.js` (`ink`, `paper`, `mist`, `smoke`, `ash`).
- Fonts are self-hosted via `@fontsource` (Inter Tight, Instrument Serif, JetBrains Mono).
- Section order and background alternation: `src/App.jsx` and each file in `src/sections/`.

## Contact form

The form opens the visitor's email app with the message pre-filled (a `mailto:` link),
so it works with no backend. If you want messages delivered to an inbox without the
visitor's mail app, point the form's `onSubmit` in `src/sections/Contact.jsx` at a
service such as Formspree or Web3Forms.

## Structure

```
src/
  App.jsx              layout + tiny hash router (#/project/<slug>)
  data/content.js      all editable content
  sections/            Hero, About, Skills, Projects, ProjectPage, Journey, Services, Contact, Footer
  components/          Nav, Cursor, Reveal, Magnetic, Counter, Marquee, Button, ...
  hooks/ lib/          smooth scrolling (Lenis) helpers
public/                images, resume.pdf, favicon, robots.txt
```
