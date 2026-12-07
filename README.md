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

## Ask Chris chatbot
A chat widget (bottom right on every page) answers recruiters' questions using only `content/cv.md` and `content/projects.md`, with the system prompt in `content/ask-chris-system-prompt.md`. The server route is `app/api/chat/route.ts`; the API key never reaches the browser.

Environment variables (Vercel → Project → Settings → Environment Variables):

| Name | Required | Value |
|---|---|---|
| `ANTHROPIC_API_KEY` | yes | Your key from the Anthropic Console |
| `ANTHROPIC_MODEL` | no | Defaults to `claude-haiku-5-5` |
| `CHAT_DAILY_MESSAGES` | no | Daily message budget per server instance, default 400 |
| `CHAT_IP_PER_MINUTE` / `CHAT_IP_PER_DAY` / `CHAT_SESSION_PER_DAY` | no | Rate limits, defaults 6 / 60 / 30 |
| `CHAT_ALLOWED_ORIGINS` | no | Extra allowed domains, comma-separated (e.g. a custom domain) |

Safeguards: 500-character questions, last 10 messages of history, 400 output tokens, rate limits per IP and per session, a daily budget, an origin check, a prompt-injection filter, and plain-text/Markdown rendering (no raw HTML). Rate limits and the daily budget live in server memory, so they reset when Vercel starts a new instance. The hard cap is the monthly spend limit in the Anthropic Console.

Test it: `node scripts/test-chat.mjs https://your-site.vercel.app` runs 10 questions and checks each answer.
