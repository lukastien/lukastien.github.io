# lukastien.github.io

Personal portfolio for **Lukas Tien** — UC Berkeley student studying Statistics and Economics.

Live site: [https://lukastien.github.io](https://lukastien.github.io)

## Run locally

```bash
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## Deploy to GitHub Pages

Push to `main`. **Settings → Pages → Source → Deploy from branch → `main` / root**.

## Site structure

- `index.html` — two-column homepage: identity sidebar, About, Projects, Experience
- `styles.css` — shared design tokens and homepage layout
- `script.js` — section highlighting, project filters, expandable details, case-study mobile nav
- `case-study.css` / `case-study.js` — case-study styles and screenshot lightbox
- `projects/<slug>/index.html` — one case-study page per project
- `assets/` — favicon, resume PDF, and project images

## Editing

| What | Where |
|------|--------|
| Bio, nav, social links | `index.html` sidebar |
| Projects | `#projects` in `index.html` — copy a `.project-card` |
| Work experience | `#experience` in `index.html` |
| Resume file | `assets/Lukas_Tien_Resume.pdf` |
| Colors / type | `styles.css` `:root` |
| Case studies | `projects/<slug>/index.html` |
