# Youssef — Portfolio

Personal portfolio website. Web Designer & Developer, based in Egypt, working worldwide.

Live: https://yosiftrr.github.io/yosiftrr-portofolio/

## Stack

- HTML, CSS and JavaScript — no build step, no framework
- GSAP + ScrollTrigger for animation, vendored in `libs/` (no CDN)
- Archivo Black + Inter, served locally from `fonts/`
- Contact form opens WhatsApp with a prefilled message — no backend

## Structure

```
index.html      page markup, meta and Open Graph tags
css/style.css   all styles, grouped by section
js/main.js      entrance, scroll reveals, parallax, form handling
assets/         images (webp, plus the share image)
fonts/          local font files
libs/           GSAP + ScrollTrigger
favicon.svg     Y. mark
```

## Run locally

Open `index.html` in a browser, or use VS Code Live Server.

## Deploy

Push to `main` — GitHub Pages serves the repo root and the live
site updates on its own after about a minute.
