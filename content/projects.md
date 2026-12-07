# Projects and case studies

> Source of truth for the Projects page, the case study pages, and the Ask Chris chatbot.
> Facts come only from `assets/Christopher-Moy-Resume.pdf`. Never add metrics that are not here.
> Never name EY clients. `[PLACEHOLDER: ...]` marks anything missing.

## How this file is structured

One `##` section per project, in display order. Each section starts with a metadata block the site parses, then the case study body using the same headings every time:

```yaml
slug: url-slug                # /projects/url-slug
title: Project title
org: Organization
role: Your title on the project
dates: Month YYYY – Month YYYY
tags: [GTM, Product, Consulting, Data, AI]   # only these five, used by the filter
featured: true                # true for the 3 home-page cards
thumbnail: /images/projects/url-slug.jpg     # or none for a generated typographic card
outcome: One line, bold on the card and at the top of the case study
figma_url: optional, embeds a Figma prototype iframe when present
```

Body headings, in order: **Outcome** · **My role** · **Problem** · **Process** · **Result** · **Tools** · **What I'd do next**.
Keep each to 1–4 short sentences or bullets. If a section has no facts yet, leave the placeholder; the site should hide empty optional sections rather than invent text.

---

## Gotham Oracle Partner Health Console

```yaml
slug: gotham-oracle-partner-health-console
title: Partner Health Console
org: Gotham Oracle (NYU capstone)
role: Product Strategy Lead
dates: January – May 2026
tags: [Product, AI, Consulting]
featured: true
thumbnail: none  # use a screenshot of the Figma prototype once the link is added; until then a generated typographic card
outcome: Led discovery and delivered client-approved specs, wireframes, and a Figma prototype for an AI-assisted Partner Health Console.
figma_url: [FIGMA_URL]
```

### Outcome
Client-approved functional specifications, wireframes, and a clickable Figma prototype for a Partner Health Console that helps Gotham Oracle's small-business partners understand their customers and know what to do next.

### My role
Product Strategy Lead for an NYU capstone team. I led client discovery and owned the path from requirements to prototype. `[PLACEHOLDER: team size and who you worked with on the client side, without names if preferred]`

### Problem
Gotham Oracle works with local small-business partners. The product needed a way to gather customer data, make sense of user feedback, and turn it into clear recommended actions for those partners. `[PLACEHOLDER: one sentence on what partners struggled with before, in your words]`

### Process
- **Discovery:** Led client discovery to understand the business, its partners, and what a "healthy" partner looks like. `[PLACEHOLDER: how many interviews or sessions, if you know]`
- **Requirements:** Wrote functional specifications and got client approval on them.
- **Design:** Built wireframes, then a Figma prototype.
- **Concept:** Three core ideas: gamification to gather customer data, AI to summarize user feedback, and recommended actions for business partners.

### Result
The client approved the functional specifications, wireframes, and prototype. The partner-health thinking carried into my Go-to-Market Specialist internship at Gotham Oracle (June – October 2026), where I developed potential premium offerings around partner health, loyalty mechanics, and listing performance and served as the product contact to keep implementation aligned with the framework. `[PLACEHOLDER: anything shipped or tested since, only if true]`

### Tools
Figma · `[PLACEHOLDER: other tools used, e.g. Claude, Base44, Notion]`

### What I'd do next
`[PLACEHOLDER: your own view. Suggestions to react to, not facts: test the prototype with a handful of partners; define the 3–5 signals that make up "partner health"; pilot the AI feedback summary with one neighborhood before scaling.]`

---

## Socially GTM positioning

```yaml
slug: socially-gtm-positioning
title: Socially go-to-market positioning
org: Socially (NYU course project)
role: Go-to-Market Specialist
dates: August – December 2025
tags: [GTM, Product]
featured: true
thumbnail: none  # generated typographic card
outcome: Won first place in a course pitch competition hosted by Base44.
```

### Outcome
First place in the course pitch competition hosted by Base44.

### My role
Go-to-Market Specialist.

### Problem
Socially is a B2B event platform. It needed positioning that connected small, curated events with what B2B buyers care about: relationship building, deal flow, and pipeline influence.

### Process
Developed thought-leadership content and positioning for the platform. `[PLACEHOLDER: research, audiences, channels]`

### Result
Won first place in the course pitch competition hosted by Base44.

### Tools
`[PLACEHOLDER]`

### What I'd do next
`[PLACEHOLDER]`

