# INGART Beauty – PMU & Aesthetics · website

Static site (plain HTML / CSS / JS, no build step). Hosted on GitHub + Netlify.

## Structure

```
site/
├── index.html        # one-page site, Hungarian (EN planned)
├── css/style.css     # design system + layout
├── css/theme.css     # final "Mokka" colour weighting per section
├── CLAUDE.md         # editing guide for Claude / the owner
├── 404.html
├── js/main.js        # nav, reveal animations, counters, FAQ
├── images/           # photos (currently Instagram-resolution previews)
├── netlify.toml      # publish dir + cache headers
└── README.md
```

## Brand

| Token      | Hex       | Use                               |
|------------|-----------|-----------------------------------|
| Black      | `#171717` | text, dark sections, buttons      |
| Champagne  | `#E8DED1` | alternating section background    |
| Ivory      | `#F7F4EF` | page background                   |
| Soft Gold  | `#B39A7A` | accents, eyebrow lines, script    |

Fonts (Google Fonts): Cormorant Garamond (headings), Jost (body), Pinyon Script (accents).

## Deploy

1. Push this folder (or the whole repo with `site/` as publish directory) to GitHub.
2. In Netlify: *Add new site → Import from Git*, pick the repo.
   - Build command: *(empty)*
   - Publish directory: `site` (or `.` if the repo root is this folder)
3. Add the custom domain in Netlify → Domain settings.

Local preview:

```bash
cd site && python3 -m http.server 8080
```

## Open items (content)

- High-resolution photos (hero, founder, team portraits, before/after) – current images are 640px Instagram previews.
- Team: copy brief lists Niki + Zsuzsi, concept brief lists Niki + Noémi, Fresha shows Noémi + Nikolett. All three are on the page as placeholders; confirm final roster + portraits.
- Stats: concept brief says 4000+ treatments, copy brief says 3000+. Page uses 4000+.
- Before/after: brief asks for the top-3 works by filename; page uses three Instagram posts as placeholders.
- English version, GDPR / Adatkezelési tájékoztató page, Impresszum.
- Google reviews widget (currently Fresha 5.0 / 78 reviews is shown statically).
