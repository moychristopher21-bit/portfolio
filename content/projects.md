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
logo: org-name.png            # optional, file in public/images/logos/, shown on the card
outcome: One line, bold on the card and at the top of the case study
figma_url: optional, embeds a Figma prototype iframe when present
```

Body headings, in order: **Outcome** · **My role** · **Problem** · **Process** · **Result** · **Tools** · **What I'd do next**.
Keep each to 1–4 short sentences or bullets. Leave out any heading you have nothing true to say under; the site hides missing sections rather than inventing text.

To add a project later, copy any section below, change the metadata, and fill in the headings you have facts for.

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
logo: gotham-oracle.png
outcome: Led discovery and delivered client-approved specs, wireframes, and a Figma prototype for an AI-assisted Partner Health Console.
samples: Capstone final report | partner-health-console-final-report.pdf | 21 pages ; Final presentation deck | partner-health-console-presentation.pdf | 21 slides
```

### Outcome
Client-approved functional specifications, wireframes, and a clickable Figma prototype for a Partner Health Console that helps Gotham Oracle's small-business partners understand their customers and know what to do next.

### My role
Product Strategy Lead. This was a solo project: I led client discovery and owned everything from requirements to the prototype.

### Problem
Gotham Oracle works with local small-business partners. The product needed a way to gather customer data, make sense of user feedback, and turn it into clear recommended actions for those partners.

### Process
- **Discovery:** Led client discovery to understand the business, its partners, and what a "healthy" partner looks like.
- **Requirements:** Wrote functional specifications and got client approval on them.
- **Design:** Built wireframes, then a Figma prototype.
- **Concept:** Three core ideas: gamification to gather customer data, AI to summarize user feedback, and recommended actions for business partners.

### Result
The client approved the functional specifications, wireframes, and prototype. The partner-health thinking carried into my Go-to-Market Specialist internship at Gotham Oracle (June – October 2026), where I developed potential premium offerings around partner health, loyalty mechanics, and listing performance and served as the product contact to keep implementation aligned with the framework.

### Tools
Figma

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
logo: socially.png
outcome: Won first place in a course pitch competition hosted by Base44.
```

### Outcome
First place in the course pitch competition hosted by Base44.

### My role
Go-to-Market Specialist.

### Problem
Socially is a B2B event platform. It needed positioning that connected small, curated events with what B2B buyers care about: relationship building, deal flow, and pipeline influence.

### Process
Helped shape the company's strategic positioning and messaging, and the pitch for its growth flywheel. Developed thought-leadership content to support it.

### Result
Won first place in the course pitch competition hosted by Base44.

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
logo: loeb-nyc.png
outcome: Evaluated 20+ product concepts and recommended a launch approach for a private air charter concept.
```

### Outcome
Evaluated 20+ product concepts and presented launch recommendations for a private air charter concept.

### My role
Consultant on an NYU project team.

### Problem
Loeb.nyc wanted help identifying potential startup ideas worth pursuing.

### Process
Ran market sizing and evaluated 20+ product concepts for customer need, market fit, and commercial potential.