---

## Loeb.nyc concept evaluation

```yaml
slug: loeb-nyc-concept-evaluation
title: Loeb.nyc concept evaluation
org: Loeb.nyc (NYU project)
role: Consultant
dates: October – December 2025
tags: [Product, GTM, Consulting]
featured: true
thumbnail: none  # generated typographic card
outcome: Evaluated 20+ product concepts and recommended a launch approach for a private air charter concept.
```

### Outcome
Evaluated 20+ product concepts and presented launch recommendations for a private air charter concept.

### My role
Consultant on an NYU project team.

### Problem
`[PLACEHOLDER: the brief from Loeb.nyc, in one or two sentences]`

### Process
Evaluated 20+ product concepts for customer need, market fit, and commercial potential.

### Result
Presented target segments, positioning, pricing considerations, and launch recommendations for a private air charter concept.

### Tools
`[PLACEHOLDER]`

### What I'd do next
`[PLACEHOLDER]`

---

## EY SAP transformation work

```yaml
slug: ey-sap-transformation
title: Global SAP finance transformations
org: EY
role: Staff, then Senior Technology Consultant
dates: October 2020 – June 2023
tags: [Consulting, Data]
featured: false
thumbnail: none  # generated typographic card, no client logos
outcome: Coordinated global teams to resolve 1,000+ defects across two SAP Finance transformations while holding milestones.
```

### Outcome
Resolved 1,000+ defects across two global SAP Finance Record-to-Report transformations while maintaining project milestones and release exit criteria.

### My role
Finance-workstream defect lead and product owner for Turkey E-Ledger reporting; later, Senior Technology Consultant. Clients are not named.

### Problem
Two global SAP Finance Record-to-Report transformations across North America and EMEA needed data converted, tested, and cut over cleanly, with defects tracked and resolved across large, global, cross-functional teams.

### Process
- Coordinated finance data conversion across 10+ mock cycles; reviewed and uploaded 300+ test scripts before testing.
- Translated requirements from local stakeholders and a third-party provider into functional specifications, data requirements, and validation criteria for Turkey E-Ledger reporting.
- Planned cutover tasks with functional teams, monitored execution, and sequenced system transports.
- Created a reusable data dictionary documenting 1,000+ SAP fields for client data mapping and implementation design.

### Result
1,000+ defects resolved while maintaining milestones and release exit criteria. Built a defect dashboard so the client's run-and-maintain team could see and prioritize issues after handoff.

### Tools
SAP GUI · HP ALM · Azure DevOps · `[PLACEHOLDER: confirm which tools were used here]`

### What I'd do next
`[PLACEHOLDER]`

---

## Chicago Learning Exchange Salesforce rollout

```yaml
slug: chicago-learning-exchange-salesforce
title: Salesforce rollout
org: Chicago Learning Exchange
role: Data Analyst Intern
dates: June – September 2019
tags: [Data, Product]
featured: false
thumbnail: none  # generated typographic card
outcome: Rolled out Salesforce with full staff adoption, cutting an estimated 10 hours a week of manual tracking.
```

### Outcome
Full staff adoption and an estimated 10 hours per week of manual tracking removed.

### My role
Data Analyst Intern.

### Problem
The organization ran a youth employment program serving 10,000+ participants and 30+ nonprofit partners, and staff were spending time on manual tracking.

### Process
Gathered staff requirements, configured Salesforce fields and workflows, migrated 1,000+ legacy records, and trained users. Also produced digital badge completion reports for the program.

### Result
Full staff adoption; manual tracking reduced by an estimated 10 hours per week.

### Tools
Salesforce

### What I'd do next
`[PLACEHOLDER]`

---

## AI content moderation research

```yaml
slug: ai-content-moderation-research
title: AI for workplace content moderation
org: NYU School of Professional Studies
role: Lead Researcher
dates: January 2026 – Present
tags: [AI, Data]
featured: false
thumbnail: none  # generated typographic card
outcome: Ongoing research into how AI can support content moderation in workplace communications.
```

### Outcome
Research in progress since January 2026.

### My role
Lead Researcher.

### Problem
Researching applications of AI to content moderation in workplace communications. `[PLACEHOLDER: research question]`

### Process
`[PLACEHOLDER]`

### Result
In progress. `[PLACEHOLDER: findings so far, if you want to share any]`

### Tools
`[PLACEHOLDER]`

### What I'd do next
`[PLACEHOLDER]`
