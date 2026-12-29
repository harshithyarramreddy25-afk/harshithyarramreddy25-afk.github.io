# Learning notes — Portfolio site

## Run it

```bash
git clone https://github.com/harshithyarramreddy25-afk/harshithyarramreddy25-afk.github.io.git
cd harshithyarramreddy25-afk.github.io
python -m http.server 8000
# open http://localhost:8000
```

Pushing to `main` republishes https://harshithyarramreddy25-afk.github.io/
automatically via GitHub Pages (allow a minute or two, and hard-refresh
if CSS/JS look stale — asset links carry a `?v=` version for this reason).

## How it works

- `index.html` — semantic sections: hero, about, projects, skills, contact.
- `style.css` — dotted lavender background (`radial-gradient` dot pattern),
  pill-shaped sticky nav and buttons, circular photo with rotating dashed
  ring and dotted halo, floating badges, fade-up entrance, scroll-reveal
  transitions, responsive layout and `prefers-reduced-motion` support.
- `script.js` — typing animation (type → pause → delete → next phrase),
  footer year, and `IntersectionObserver` scroll-reveal.
- `profile.jpg` — portrait photo.

## Concepts to learn deeply

- CSS custom properties (`--violet`) for a consistent palette.
- Keyframe animations: `floaty`, `spin`, `drift`, `blink`, `fadeUp`.
- `background-clip: text` for gradient headline text.
- Grid layout for hero/projects and a single-column mobile breakpoint.
- Accessibility: alt text, aria labels, reduced-motion media query.

## Exercises

- Change the typing phrases in `script.js` and the palette in `:root`.
- Add a project card by copying an existing `<article class="card">`.
- Inspect the page in browser dev tools and toggle animations off.
