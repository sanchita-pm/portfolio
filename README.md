# Sanchita Mohanty: Product Manager Portfolio

This repository holds a static, single-page portfolio site that is hosted on GitHub Pages.

**Live site:** https://sanchita-pm.github.io/portfolio/ (once the repo is renamed to `portfolio`)

## Structure

```
index.html            Page content (hero, about, impact, case studies, experience, skills, education, contact)
assets/css/styles.css Styles: navy and gold theme, responsive layout
assets/js/main.js     Mobile menu, scroll reveal, animated counters, active nav link
.nojekyll             Tells GitHub Pages to serve the files as they are
```

The site has no build step and no dependencies.

## Preview locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Publish with GitHub Pages

1. Go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to *Deploy from a branch*.
3. Set **Branch** to `main` and the folder to `/ (root)`, then click **Save**.
4. Wait 1–2 minutes, then open the URL that the Pages settings show.

## Update the content

Edit the text in `index.html`. Each section starts with a comment such as `<!-- EXPERIENCE -->`.
