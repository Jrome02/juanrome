# juanrome.com

Personal site of Juan Camilo Rodríguez. Plain HTML/CSS/JS, no build step.

- `index.html` – home: portrait + `introduction.py` editor that "runs" on load and on **Run**.
- `assets/site.css`, `assets/site.js` – styles and the run replay.
- `assets/img/` – portrait, resized to WebP and JPG (560 and 960 px wide).
- `assets/fonts/` – self-hosted Schibsted Grotesk and Victor Mono (SIL Open Font License 1.1).

Deploy (on the mini PC): `deploy-site juanrome`, which publishes `HEAD` to `/srv/sites/juanrome/public`.

## Branches and checks

`feature/*` → PR to `dev` → `qa` (private preview) → `main` (juanrome.com).
Every PR and push to those branches runs `.github/workflows/checks.yml` on GitHub-hosted runners:
gitleaks, a CSP guard (no inline JavaScript outside `.github/csp-inline-hashes.txt`), html-validate,
an internal link check, browser smoke tests (`.github/tests`) and Lighthouse budgets; plus CodeQL.
Everything CI needs lives under `.github/`, which `deploy-site` never publishes.
