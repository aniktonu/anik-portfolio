// Every project on the site. To add one, copy a block and change it.
// Images are not listed here: put them in public/projects/<slug>/ (see README).

export type Project = {
  slug: string;
  name: string;
  /** What Anik did, in a few words. */
  did: "Design" | "Build" | "Design and build" | "Co-design";
  summary: string;
  /** Color of the cover shown until a cover image is added. */
  tone: "blue" | "navy" | "sky";
  link?: { label: string; href: string };
  /** Projects with a case study get their own page. */
  caseStudy?: {
    intro: string;
    facts: { label: string; value: string; href?: string }[];
    sections: { title: string; text?: string[]; list?: string[] }[];
  };
};

const figma = "https://www.figma.com/proto/";

export const projects: Project[] = [
  {
    slug: "nidle",
    name: "Nidle Smart Factory",
    did: "Design",
    summary: "A web application for garment factories. It grew from 5 pages to more than 20, with one component library holding it together.",
    tone: "blue",
    caseStudy: {
      intro: "A web application for the ready-made garment industry, covering production, quality, IoT devices and factory data.",
      facts: [
        { label: "My role", value: "The only UI/UX designer" },
        { label: "Tools", value: "Figma" },
        { label: "Status", value: "Ongoing" },
        { label: "Prototype", value: "Open in Figma", href: figma + "P6UDy3moZZtoxYbD4eJCjQ/Nidle-Web-V2?node-id=1281-8541&t=vG4BJpl2X2U5jP00-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2309%3A15934" },
      ],
      sections: [
        { title: "The problem", text: ["The product existed as written documents. Factory teams needed screens they could use, with large tables and live device data, and the product kept growing while I designed it."] },
        { title: "What I did", text: ["I read the documentation for each module and turned it into pages and flows. Then I built a Figma component library with variables and styles, inspired by Microsoft Fluent UI, and designed each module with it.", "I prepared the finished screens for the developers, who build the system in Java."] },
        { title: "What I designed", list: ["Tables for large production and quality data", "Master data and employee profiles", "Views for IoT device and production data", "A Kanban board for tracking work", "Quality checks and defect tracking", "Firmware management for devices"] },
        { title: "Result", text: ["The design grew from 5 pages to more than 20 and stayed consistent."] },
        { title: "What I learned", text: ["Good documents still need interpretation. Deciding what a written requirement means on screen is most of the design work."] },
      ],
    },
  },
  {
    slug: "team-pharmaceuticals",
    name: "Team Pharmaceuticals",
    did: "Design and build",
    summary: "The company’s first website. I started with no old site and no documents, then researched, wrote, designed and built all 14 pages.",
    tone: "navy",
    caseStudy: {
      intro: "The company’s first website, taken from a conversation to a live site.",
      facts: [
        { label: "My role", value: "Research, content, design and WordPress build" },
        { label: "Tools", value: "Figma, WordPress" },
        { label: "Live site", value: "teampharmabd.com", href: "https://teampharmabd.com/" },
        { label: "Prototype", value: "Open in Figma", href: figma + "vIJQsuaPLekO6i5EG0ugLs/Team-Pharmaceuticals-Ltd?node-id=415-1303&t=OOh5wQWEb6iZc4eP-1&scaling=min-zoom&content-scaling=fixed&page-id=14%3A882&starting-point-node-id=415%3A1303" },
      ],
      sections: [
        { title: "The problem", text: ["The client wanted a website but had never had one. There was no old site to improve and no proper documentation to work from."] },
        { title: "What I did", text: ["I researched the business, collected the information and wrote the content. Then I designed the homepage and a 14-page website in Figma, and built it in WordPress with custom post types that keep the content organized."] },
        { title: "What was hard", text: ["The requirements changed many times. Near the end, the client also asked for a dark mode. I made a plugin for it with AI assistance, and I’ve since used it on another client site."] },
        { title: "What I added", list: ["AI-assisted search", "Day and dark mode, through a plugin I made with AI assistance", "Reliable email delivery for forms", "Newsletter sign-up"] },
        { title: "Result", text: ["The site is live."] },
      ],
    },
  },
  {
    slug: "team-developers",
    name: "Team Developers",
    did: "Design and build",
    summary: "A real estate website where buyers can compare projects and landowners can offer their land.",
    tone: "sky",
    caseStudy: {
      intro: "A real estate website in Dhaka that I designed and built in 2025, and am now rebuilding.",
      facts: [
        { label: "My role", value: "Design and build of the 2025 site, redesign and rebuild of the new one" },
        { label: "Tools", value: "Figma, WordPress, Elementor Pro" },
        { label: "New site, in progress", value: "new.tdl.com.bd", href: "https://new.tdl.com.bd/" },
        { label: "2025 site", value: "tdl.com.bd", href: "https://tdl.com.bd/" },
      ],
      sections: [
        { title: "The problem", text: ["The company speaks to two groups: people looking for a home, and landowners who may want to build with them. The site had to serve both without confusing either."] },
        { title: "What I did", text: ["I designed and built the first site, with custom post types, map popups, on-page SEO and schema.", "Now I’m rebuilding it with a simpler setup: the Hello Elementor theme and Elementor Pro. Buyers can see each project’s size, handover year and availability at a glance. Landowners get their own short form.", "I started the new version from a simple Figma design and refined the details while building."] },
        { title: "What’s on the new site so far", list: ["Current and completed projects", "A section that takes visitors inside a home as they scroll", "Project locations with directions", "A landowner enquiry form", "Light and dark mode, through the plugin I made for Team Pharmaceuticals"] },
        { title: "Result", text: ["The new site is online while I finish it."] },
      ],
    },
  },
  {
    slug: "medicine-reminder",
    name: "Medicine Reminder",
    did: "Design",
    summary: "A mobile app for doses, prescriptions and doctor appointments.",
    tone: "sky",
    link: { label: "Figma prototype", href: figma + "ALvhOPexlWXodOHufHkd4r/Team-Pharma-App?node-id=2205-20640&t=sbaJgNnlk6fPYMqH-1&scaling=scale-down&content-scaling=fixed&page-id=1859%3A3165&starting-point-node-id=2205%3A20640&show-proto-sidebar=1" },
  },
  {
    slug: "campaign-management",
    name: "Campaign Management System",
    did: "Design",
    summary: "Eight connected modules for web, tablet and mobile.",
    tone: "blue",
    link: { label: "Figma prototype", href: figma + "a8qKomEq8kHVmyRClsabi6/JTI-Project?node-id=769-35210&t=f1rcfRu2Cu0ZqGGt-1&scaling=scale-down&content-scaling=fixed&page-id=606%3A37319&starting-point-node-id=769%3A35210&show-proto-sidebar=1" },
  },
  {
    slug: "east-west-university",
    name: "East West University",
    did: "Co-design",
    summary: "A university website of more than 20 pages.",
    tone: "navy",
    link: { label: "Figma prototype", href: figma + "1Q1DafFS5NCUIEI9d2Zt5w/EWU?node-id=1104-3192&t=lfuYRefFcyiw2HAY-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1214%3A10138" },
  },
  {
    slug: "team-security",
    name: "Team Security Services",
    did: "Build",
    summary: "A WordPress site built from Figma, with content the team can manage.",
    tone: "blue",
    link: { label: "teamsecurity.com.bd", href: "https://teamsecurity.com.bd/" },
  },
];

export const caseStudies = projects.filter((p) => p.caseStudy);
export const moreWork = projects.filter((p) => !p.caseStudy);
