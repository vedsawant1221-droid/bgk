# Baba Ganoush Kitchen – Jerusalem Falafel (website source)

Vite + React. Animation with GSAP, smooth scrolling with Lenis, icons from Lucide, and official React Bits components.

## Develop
```bash
npm install
npm run dev        # local dev server
npm run build      # production build -> dist/index.html (single self-contained file)
```
Requires Node 18+ (built and tested on Node 22).

## Where things live
- `src/data.js` – ALL business facts (address, phone, hours, menu, links). Edit here. Menu prices are `null`; set a price string and it appears automatically.
- `src/App.jsx` – sections and behaviour. `src/styles.css` – design system and layout.
- `src/components/reactbits/` – unmodified official React Bits files (JS + CSS variants) copied from github.com/DavidHDev/react-bits: SplitText, CircularText, ScrollVelocity, BounceCards, StaggeredMenu, Magnet. Licence: MIT + Commons Clause (see LICENSE.md there).
- `src/assets/` – fonts (Fraunces, Karla, Caveat Brush, latin subsets, SIL OFL) and optimised photos.
- `public/og-image.jpg` – social preview. Set `og:image` in `index.html` to its absolute URL once hosted.

## Single-file build
`vite-plugin-singlefile` inlines JS, CSS, fonts and images. Output has no CDN or network dependencies.
