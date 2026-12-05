# My personal website

Christopher Moy's portfolio: a one-page "briefing document" site with a career roadmap, case studies, capabilities and resume. Plain HTML and CSS, no build step, served by GitHub Pages.

## Files
- `index.html`: the page
- `style.css`: all styles (colors and type are set as variables at the top)
- `assets/chris-moy.jpg`: headshot (800×1000)
- `assets/Christopher-Moy-Resume.pdf`: resume shown on the site (phone number removed)
- `scripts/check_site.py`: checks links, assets, and that no phone number is published
- `scripts/prepare_assets.py`: rebuilds the headshot and resume assets
- `docs/superpowers/`: the design and build plan

## Preview locally
```
python3 -m http.server 8000
```
Then open http://localhost:8000.

## Update the resume
```
python3 scripts/prepare_assets.py path/to/headshot.jpg path/to/resume.pdf "(555) 555-5555"
python3 scripts/check_site.py
```
The third argument is the phone number exactly as printed on the resume, so it can be removed. It is never saved to the repo.

## Publish with GitHub Pages
In the repository, open **Settings > Pages**, set **Source** to "Deploy from a branch", choose `main` and `/ (root)`, and save. The site appears at https://moychristopher21-bit.github.io/portfolio/ within a minute or two.
