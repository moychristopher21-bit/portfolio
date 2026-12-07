# Master build prompt (paste into Claude Code)

> Bracketed choices from the original are filled with proposals. Change anything in **bold** before you paste.
> Proposals: target roles kept as your list; accent **deep teal #0F766E** (5.5:1 contrast on white, passes WCAG AA for text); fonts **Fraunces** (headings) + **Inter** (body).
> Alternatives if you want to swap: accent cobalt #1D4ED8 or oxblood #9F1239; fonts Newsreader + Inter, or keep the current site's Bricolage Grotesque + IBM Plex Sans.

---

```
CONTEXT
This repo currently holds a static GitHub Pages site (index.html, style.css, assets/). This build replaces it with a Next.js app deployed on Vercel, because Phase 2 needs a server-side API route that GitHub Pages cannot run. Keep the existing assets: copy assets/Christopher-Moy-Resume.pdf to public/Christopher-Moy-CV.pdf and use assets/chris-moy.jpg as the headshot. Remove the old static files only once the new site builds, and tell me before you do.

PROCESS
1. Read everything in /content first (cv.md, projects.md, ask-chris-system-prompt.md). They are the only source of facts.
2. Enter plan mode. Give me a plan: tech stack, file structure, component list, design system, and any open questions. Do NOT edit files until I approve.
3. Build Phase 1 (site). Stop and let me review.
4. After I approve, build Phase 2 (Ask Chris chatbot).

POSITIONING
Headline: "Strategy and analytics professional turning complex business needs into human-centric technology solutions."
Target roles: product strategy, go-to-market, business analyst, technology consulting, AI product.
Voice: warm, direct, confident, polished, jargon-light. Short paragraphs.

PHASE 1: THE SITE (two pages)

Global: sticky header with my name on the left and nav on the right (Home, Projects, Contact anchor) plus a prominent "Download CV" button. Footer with email (mailto), LinkedIn, GitHub, and a CV link.

Home page, single scroll, in this order:
1. Hero: name, one-line headline, short subline (both in cv.md). Buttons: "Download CV" (primary, PDF at /public/Christopher-Moy-CV.pdf), "View projects" (secondary), and a LinkedIn link.
2. Impact strip: the 5 stats in the "Impact stats" table in cv.md, large and scannable. Use no other numbers.
3. About me: headshot on the left, the 3 About paragraphs from cv.md on the right. Stacks on mobile.
4. Career timeline: EY -> NYU -> Gotham Oracle, from the "Career timeline" section of cv.md. Interactive but simple and accessible (works with keyboard and screen readers; no hover-only content).
5. "What I bring": the 6 skill chips from cv.md, plus a 4-step "How I work" visual (Interview, Requirements, Prototype, Rollout and adoption).
6. Credentials strip: EY, NYU SPS MS Management & Analytics, Notre Dame BBA Business Analytics. Text only, no logos.
7. Featured projects: the 3 projects marked featured: true in projects.md, as cards linking to the Projects page.

Projects page:
- Responsive card grid with thumbnail, title, one-line outcome, and tags. Add a tag filter (GTM, Product, Consulting, Data, AI).
- Order and content come from projects.md: Gotham Oracle Partner Health Console (NYU capstone); Socially GTM positioning (1st place, Base44 pitch competition); Loeb.nyc concept evaluation; EY SAP transformation work; Chicago Learning Exchange Salesforce rollout; AI content moderation research.
- Each card opens a case study page (/projects/[slug]) with this template: bold outcome line; "My role" line; Problem -> Process -> Result; tools used; "What I'd do next". Support an optional embedded Figma prototype iframe when figma_url is set (Gotham Oracle uses [FIGMA_URL] for now). Hide a section whose only content is a placeholder, and list it in the placeholder report.
- Generate the pages from projects.md at build time (static generation), so editing the Markdown updates the site.

Aesthetic: clean, modern, editorial. Lots of white space. One accent color: deep teal #0F766E on white/near-white backgrounds with near-black text. Fonts: Fraunces for headings, Inter for body, self-hosted via next/font. Max content width ~1100px, consistent spacing scale, subtle hover states, fade/slide-on-scroll animations that respect prefers-reduced-motion. Avoid heavy 3D or particle effects.

Quality: mobile-first, semantic HTML, alt text on all images, WCAG AA contrast, keyboard navigation with visible focus, Lighthouse 90+ on all four categories, SEO plus Open Graph and Twitter card tags with a 1200x630 OG image (so LinkedIn link previews look good), page title "Christopher Moy | Strategy & Analytics". Deploy to Vercel from the connected GitHub repo (moychristopher21-bit/portfolio).

PHASE 2: "ASK CHRIS" AI ASSISTANT

Purpose: a small chat widget that answers recruiters' questions about my experience, grounded only in my CV and case studies. It shows hands-on AI product skills.

Widget UX: floating button in the bottom-right opens a compact chat panel. Include a greeting, 3 starter-question chips ("What did Chris do at EY?", "Tell me about the Partner Health Console", "How does Chris handle pressure?"), and a permanent label: "AI-generated from Chris's CV and case studies. Verify details with Chris." Mobile-friendly, keyboard-accessible (focus trap while open, Esc closes), with a typing indicator, streaming replies, and a clear close button.

Personality, greeting, unknown, and off-topic lines: exactly as written in /content/ask-chris-system-prompt.md.

Backend:
- A server-side route (/api/chat) calls the Anthropic API with the official SDK. Default model: claude-haiku-5-5 (fast and cheap); put the model name in an env var (ANTHROPIC_MODEL) so I can change it. The API key lives ONLY in the ANTHROPIC_API_KEY environment variable and never reaches the browser.
- Load the system prompt from /content/ask-chris-system-prompt.md and replace {{CV}} and {{PROJECTS}} with cv.md and projects.md as the ONLY knowledge source. The bot answers only from those documents, admits when it doesn't know, never invents facts, and refers to me in the third person as an AI, not as me.
- Safeguards: cap user message length (500 chars) and conversation history (last 10 turns); cap max output tokens (~400); rate limit per IP and per session; a daily message/token budget that returns a friendly fallback ("Chris's AI is taking a water break. Email him instead!"); restrict CORS to my domain and Vercel preview URLs; render output as plain text/Markdown without raw HTML; filter obvious prompt-injection phrases in addition to the hardened system prompt; assume the system prompt can be revealed, so keep nothing secret in it; do not log message contents or IPs beyond what rate limiting needs. If rate limiting needs a store, propose one (e.g. Upstash Redis via the Vercel marketplace) and ask before installing it.
- Testing: write a script with 10 test questions, including ones not in my CV (must say it doesn't know), an off-topic request, a salary question (must redirect to me), and a prompt-injection attempt. Report the results.
- Tell me which environment variables to set (ANTHROPIC_API_KEY, ANTHROPIC_MODEL, any rate-limit store keys) and walk me through adding them in Vercel, including setting a hard monthly spend limit in the Anthropic Console.

PRIVACY
Do NOT show my phone number or street address anywhere. Email only. Never name EY clients or reveal confidential employer information.

ACCURACY
Use only facts and numbers from /content. Never invent metrics, quotes, employers, or testimonials. Where something is missing, insert a [PLACEHOLDER] and give me a list of all placeholders at the end of each phase.

DEFINITION OF DONE
Phase 1: both pages and all case studies render; the CV downloads; layout works at 375px and 1440px; Lighthouse 90+; deployed preview link.
Phase 2: widget works on mobile and desktop; all 10 tests pass; key is not in client code; rate limits and spend caps are active.

OUT OF SCOPE
Blog, CMS, analytics, contact form backend, user accounts, long-term chat storage.

GUARDRAILS
Edit only inside this project folder. Ask before installing dependencies. List commands before running them. Work in small commits with clear messages on a feature branch, not main.
```
