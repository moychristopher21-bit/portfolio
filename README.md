# Christopher Moy: personal website

Two-page portfolio (home and projects, with a case study page per project) built with Next.js and deployed on Vercel.

## Edit the content
- `content/projects.md`: projects and case studies. The site reads this file at build time, so editing it updates the Projects page, the featured cards and the case study pages. Leave out any heading you have nothing true to say under; the site hides it.
- `lib/site.ts`: home page copy (headline, stats, About, timeline, skills, credentials), all taken from `content/cv.md`.
- `public/Christopher-Moy-CV.pdf`: the CV behind every "Download CV" button.
- `public/images/chris-moy.jpg`: headshot.
- `app/globals.css`: design tokens (colors, fonts, spacing) at the top.

To embed a Figma prototype in a case study, add `figma_url: https://www.figma.com/...` to that project's metadata block.

## Run locally
```
npm install
npm run dev
```
Then open http://localhost:3000. `npm run build` checks that everything compiles.

## Deploy
Vercel builds every push. `main` is the live site; every pull request gets its own preview link.
Optional: set `NEXT_PUBLIC_SITE_URL` (for example `https://chrismoy.com`) in Vercel once you have a custom domain, so link previews and the sitemap use it.
