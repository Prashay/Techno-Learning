# Techno Learning

A static, self-contained computer science and software engineering learning hub with structured tracks, guided paths, and detailed interactive lessons.

## Features

- **Learning Home (`learning.html`)** — Browse all core CS and engineering tracks with instant search and filtering.
- **Learning Paths (`learning-paths.html`)** — Curated step-by-step roadmaps across topics.
- **Track Reader (`learning-track.html`)** — Full lesson set, code examples, explanations, and practice stored locally in `data/learning-content/`.
- **Light / Dark theme & skins** persisted in `localStorage`.

## Project Structure

```text
Techno-Learning/
├── index.html                  # Redirects to learning.html
├── learning.html               # Learning mode home
├── learning-paths.html         # Structured learning paths
├── learning-track.html         # Interactive track & lesson viewer
├── css/                        # Stylesheets (techno, learning, skins)
├── js/                         # Client-side scripts (techno, learning, learning-courses, learning-nav, learning-paths, learning-track)
├── data/
│   ├── learning-lessons.js
│   ├── learning-lessons.json
│   └── learning-content/       # 40 topic lesson modules
├── images/                     # Brand favicon.svg (#10b981 Emerald), icons, site.webmanifest
└── .github/workflows/deploy.yml
```

## Run Locally

Serve the folder with any static HTTP server:

```bash
# Python 3
python -m http.server 8000

# or Node.js
npx serve .
```

Then open `http://localhost:8000` (automatically redirects to `learning.html`).

## Deployment (GitHub Pages)

This repository includes `.github/workflows/deploy.yml` configured to deploy on every push to `main` or `master`:

1. Push this folder as its own GitHub repository.
2. Go to **Settings → Pages → Build and deployment**.
3. Set **Source** to **GitHub Actions**.
4. Push to `main` or `master` to trigger the deployment and get the live URL.
