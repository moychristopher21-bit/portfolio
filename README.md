# Christopher Moy: personal website

Portfolio site built with Next.js as a fully static export and hosted on GitHub Pages at https://moychristopher21-bit.github.io/portfolio/.

Pages: Home, About, Experience, Skills, Education, Projects (with a case study page per project) and Contact.

## Edit the content
- `content/projects.md`: projects and case studies. The site reads this file at build time, so editing it updates the Projects page, the featured cards and the case study pages. Leave out any heading you have nothing true to say under; the site hides it.
- `lib/site.ts`: copy for every page except Projects (headline, stats, About, timeline, skills, education, leadership), all taken from `content/cv.md`.
- `lib/site.ts` → `badges`: Credly badges on the Education page. Paste the `data-share-badge-id` from Credly's embed code to add another.
- `public/Christopher-Moy-CV.pdf`: the CV behind every "Download CV" button.
- `public/images/chris-moy.jpg`: headshot.
- `app/globals.css`: design tokens (colors, fonts, spacing) at the top.

To embed a Figma prototype in a case study, add `figma_url: https://www.figma.com/...` to that project's metadata block.

## Run locally
```
npm install
npm run dev
```
Then open http://localhost:3000/portfolio. `npm run build` writes the static site to `out/`.

## Deploy
Every push to `main` runs `.github/workflows/pages.yml`, which builds the site and publishes it to GitHub Pages. In the repo's **Settings → Pages**, **Source** must be set to **GitHub Actions**.

The site is served under `/portfolio`. For a custom domain, set `NEXT_PUBLIC_BASE_PATH` to an empty string and `NEXT_PUBLIC_SITE_URL` to the domain in the workflow.
