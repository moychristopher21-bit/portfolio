# Portfolio site design: "Briefing document"

Date: 2026-12-04 · Owner: Chris · Status: awaiting approval

## Intent
A one-page portfolio on GitHub Pages that hiring managers skim. In under a minute they should come away thinking: technology strategist, good taste, highly organized, with proof. Content comes from Chris's resume (Dec 2026).

## Goals
- Say what Chris does in one sentence, at the top.
- Show the career as a roadmap, because a strategist thinks in roadmaps.
- Turn resume bullets into short case studies (problem, approach, outcome) with the real numbers.
- Make the resume and contact one click away.

## Non-goals
- No blog, CMS, framework or build step. Plain HTML, CSS and a small amount of JS.
- No contact form (GitHub Pages has no backend). Email link instead.

## Anti-goals (fails even if it works)
- Looks like a template or a generic "dev portfolio".
- Reads like a pasted resume. Every section must be easier to scan than the PDF.
- Gimmicky motion or effects that make Chris look junior.

## Approaches considered
- **A. Briefing document (chosen by Chris):** thesis headline, roadmap timeline, case studies. Restrained and fast to scan.
- B. Systems map: interactive skills-to-projects graph. Memorable, but more JS and upkeep, and risks gimmickry.
- C. Editorial index: big type, image-led case studies. Strong looks, but reads as a designer's portfolio.

## Design tokens
**Color**
- Paper `#F4F6F8` (cool white background)
- Ink `#13203A` (deep navy, headings and body text)
- Slate `#56627A` (secondary text)
- Rule `#D5DBE3` (lines, borders)
- Signal `#F2B33D` (marigold, used only as a highlighter fill: timeline bars for current work, focus rings, key-number underlines; never as text color)
- Lane tint `#E6EBF2` (timeline lane backgrounds)

**Type**
- Display: Bricolage Grotesque (Google Fonts), weights 600 and 800, for the thesis, section heads and big numbers.
- Body: IBM Plex Sans, 400 and 500, for everything else. Plex nods to enterprise tech without feeling generic.
- Scale: 1.25 ratio from 17px body. Sentence case everywhere, no all-caps labels.

**Layout**: left aligned, 12-column grid, max content width about 1080px, body measure under 70 characters.

```
[Christopher Moy]                      Roadmap  Case studies  Contact  [Resume]
-------------------------------------------------------------------------------
I turn complex business needs into
technology people actually adopt.               (thesis, very large)

Strategy and analytics. Ex-EY technology consultant. NYU MS, 4.00 GPA.
[Email me]  [Download resume]
-------------------------------------------------------------------------------
Roadmap      2019   2020   2021   2022   2023   2024   2025   2026
  Work       [CLX]  [=====EY staff=====][EY sr]                [Gotham GTM]
  Study    [==Notre Dame BBA==]                  [====NYU MS=======]
  Projects                                             [Socially][Loeb][Capstone]
-------------------------------------------------------------------------------
Case studies (2-column, each: title, role and dates, problem / approach / outcome,
              one highlighted number)
-------------------------------------------------------------------------------
Capabilities: what I do (skills, grouped)  |  tools I use
Leadership and research (short list)
-------------------------------------------------------------------------------
Contact: email, LinkedIn, resume PDF
```

## The memorable thing
The roadmap. A Gantt-style chart with swimlanes for work, study and projects, 2019 to 2026. Clicking (or focusing) a bar jumps to its case study. On phones it turns into a vertical timeline. Everything else stays quiet. One page-load moment only: the roadmap bars draw in left to right, skipped when reduced motion is on.

## Content
- Thesis adapted from the resume summary. Chris can edit the wording.
- Case studies (5): EY SAP finance transformations (1,000+ defects resolved, 10+ mock cycles), EY SAP data dictionary (1,000+ fields), Chicago Learning Exchange Salesforce rollout (full adoption, ~10 hours a week saved), Gotham Oracle Partner Health Console (capstone + internship), Socially go-to-market (first place, Base44 pitch competition). Loeb.nyc appears on the roadmap only.
- Capabilities from Core Skills and Technical Tools, grouped into discovery, delivery and data.

## Calls I made (Chris can override)
- **Phone number left off the site.** It's public on the web. Email and LinkedIn are enough.
- **Resume PDF:** link a copy without the phone number. Until Chris supplies one, the button links to the uploaded PDF, which includes the phone number. Flagged before publishing.
- Gotham Oracle internship and capstone are merged into one case study since they're the same product.
- No photo unless Chris sends one.

## Left to the builder
Exact copy for each case study, responsive breakpoints, chart bar positions (computed from month dates).

## Links
- GitHub: https://github.com/moychristopher21-bit
- LinkedIn: https://www.linkedin.com/in/christopher-moy/
- Proposed repo: `moychristopher21-bit.github.io` (site at https://moychristopher21-bit.github.io)

## Still needed from Chris
Approval of this design, and a go-ahead to create the repo and push.