### Result
Presented target segments, positioning, pricing considerations, and launch recommendations for a private air charter concept.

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
logo: ey.png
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
SAP GUI · HP ALM · Azure DevOps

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
logo: chicago-learning-exchange.png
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
logo: nyu.png
outcome: Ongoing research into how AI can support content moderation in workplace communications.
```

### Outcome
Research in progress since January 2026.

### My role
Lead Researcher.

### Problem
How AI can be used for content moderation in workplace communications.

### Result
In progress.


---

## AItelier CLAIRE (class project)

```yaml
slug: aitelier-claire
title: AItelier CLAIRE AI stylist program
org: NYU coursework · Managing Technical Projects
role: Project Manager (class project)
dates: February – April 2025
tags: [Product, AI]
featured: false
thumbnail: none  # generated typographic card
logo: nyu.png
outcome: Planned a 22-month, $5 million AI jewelry and watch stylist program for a hypothetical luxury client, from charter to functional spec to a status report that re-planned around new tariffs.
samples: Project charter | aitelier-claire-project-charter.pdf | 6 pages · Feb 12, 2025 ; Functional specifications | aitelier-claire-functional-spec.pdf | 8 pages · Mar 18, 2025 ; Monthly status report | aitelier-claire-status-report.pdf | 12 pages · Apr 30, 2025
```

### Outcome
A full project management package for AItelier CLAIRE, an AI stylist that analyzes a customer's wardrobe and recommends jewelry and watches. This was coursework with a hypothetical client (Richemont), not real client work, and is not affiliated with Richemont.

### My role
Project Manager for the class project. I wrote the project charter, the functional specifications and a monthly status report.

### Problem
Customers rely on generic fashion recommendations that ignore their own wardrobe and style, and the luxury jewelry and watch market remains largely under-digitized. Many customers prefer to buy these items in store, so online shoppers struggle to picture how a piece will look with what they already own.

### Process
- **Project charter:** defined the problem, objective, scope, assumptions and constraints (a fixed $5 million budget and a 22-month timeline), threats and opportunities, and a milestone plan from collection digitization through model training, prototype, beta testing and a December 2026 launch.
- **Functional specifications:** turned the charter into numbered business, user, functional, data, security, regulatory and quality requirements for each stakeholder group.
- **Monthly status report:** reported schedule, budget, scope and quality status, and worked through the impact of the April 2025 tariffs on Swiss watch imports.

### Result
The status report re-planned the project around the tariffs, estimating an additional $825,000 in cost and a potential 2-month extension, and set up a Tariff Response Task Force to adjust the recommendation algorithm and the timeline.

---

## NVIDIA risk analysis (class project)

```yaml
slug: nvidia-risk-analysis
title: NVIDIA emerging risk analysis
org: NYU coursework · Advanced Risk Analytics
role: Team member (team of three), final project
dates: December 2025
tags: [Data, AI, Consulting]
featured: false
thumbnail: none  # generated typographic card
logo: nyu.png
outcome: Quantified three emerging risks to NVIDIA with regression, Monte Carlo simulation and stress tests, and turned them into board-level mitigation plans, KPIs and a risk appetite statement.
samples: Board presentation | nvidia-risk-analysis-deck.pdf | 22 slides · Dec 10, 2025 ; Accompanying memo | nvidia-risk-analysis-memo.pdf | 5 pages · Dec 9, 2025
```

### Outcome
A board-style risk analysis of NVIDIA for the Advanced Risk Analytics final project: three quantified risks, a consolidated threat matrix, mitigation packages with cost-benefit, and recommendations for the board. This was coursework based on public data, not work for NVIDIA. Teammates' names are replaced with Teammate 1 and Teammate 2 in the documents.

### My role
One of three team members on the final project for Advanced Risk Analytics.

### Problem
NVIDIA faces three risks over the next three years: a slowdown in hyperscaler AI capex, margin compression from intensifying competition, and a Taiwan / TSMC geopolitical and supply-chain shock. The question was how much each could hurt revenue, EPS, free cash flow and ROIC, on its own and together.

### Process
- **Data:** NVIDIA's financial filings and Kaggle datasets on revenue, margins, geographic mix and hyperscaler capex.
- **Capex slowdown:** an OLS regression linking hyperscaler capex to NVIDIA data-center revenue, with Bull, Base and Bear scenarios and a 10,000-path Monte Carlo simulation.
- **Margin compression:** scenarios built on historical net margin levels and volatility.
- **Geopolitical shock:** stress tests on revenue concentration in Taiwan, China and Singapore and on dependence on TSMC.
- **Synthesis:** a threat matrix and heat map scoring likelihood and impact, KPIs to monitor each risk, and a formal risk appetite statement.

### Result
Three targeted mitigation packages with cost-benefit estimates, a near-, medium- and long-term implementation timeline, and board recommendations, presented as a deck with an accompanying memo.

---

## Portfolio risk management (class project)

```yaml
slug: portfolio-risk-management
title: Portfolio risk management in Python
org: NYU coursework · Advanced Risk Analytics
role: Individual assignment
dates: November 2025
tags: [Data]
featured: false
thumbnail: none  # generated typographic card
logo: nyu.png
outcome: Measured a five-asset portfolio's return, volatility, Sharpe ratio, value at risk and stress-test loss in Python, and explained what the numbers mean in a memo.
notebook: portfolio-risk
samples: Accompanying memo | portfolio-risk-management-memo.pdf | 5 pages · Nov 17, 2025 ; Python notebook | portfolio-risk-management.ipynb | download
```

### Outcome
A Python risk analysis of a five-asset portfolio and a memo interpreting the results, for Advanced Risk Analytics. The portfolio returned 7.11% a year with 1.47% volatility and a Sharpe ratio of 2.14.

### My role
Individual assignment. I wrote the Python analysis and the memo.

### Problem
How risky is the portfolio, and is its return worth that risk? The analysis needed to measure return, volatility, risk-adjusted return, likely worst-case losses and behavior under stress, using monthly asset returns and portfolio weights.

### Process
- **Returns:** multiplied each month's asset returns by their portfolio weights to get the monthly portfolio return.
- **Risk:** annualized volatility from the asset covariance matrix, and the Sharpe ratio against the risk-free rate.
- **Losses:** 95% value at risk, monthly and annualized, and a stress test with every asset two standard deviations worse than usual.
- **Charts:** return over time, 6-month rolling volatility, Sharpe ratio by year, a return histogram with the VaR line, normal versus stress returns, and an asset correlation heatmap.

### Result
The 95% VaR was a 0.11% loss in a month (0.37% annualized), and the two-standard-deviation stress test lost about 1.01%. The memo concludes the portfolio is very safe and well diversified, possibly too safe, since accepting more risk could earn more.

### Tools
Python (pandas, NumPy, SciPy, Matplotlib, seaborn), Google Colab

---

## GrocerGo data warehouse (class project)

```yaml
slug: grocergo-data-warehouse
title: GrocerGo data warehouse and analytics pipeline
org: NYU coursework · Advanced Data Warehousing & Applications
role: Team member, group project
dates: December 2025
tags: [Data]
featured: false
thumbnail: none  # generated typographic card
logo: nyu.png
outcome: Built a dbt star schema, five KPI models and 80+ data tests for a fictional grocery delivery service, and used the dashboards to show its delivery problems are systemic.
samples: Final presentation deck | grocergo-data-warehouse-deck.pdf | 14 slides · Dec 10, 2025
```

### Outcome
A data warehouse and analytics pipeline for GrocerGo, a fictional local grocery delivery service, built as a group project for Advanced Data Warehousing & Applications. It turns raw order data into a tested star schema, five KPIs, dashboards and business recommendations.

### My role
Team member on the group project.

### Problem
GrocerGo connects customers with nearby supermarkets in a single city, using gig couriers and a 60–90 minute delivery window. The business needed reliable answers to three questions: how well it delivers, how loyal its customers are, and what they typically buy.

### Process
- **Staging:** raw CSV imports flow into six dbt staging models that standardize types, fix obvious data errors and normalize categories. Out-of-order timestamps are set to NULL and negative financial values are corrected to 0.
- **Intermediate layer:** one model pivots row-per-event status records (placed, accepted, picked up, delivered, cancelled) into a single order row and validates timestamp order; another computes basket size per order.
- **Star schema:** a fact table, fct_orders, at one row per order, with customer, merchant, courier and date dimensions using MD5 surrogate keys and Type 1 slowly changing dimensions.
- **KPIs:** on-time delivery rate, average delivery minutes, late delivery share, repeat customer rate and average basket size, each built as its own model from the fact table.
- **Testing:** 80+ generic tests (unique, not null, relationships and accepted values) and 7 custom tests. These fixed 308 negative-tip orders, caught 204 out-of-order records, and flagged 353 orders outside the expected $5–$1,000 range.

### Result
The dashboards showed on-time delivery around 33–35%, late share around 43–45% and delivery at about 65 minutes across every merchant category, courier vehicle type, hour and weekday, so the delays are a systemic operational problem rather than demand- or merchant-driven. Basket size held at about 3 items and the monthly repeat customer rate at 31.5%. The team recommended overhauling delivery efficiency and promised times, improving the first-order experience with a loyalty program and order subscriptions, and using promotions to raise basket size from 3 to 4–5 items.

### Tools
dbt, SQL

---

## Machine learning in warehouse operations (class project)

```yaml
slug: ml-in-warehouse-operations
title: The application of machine learning in warehouse operations
org: University of Hong Kong · IIMT3681 – Supply Chain Management
role: Team member (group of five), exchange semester
dates: Fall 2018
tags: [AI, Data]
featured: false
thumbnail: none  # generated typographic card
logo: hku.png
outcome: Co-wrote a research report on how machine learning improves demand forecasting, inventory management and route optimization in warehouses, with case studies of Zalando and INFERA.
samples: Group report | ml-in-warehouse-operations.pdf | 37 pages · Dec 11, 2018 | ML in Warehouse Operations.pdf
```

### Outcome
A research report for IIMT3681 – Supply Chain Management at the University of Hong Kong, written during my exchange semester. It explains how machine learning changes the flow of goods into and out of the warehouse, and closes with two company case studies. Teammates' names are replaced with Teammate 1–4 in the document.

### My role
One of five members of the project group (Group 5).

### Problem
Machine learning was starting to reshape supply chain management, but how it applied to day-to-day warehouse operations was less clear. The report set out to explain what it does in three areas tied to the warehouse: demand forecasting, inventory management, and route optimization.

### Process
- **Foundations:** traced artificial intelligence and machine learning from their origins to their role in the traditional supply chain.
- **Demand forecasting:** followed the shift from naïve forecasts and demand modelling to machine learning, and its benefits for accuracy, data integration and reacting quickly to demand changes.
- **Inventory management:** looked at robotics and the Internet of Things, and how they reduce forecasting errors, track stock, cut idle stock and manpower, and centralize data.
- **Route optimization:** how machine learning finds delivery and in-warehouse routes from factors such as traffic, service time between stops, weather and time of year.
- **Case studies:** Zalando, which used a neural network on GPUs to speed up warehouse picking routes, and INFERA, which used machine learning to predict delivery times.

### Result
The report concludes that machine learning has moved from a side topic to a key source of competitive advantage, and that it already offers large optimization potential across nearly every part of warehouse operations, even though mainstream adoption is still several years away.
