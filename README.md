# mohamed-portfolio

My personal portfolio site: a single static page with no build step, no framework and no template.

**Live:** https://portfolio-nine-omega-612eutiele.vercel.app *(Vercel)*

## What is in it

- `index.html` — the whole page: hero, selected work, about and timeline, skills, contact.
- `styles.css` — design tokens, layout, motion, RTL and responsive rules.
- `main.js` — sticky bar and scroll progress, scroll reveals, pointer glow on cards, and the English/Arabic switch.
- `assets/` — portrait, project screenshots (NEXORA, SignBridge) and the favicon.

## Run it locally

Any static server works:

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

## Notes

- English is the main language. The Arabic switch (top right, or `?lang=ar`) flips the page to right-to-left and swaps the copy; the choice is remembered in `localStorage`.
- Fonts are loaded from Google Fonts: Bricolage Grotesque, Instrument Sans, JetBrains Mono and Noto Kufi Arabic.
- Motion respects `prefers-reduced-motion`.
- Every project link points at a real repository or live site. There is no CV here because I have not written one yet.

Built by Mohamed Reda Khater.
