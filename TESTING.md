# Testing report (14 Dec 2026)
Environment: headless Chromium 158 (Playwright 1.63) on Linux, software rendering. Tested the **built single-file HTML opened via file://** from a bare folder containing only that file.

## Visual (screenshots inspected at 390, 820, 1440 px)
- Every section reviewed at each width. Problems found and fixed: stamp covering hero copy; hero taller than viewport; "good company." highlight breaking over two lines; address line orphan ("81 St"); mobile menu panel sitting 47px inside the viewport and covering page content; menu panel blending into page; header glass too transparent over dark sections.
- Final state: no horizontal overflow (scrollWidth = innerWidth at all three widths), no clipped text or broken images seen.
- Tablet (820 px) is a stacked single-column layout; it is clean but less distinctive than desktop/mobile.

## Functional
| Check | Result |
|---|---|
| Desktop nav links (4) scroll to section, set hash, move focus | Pass |
| Section lands directly under fixed header (76 px desktop / 58 px mobile) | Pass after fix |
| Mobile menu opens (aria-expanded true), choosing "Find us" closes it and scrolls | Pass |
| Menu tabs: click, ArrowDown, correct panel and aria-selected | Pass |
| All 10 images decode (naturalWidth > 0) | Pass |
| External links open in new tab with rel noopener; tel: links present | Pass |
| Console errors / page errors / failed requests, all 3 widths | None |
| Network requests other than file:/data: on load | None |
| Keyboard: skip link first; closed mobile menu links not tabbable | Pass |
| Reduced motion: Lenis off, no hidden reveals, no clip-path | Pass |

## Accessibility (axe-core 4.14, WCAG 2.0/2.1/2.2 A+AA + best-practice)
- First run found 2 real issues (aria-label on plain spans from the official SplitText; focusable links inside the aria-hidden mobile panel). Both fixed in app code without editing the React Bits files. Re-run: **0 violations** desktop and mobile.
- axe could not auto-evaluate colour contrast over gradients (99 "incomplete" nodes). I computed the main pairs by hand: ink on paper 15.9:1, cream on ink 16.5:1, tahini on ink 13.7:1, saffron on ink 9.3:1, cream on plum 12.6:1, saffron on plum 7.1:1, pickle-deep on paper 6.0:1, pickle-deep on tahini 5.1:1. Lowest is cream on pink at 4.42:1, used only for 100px+ display text.
- Touch targets: no interactive element under 44 px tall at 390 px.

## Performance
- Scrolling the full page: ~60 fps average, 95th-percentile frame 16.8 ms, zero frames slower than 41.7 ms (the 24 fps floor), desktop and mobile viewport. Load event ~150 ms from disk.
- Single file 2.26 MB (≈1.4 MB gzipped), mostly base64 photos (~850 KB source) and fonts (~400 KB).

## NOT tested / limitations
- Real iPhone/Android hardware, Safari/WebKit and Firefox (only Chromium run). Safari backdrop-filter and `svh` behaviour are unverified.
- Physical screen readers (VoiceOver, NVDA, TalkBack) – only automated axe checks.
- Frame rates on low-end phones; measured on software-rendered desktop Chromium.
- Real-world Lenis feel with trackpads/touch momentum.
- `og-image.jpg` is a separate file; link previews need it hosted at an absolute URL.
