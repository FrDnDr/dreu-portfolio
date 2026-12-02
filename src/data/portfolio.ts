import nobogeyCover from "../assets/nobogey-platform-ecosystem-cover.webp";
import mvoloEtlCover from "../assets/mvolo-etl-cover.webp";

export type Category = "data" | "ui" | "mobile" | "web";

export type ProjectPlatform = {
  name: string;
  type: "mobile" | "web" | "data" | "ui";
};

export type ProjectLinks = {
  github: string | null;
  live: string | null;
  figma: string | null;
  behance: string | null;
  mobile: string | null;
  admin: string | null;
};

export type Project = {
  index: string; title: string; slug: string; year: string; type: string; categories: string[];
  tagline: string; description: string; role: string[]; technologies: string[];
  platforms: ProjectPlatform[]; links: ProjectLinks; cover: string; gallery: string[];
  caseStudy: { overview: string; problem: string; goals: string[]; approach: string; solution: string; outcome: string };
  highlights: string[];
};

export type Experience = {
  period: string; role: string; organization: string; description: string;
};

export const portfolio = {
  version: "v5.0",
  name: "Francis Daniel Dreu", shortName: "FRANCIS DREU", location: "THE PHILIPPINES", availability: "REMOTE OPPORTUNITIES",
  email: "dreufrancisdaniel@gmail.com", phone: "09086993264", resume: "/DREU-FRANCIS-DANIEL-RESUME.pdf", githubUsername: "FrDnDr",
  github: "https://github.com/FrDnDr", linkedin: "https://www.linkedin.com/in/fddreu", behance: "https://www.behance.net/francisdanieldreu",
  headline: ["FULL-STACK", "DEVELOPER.", "WEB & MOBILE."],
  intro: "I’m Francis. On NoBogey, I helped build the mobile booking flow for golfers and the web scheduling tools for course staff.",
  bio: "I learn by building and contributing.",
  aboutDetail: "I enjoy taking messy problems, understanding how they work, and turning them into useful systems or products. My work ranges from web applications and dashboards to automation and data workflows — with iteration built into the process.",
  stats: [{ value: "[01]", label: "YEARS EXPERIENCE" }, { value: "[26]", label: "TECHNOLOGIES" }],
  roles: [
    { title: "DATA ANALYST", short: "ANALYZE", slug: "data", headline: ["TURNING RAW DATA", "INTO CLEAR DECISIONS."], description: "I explore, clean, analyze, and visualize data to uncover patterns, explain performance, and support better decisions.", skills: ["Python", "SQL", "Excel", "Power BI", "Tableau", "Pandas", "NumPy", "Data Cleaning"] },
    { title: "UI DESIGNER", short: "DESIGN", slug: "ui", headline: ["DESIGNING DIGITAL", "EXPERIENCES WITH INTENT."], description: "I translate problems and user needs into interfaces that are clear, intuitive, functional, and visually deliberate.", skills: ["Figma", "Wireframing", "Prototyping", "Design Systems", "Responsive Design", "User Flows"] },
    { title: "MOBILE DEVELOPER", short: "BUILD MOBILE", slug: "mobile", headline: ["BUILDING EXPERIENCES", "THAT LIVE IN YOUR POCKET."], description: "I build responsive, maintainable mobile applications that translate product ideas and interface designs into working experiences.", skills: ["Flutter", "Dart", "React Native", "Firebase", "REST APIs", "State Management"] },
    { title: "WEB DEVELOPER", short: "BUILD WEB", slug: "web", headline: ["BUILDING FOR", "THE MODERN WEB."], description: "I create responsive web experiences that combine maintainable engineering with thoughtful interface design.", skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"] },
  ],
  projects: [
    {
      index: "01", title: "NoBogey: Multi-Platform Golf Caddie Booking System", slug: "nobogey-caddie-booking", year: "2026", type: "MULTI-PLATFORM PRODUCT", categories: ["MOBILE", "WEB", "UI"],
      tagline: "I helped build the golfer booking flow and the scheduling tools course staff use to manage tee times.",
      description: "NoBogey helps golfers book a round and request a caddie. I contributed to the React Native booking flow and the web dashboard for course staff.",
      role: ["Frontend / Mobile Developer", "UI Implementation"], technologies: ["React Native", "Expo", "Expo Router", "TypeScript", "React", "Vite"],
      platforms: [{ name: "Golfer mobile app", type: "mobile" }, { name: "Caddie mobile app", type: "mobile" }, { name: "Admin dashboard", type: "web" }, { name: "Public landing page", type: "web" }], links: { github: null, live: "https://nobogeyofficial.com/", figma: null, behance: null, mobile: null, admin: null },
      cover: nobogeyCover, gallery: ["/projects/nobogey-landing-page.jpg", "/projects/nobogey-golfer-app.jpg", "/projects/nobogey-caddie-app.jpg", "/projects/nobogey-admin-dashboard.jpg"],
      caseStudy: {
        overview: "I worked on the frontend for two parts of the booking process: how golfers submit a request and how course staff manage tee times.",
        problem: "Booking a golf round with a caddie involves golfers, caddies, and course staff, so each group needs a clear view of the same workflow without losing role-specific context.",
        goals: ["Clarify the golfer booking sequence", "Support caddie and course-team workflows", "Keep assignment expectations transparent", "Maintain a consistent design system across platforms"],
        approach: "On mobile, I worked on the steps for choosing a course, selecting a tee time, and requesting a preferred caddie. On the admin dashboard, I worked on the tee-time scheduling controls.",
        solution: "The booking summary treats the selected caddie as a preference and makes clear that assignment is still pending.",
        outcome: "An early frontend used sample data for review. The app later integrated Supabase for course and caddie listings, availability, and booking requests."
      }, highlights: ["Public product landing page", "Golfer booking flow", "Caddie dashboard", "Admin scheduling dashboard", "Role-aware responsive UI"]
    },
    {
      index: "02", title: "Mvolo — Shopify Financial ETL Pipeline", slug: "mvolo-shopify-etl", year: "2026", type: "DATA ENGINEERING / ANALYTICS", categories: ["DATA", "WEB"],
      tagline: "An API-based pipeline that turned manual Shopify financial reporting into dashboard-ready data.",
      description: "An internship project that extracted Shopify financial data, transformed it into profitability metrics, and loaded it into DuckDB for reporting in Mvolo Central Command Centre.",
      role: ["Data Analyst Intern", "Dashboard Developer"], technologies: ["Python", "Shopify API", "DuckDB", "JavaScript"],
      platforms: [{ name: "ETL pipeline", type: "data" }, { name: "Profitability dashboard", type: "web" }], links: { github: null, live: "https://project---mvolo.francisdreu.workers.dev/shopify", figma: null, behance: null, mobile: null, admin: null },
      cover: mvoloEtlCover, gallery: [],
      caseStudy: {
        overview: "An API-based ETL pipeline built during my Mvolo internship to replace recurring manual financial-data entry and provide a clearer view of Shopify profitability.",
        problem: "Financial reporting relied on repetitive manual entry, making the process slow and leaving limited time for analysis. The dashboard also needed a reliable way to use Shopify data for revenue, profit, and margin reporting.",
        goals: ["Reduce repetitive manual data entry", "Extract financial data directly from Shopify", "Create consistent profitability metrics", "Make transformed data available to the Central Command Centre dashboard"],
        approach: "Mapped the manual reporting flow, then built a pipeline that retrieved data through the Shopify API, prepared it for analysis in Python, and loaded the results into DuckDB for dashboard consumption.",
        solution: "Created a repeatable extract, transform, and load workflow for Shopify financial data. The resulting dataset supported revenue, profit, and margin reporting in the Mvolo Central Command Centre dashboard.",
        outcome: "The internship pipeline reduced manual data entry by about 70% and gave the team a reusable data source for reporting Shopify revenue, profit, and margins."
      }, highlights: ["Shopify API extraction", "Python data transformation", "DuckDB analytical storage", "Revenue, profit, and margin reporting", "About 70% less manual data entry"]
    },
    {
      index: "03", title: "CareerLens — Résumé-to-Job Matching", slug: "careerlens-job-matching", year: "2026", type: "FULL-STACK WEB APP / DATA ENGINEERING", categories: ["WEB", "DATA"],
      tagline: "A job search dashboard that ranks live listings against your résumé and shows where your skills match.",
      description: "CareerLens collects job postings from career boards and job search sources, ranks them against an uploaded or pasted résumé, and shows strengths and skill gaps for each match.",
      role: ["Full-Stack Developer", "Data Engineering"], technologies: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL"],
      platforms: [{ name: "Job search dashboard", type: "web" }, { name: "Job ingestion pipeline", type: "data" }], links: { github: "https://github.com/FrDnDr/job-scrape", live: "https://job-scrape-sandy.vercel.app/", figma: null, behance: null, mobile: null, admin: null },
      cover: "/projects/careerlens-resume.png", gallery: [],
      caseStudy: {
        overview: "I built CareerLens to help job seekers compare live openings with the skills, experience, and education in their résumé.",
        problem: "Job seekers often scan listings across several sites and compare the requirements of each role with their résumé by hand.",
        goals: ["Collect listings from multiple sources", "Rank jobs using résumé details", "Show why a listing matches and which skills are missing"],
        approach: "I used Python and FastAPI to collect postings, extract résumé details, and score matches across skills, experience, and education. An ETL pipeline normalizes listings and stores them in a PostgreSQL warehouse.",
        solution: "The Next.js dashboard lets users upload or paste a résumé, filter recent listings, and review ranked matches. Each match shows strengths, skill gaps, and a link to the original posting when available.",
        outcome: "Users can review ranked results, strengths, and skill gaps for each listing. I’m fixing the optional AI summary, which is affected by the daily request limit on my OpenRouter free tier."
      }, highlights: ["Live job discovery", "Résumé-based ranking", "Per-listing skill gaps", "PostgreSQL job warehouse"]
    }
  ] satisfies Project[],
  skillGroups: { "WEB & MOBILE": ["React Native", "Next.js", "TypeScript", "React", "Expo", "Supabase", "JavaScript", "Tailwind CSS", "Node.js", "Flutter", "Dart", "Firebase"], DATA: ["Python", "SQL", "Power BI", "Excel", "Pandas", "Tableau"], DESIGN: ["Figma", "Canva", "Prototyping", "Design Systems", "Wireframing"], "AI TOOLS": ["Codex", "Claude Code", "Cursor", "Google Antigravity"], TOOLS: ["Git", "GitHub", "VS Code", "Google Sheets"] },
  experience: [
    {
      period: "JULY 2026 — PRESENT",
      role: "Frontend Developer & Developer Lead",
      organization: "NoBogey",
      description: "Contribute to NoBogey’s React Native mobile app and web application CRM dashboard. Built parts of the golfer booking flow for selecting a course, choosing a tee time, and requesting a preferred caddie. Develop user experience for the staff to manage and control tee times",
    },
    {
      period: "JANUARY 2026 — JULY 2026",
      role: "Data Analyst Intern / Dashboard Developer",
      organization: "Mvolo · Remote",
      description: "Built a Shopify data pipeline that reduced manual entry by about 70% and fed revenue, profit, and margin reporting in the Mvolo Central Command Centre. I also contributed to LayerInsights by building commerce and marketing account connections and subscription upgrade features.",
    },
    {
      period: "MAY 2025 — JULY 2025",
      role: "Android Developer Intern",
      organization: "Nueca Technologies Inc. · Onsite",
      description: "Developed an Android application using Kotlin, REST API integration, and Room Database under senior developer mentorship. Built UI/UX, backend-integration, and local-persistence features while applying Git workflows, code reviews, and agile development practices in a collaborative team.",
    },
  ] satisfies Experience[],
};
