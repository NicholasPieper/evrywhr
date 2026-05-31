# Deploy EVRYWHR to the existing `gede-website` repo — guide for Claude Code

**Goal:** replace the current contents of the GitHub Pages repo
`nicholaspieper/gede-website` (served at
https://nicholaspieper.github.io/gede-website/) with this new EVRYWHR site,
then commit and push so GitHub Pages publishes it.

This site is **static** — the JSX compiles in the browser via Babel, so there is
**no build step**. You are copying files in, not compiling anything.

---

## Paste this prompt into Claude Code

> I have a local clone of my GitHub Pages repo `gede-website` (published at
> nicholaspieper.github.io/gede-website). I have a folder `evrywhr-site/` that
> contains a complete new static site that should REPLACE the current site.
>
> Please:
> 1. Show me the current files in the repo so we can see what's there.
> 2. Remove the old site files (the previous index.html and its assets/scripts/
>    styles), but DO NOT touch the `.git` folder, and keep the repo's existing
>    `LICENSE` if present. If a custom-domain `CNAME` file exists, keep it.
> 3. Copy everything from `evrywhr-site/` into the repo root — that's
>    `index.html`, all the `.js` and `.jsx` files, the `assets/` folder, and the
>    hidden `.nojekyll` file (this one is important — it tells GitHub Pages to
>    serve the `.jsx` files untouched).
> 4. Confirm `index.html` is at the repo root (GitHub Pages serves it as the
>    landing page).
> 5. Commit with a clear message and push to the branch GitHub Pages publishes
>    from (check Settings → Pages if unsure; it's usually `main`, root).
> 6. Tell me the live URL and remind me it can take ~1 minute to update.

---

## Things to get right (notes for Claude Code)

- **Relative paths already work.** Every reference in the site is relative
  (`data.js`, `app.jsx`, `assets/hero-wave.jpg`), so it runs correctly under the
  `/gede-website/` subpath with no `<base>` tag or path edits.
- **Keep `.nojekyll`.** Without it, GitHub's Jekyll processing can interfere with
  how files are served. It must end up in the repo root.
- **Don't delete `.git`, `CNAME` (if any), or `LICENSE`.** Replace only the old
  website files.
- **No `npm install`, no bundler.** React, Babel, and Google Fonts load from CDNs
  at runtime. Hosting the files as-is is the whole deploy.
- **Cache busting.** The script tags in `index.html` carry `?v=` numbers. If you
  later edit a file and the change doesn't appear, bump its `?v=` number in
  `index.html` to force browsers to refetch.

## File manifest (what should be in the repo root after deploy)

```
index.html
data.js
data-ext.js
tweaks-panel.jsx
ui.jsx
lore-icons.jsx
lore.jsx
projects.jsx
work.jsx
shop.jsx
dispatches.jsx
app.jsx
assets/hero-wave.jpg
.nojekyll
```

(Plus whatever you intentionally kept: `.git/`, `CNAME`, `LICENSE`, `README.md`.)

## Quick local check before pushing (optional)

From inside the repo folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/index.html
```

The lore map, the photo hero, the Tweaks panel, and all five pages should load.
A console notice "You are using the in-browser Babel transformer…" is expected
and harmless.
