/** Capstone documents in public/work-samples/, grouped by project phase. */
export type CapstoneDoc = { title: string; file: string; detail: string; summary: string };
export type CapstonePhase = { name: string; blurb: string; docs: CapstoneDoc[] };

export const capstonePhases: CapstonePhase[] = [
  {
    name: "Initiate and plan",
    blurb: "Scoped the problem with the sponsor and set up how the project would be run.",
    docs: [
      {
        title: "Project proposal",
        file: "capstone-proposal.pdf",
        detail: "5 pages · Feb 11, 2026",
        summary: "Problem, objectives, deliverables, stakeholders and timeline for the Partner Health Console.",
      },
      {
        title: "Work breakdown structure",
        file: "capstone-wbs.pdf",
        detail: "4 pages",
        summary: "Every work package from initiation and planning through design, prototype and close.",
      },
      {
        title: "Communication management plan",
        file: "capstone-communication-plan.pdf",
        detail: "3 pages",
        summary: "Who gets which updates, how often and through which channel.",
      },
      {
        title: "Risk management plan",
        file: "capstone-risk-management-plan.pdf",
        detail: "13 pages · Apr 1, 2026",
        summary: "How risks to scope, schedule and quality were identified, scored, owned and monitored.",
      },
    ],
  },
  {
    name: "Research",
    blurb: "Grounded the design in the market and in published work on reputation systems.",
    docs: [
      {
        title: "Situational analysis (5C)",
        file: "capstone-situational-analysis.pdf",
        detail: "7 pages",
        summary: "Company, customers, competitors, collaborators and context ahead of the Bushwick launch.",
      },
      {
        title: "Literature review",
        file: "capstone-literature-review.pdf",
        detail: "18 pages",
        summary: "Partner health frameworks, reputation systems and platform accountability in digital marketplaces.",
      },
    ],
  },
  {
    name: "Track and report",
    blurb: "Kept the sponsor current on status, milestones and risks.",
    docs: [
      {
        title: "Status report 1",
        file: "capstone-status-report-1.pdf",
        detail: "4 pages · Feb 11 – Mar 18, 2026",
        summary: "Overall status, milestones and deliverables, risks and next steps.",
      },
      {
        title: "Status report 2",
        file: "capstone-status-report-2.pdf",
        detail: "5 pages · Mar 19 – Apr 21, 2026",
        summary: "Progress since the first report, updated risks and the path to final delivery.",
      },
    ],
  },
  {
    name: "Deliver",
    blurb: "Handed over the final recommendation and design.",
    docs: [
      {
        title: "Final report",
        file: "partner-health-console-final-report.pdf",
        detail: "21 pages",
        summary: "The full write-up of the Partner Health Console and its recommendations.",
      },
      {
        title: "Final presentation",
        file: "partner-health-console-presentation.pdf",
        detail: "21 slides",
        summary: "The deck presented at the end of the project, including the product mockups.",
      },
    ],
  },
];
