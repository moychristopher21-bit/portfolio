import { basePath } from "./url";

// Site copy. Every fact here comes from content/cv.md.

export const site = {
  name: "Christopher Moy",
  shortName: "Chris Moy",
  role: "Strategy and analytics professional",
  headline:
    "Strategy and analytics professional turning complex business needs into human-centric technology solutions.",
  subline:
    "Former EY technology consultant and NYU MS Management and Analytics graduate, now building go-to-market and AI-assisted product work at Gotham Oracle.",
  description:
    "Christopher Moy is a strategy and analytics professional turning complex business needs into human-centric technology solutions. Former EY technology consultant, NYU MS Management and Analytics.",
  email: "moychristopher21@gmail.com",
  linkedin: "https://www.linkedin.com/in/christopher-moy/",
  github: "https://github.com/moychristopher21-bit",
  cv: `${basePath}/Christopher-Moy-CV.pdf`,
  location: "New York, NY",
};

export const stats = [
  { value: "1,000+", label: "defects resolved on global SAP finance programs" },
  { value: "1,000+", label: "SAP fields documented in a reusable data dictionary" },
  { value: "20+", label: "product concepts evaluated for market fit" },
  { value: "1st place", label: "Base44-hosted pitch competition" },
  { value: "4.00 GPA", label: "MS Management and Analytics, NYU" },
];

export const about = [
  "I help teams turn messy business needs into technology people actually use. I start by listening: interviewing stakeholders, writing down what they need, and turning that into specs, prototypes, and rollout plans that hold up in the real world.",
  "I learned to do that under pressure at EY, where I spent nearly three years on global SAP finance transformations across North America and EMEA. I led finance-workstream defect management that resolved 1,000+ defects while keeping milestones on track, coordinated data conversion across 10+ mock cycles, and built a 1,000+ field SAP data dictionary that teams could reuse. Since then I've earned an MS in Management and Analytics at NYU with a 4.00 GPA, led product strategy for Gotham Oracle's Partner Health Console as my capstone, and won first place in a Base44-hosted pitch competition.",
  "Next, I'm looking for a role in product strategy, go-to-market, business analysis, technology consulting, or AI product, where I can sit between the business and the build and help a team ship something that sticks.",
];

export const timeline = [
  {
    org: "EY",
    dates: "Oct 2020 – Jun 2023",
    role: "Staff, then Senior Technology Consultant",
    summary: "Global SAP finance transformations across North America and EMEA.",
    points: [
      "Led finance-workstream defect management that resolved 1,000+ defects while holding milestones.",
      "Coordinated finance data conversion across 10+ mock cycles.",
      "Built a reusable data dictionary documenting 1,000+ SAP fields.",
    ],
    href: "/projects/ey-sap-transformation",
  },
  {
    org: "NYU SPS",
    dates: "Aug 2024 – May 2026",
    role: "MS Management and Analytics (Risk Analytics)",
    summary: "4.00 GPA and the NYU SPS Academic Excellence Award.",
    points: [
      "Capstone: Product Strategy Lead for Gotham Oracle's Partner Health Console.",
      "Loeb.nyc concept evaluation and Socially go-to-market projects.",
      "Lead Researcher on AI for workplace content moderation.",
    ],
    href: "/projects/loeb-nyc-concept-evaluation",
  },
  {
    org: "Gotham Oracle",
    dates: "Jan 2026 – Oct 2026",
    role: "Product Strategy Lead, then Go-to-Market Specialist Intern",
    summary: "From NYU capstone (Jan – May) to go-to-market internship (Jun – Oct).",
    points: [
      "Led discovery and delivered client-approved specs, wireframes, and a Figma prototype.",
      "Led go-to-market planning across events, partner onboarding, organic acquisition, and B2B monetization.",
      "Developed potential premium offerings around partner health, loyalty mechanics, and listing performance.",
    ],
    href: "/projects/gotham-oracle-partner-health-console",
  },
];

export const skills = [
  "Stakeholder Interviews",
  "Requirements Gathering",
  "Functional Specifications",
  "Solution Prototyping",
  "Rollout Support",
  "User Training and Adoption",
];

export const howIWork = [
  { step: "Interview", text: "Listen first. Talk to the people closest to the problem." },
  { step: "Requirements", text: "Write down what they need as clear functional specifications." },
  { step: "Prototype", text: "Turn the specs into something people can see and react to." },
  { step: "Rollout and adoption", text: "Plan the rollout, train users, and support them after launch." },
];

export const credentials = [
  { name: "EY", detail: "Technology Consultant, 2020 – 2023" },
  { name: "NYU SPS", detail: "MS Management & Analytics, 4.00 GPA" },
  { name: "University of Notre Dame", detail: "BBA Business Analytics, Mendoza College of Business" },
];

// Credly badges shown on the Skills page. Add one entry per badge: the id is the
// data-share-badge-id from Credly's "Share > Embed" code.
export const badges = [
  { credlyId: "c9c144ba-edfa-43e0-ad7b-6c0c7afc4337", label: "View my Credly badge" },
  { credlyId: "61b3efe8-ac8b-4d62-8901-0c22dd9e7323", label: "View my McKinsey Forward badge" },
];

export const education = [
  {
    school: "New York University, School of Professional Studies",
    logo: "nyu.png",
    dates: "August 2024 – May 2026",
    degree: "Master of Science in Management and Analytics",
    details: ["Concentration: Risk Analytics", "GPA 4.00/4.00", "NYU SPS Academic Excellence Award"],
  },
  {
    school: "University of Notre Dame, Mendoza College of Business",
    logo: "notre-dame.png",
    dates: "August 2016 – May 2020",
    degree: "Bachelor of Business Administration, Business Analytics",
    details: ["Minor: Peace Studies"],
  },
  {
    school: "The University of Hong Kong",
    logo: "hku.png",
    dates: "August – December 2018",
    degree: "Exchange student",
    details: ["Hong Kong"],
  },
  {
    school: "University of Notre Dame International Economics Program",
    logo: "notre-dame.png",
    dates: "Summer 2017",
    degree: "Summer Study Abroad Program",
    details: ["Berlin, Germany"],
  },
];

export const leadership = [
  { role: "Lead Researcher", org: "NYU SPS Research", dates: "January 2026 – Present", note: "Researching applications of AI to content moderation in workplace communications." },
  { role: "President", org: "NYU SPS Emerging Technology Student Association", dates: "January – May 2026" },
  { role: "Campus Ambassador", org: "Perplexity", dates: "August 2025 – May 2026" },
  { role: "Administrative Vice President", org: "NYU SPS Graduate Student Council", dates: "October 2024 – May 2025" },
  { role: "Member", org: "NYU Public Relations League", dates: "August 2024 – May 2026" },
];
