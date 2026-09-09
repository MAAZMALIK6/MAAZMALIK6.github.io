# maazmalik6.github.io

Personal site for Muhammad Maaz — AI & workflow automation engineer.

Static, no build step. Served straight from this repo by GitHub Pages.

```
index.html     markup + all copy
styles.css     design tokens and layout
main.js        scroll reveal, card tilt, three.js pipeline background
assets/        portrait, workflow screenshots, resume PDF
```

## Editing

Content lives directly in `index.html` — work cards are `<article class="card">` blocks,
metrics are `.metric` blocks. Colors, type and spacing are CSS variables at the top of
`styles.css`.

`main.js` loads three.js r170 from jsDelivr as an ES module; there is nothing to install.

## Local preview

Any static server works, e.g.:

```bash
python -m http.server 4321
```

Then open http://localhost:4321. Opening `index.html` as a `file://` URL will not work —
the ES module import needs http.

## Deploy

Push to `main`. GitHub Pages (Settings → Pages → Deploy from a branch → `main` / `root`)
publishes to https://maazmalik6.github.io.
