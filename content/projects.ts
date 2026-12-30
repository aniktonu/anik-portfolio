// Every project on the site. To add one, copy a block and change it.
// Images are not listed here: put them in public/projects/<slug>/ (see README).

/** Images are names in public/projects/<slug>/story/, without ".webp". */
export type Block =
  | { kind: "text"; title: string; text: string[]; pair?: { image: string; caption: string }[] }
  | { kind: "pages"; title: string; text: string; file: string; url: string; design: string; live: string; designNote: string; liveNote: string }
  | { kind: "features"; title: string; items: { title: string; text: string; image: string; alt: string }[] }
  | { kind: "phones"; title: string; text: string; images: { image: string; alt: string }[] }
  | { kind: "modes"; title: string; text: string }
  | { kind: "status"; title: string; text: string; done: string[]; next: string[] };

export type Project = {
  slug: string;
  name: string;
  /** What Anik did, in a few words. */
  did: "Design" | "Build" | "Design and build" | "Design, build and content" | "Co-design";
  /** When it was made. Leave out if not sure. */
  years?: string;
  summary: string;
  /** Set to false to keep a project off the home page. Its own page stays. */
  onHome?: false;
  /** The project's own page. */
  caseStudy: {
    intro: string;
    facts: { label: string; value: string; href?: string }[];
    sections: { title: string; text?: string[]; list?: string[] }[];
    /** A longer page, block by block. When it is here, it replaces "sections" and the gallery. */
    story?: Block[];
  };
};

const figma = "https://www.figma.com/proto/";

export const projects: Project[] = [
  {
    slug: "team-developers",
    name: "Team Developers",
    did: "Design and build",
    years: "2025 to 2026",
    summary: "A real estate website where buyers can compare projects and landowners can offer their land.",
    caseStudy: {
      intro: "A real estate website in Dhaka, designed and built twice. I handed over the first version in 2025. The second is simpler and cleaner, and I’m building it now.",
      facts: [
        { label: "My role", value: "Design and development, on my own" },
        { label: "Built with", value: "Figma, WordPress, Elementor" },
        { label: "First website, 2025", value: "tdl.com.bd", href: "https://tdl.com.bd/" },
        { label: "New website, in development", value: "new.tdl.com.bd", href: "https://new.tdl.com.bd/" },
      ],
      sections: [],
      story: [
        { kind: "text", title: "Two kinds of visitors", text: ["Team Developers talks to people who want a home, and to landowners who want to build on their land. The website has to help both, without confusing either."] },
        { kind: "pages", title: "The first version", text: "I designed the homepage in Figma, then built the website in WordPress with custom post types, map popups, on-page SEO and schema.", file: "Homepage, version 1", url: "tdl.com.bd", design: "figma-2025", live: "site-2025", designNote: "The first design in Figma", liveNote: "The first website, handed over in 2025" },
        { kind: "text", title: "Why it needed to change", text: ["The client asked for something more modern, different and clean.", "The first homepage tried to say everything at once: fourteen sections, with the homes behind tabs and filters. For the new one I kept what helps people decide. It has eight."], pair: [{ image: "laptop-1", caption: "Before: the first homepage" }, { image: "laptop-2", caption: "After: the new homepage" }] },
        { kind: "pages", title: "The new version", text: "The Figma file set the direction: a calm serif, a soft background, gold for actions and large pictures of the buildings. I kept refining it while building, so the website has already moved on from the file.", file: "Homepage, version 2", url: "new.tdl.com.bd", design: "figma-2026", live: "site-2026", designNote: "The new design in Figma", liveNote: "The new website, in development" },
        {
          kind: "features",
          title: "What works better now",
          items: [
            { title: "The facts come first", text: "Bedrooms, size and handover year are on the card. Buyers can compare homes before opening a page.", image: "card", alt: "The Marwa project card with bedrooms, size and handover year" },
            { title: "Lights show what’s for sale", text: "Each building is drawn with its own floors. Where the lights are on, homes are still available.", image: "lights", alt: "A row of drawn buildings, some with lit windows" },
            { title: "Choose a floor", text: "On a project page, buyers move up and down the building, see what each floor offers and ask about that floor.", image: "floor", alt: "A building with floor 6 lit up and its details beside it" },
            { title: "A short form for landowners", text: "Four simple lines instead of a long form. The land size can be in katha, decimal or bigha.", image: "land", alt: "The landowner form with location, size, name and phone" },
            { title: "Contact starts with a question", text: "People choose what it’s about, then get the right next step, such as WhatsApp or the list of homes.", image: "contact", alt: "The contact page, asking what it is about" },
          ],
        },
        { kind: "phones", title: "On a phone", text: "The building stays in view and the main buttons stay within reach of a thumb. The row of buildings moves sideways.", images: [{ image: "phone-home", alt: "The new homepage on a phone" }, { image: "phone-projects", alt: "The new projects page on a phone" }] },
        { kind: "modes", title: "Day and night", text: "The buildings change with the mode, not only the colors. It runs on a WordPress plugin I made." },
        { kind: "status", title: "Where it is now", text: "The new website uses WordPress and Elementor. The only other plugin is my own, for day and night mode.", done: ["Homepage", "Projects", "Project details", "Contact", "Menu and footer"], next: ["About us", "Gallery", "Newsroom", "Career"] },
      ],
    },
  },
  {
    slug: "team-pharmaceuticals",
    name: "Team Pharmaceuticals",
    did: "Design, build and content",
    years: "2025 to 2026",
    summary: "The company’s first website. I started with no old site and no documents, then researched, wrote, designed and built all 14 pages.",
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
    slug: "nidle",
    name: "Nidle Smart Factory",
    did: "Design",
    years: "2023 to 2025",
    summary: "A web application for garment factories. It grew from 5 pages to more than 20, with one component library holding it together.",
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
    slug: "government-website",
    name: "Government Website and Admin System",
    did: "Co-design",
    summary: "A Bangla public website of more than 40 pages, and the admin system that runs it.",
    caseStudy: {
      intro: "A public website for a government agency in Bangladesh, and the admin system its staff use to update it. I designed it with one other designer.",
      facts: [
        { label: "My role", value: "UI/UX design, about 70% of the work" },
        { label: "Team", value: "Two designers" },
        { label: "Tools", value: "Figma" },
        { label: "Public website", value: "More than 40 pages" },
        { label: "Admin system", value: "More than 25 modules" },
      ],
      sections: [
        { title: "The problem", text: ["The agency publishes many kinds of information: notices, tenders, news, events and recruitment. Visitors need to find it quickly in Bangla, and staff need to keep it up to date themselves."] },
        { title: "What I did", text: ["Two of us designed the public website and the admin system. I did about 70% of the design work. The main content types on the site, such as notices, tenders and events, each have their own section in the admin system."] },
        { title: "The public website", list: ["A homepage that leads to services, news and contacts", "Pages for departments and regional offices", "Publications, notices of clearance, and current and archived tenders", "Photo and video galleries", "A form for reporting to the agency", "A phone directory and contact page"] },
        { title: "The admin system", list: ["Lists and forms for each content type", "Menu, header and footer settings", "Users and roles", "Recruitment, events and publications", "Login and error pages"] },
      ],
    },
  },
  {
    slug: "medicine-reminder",
    name: "Medicine Reminder",
    did: "Design",
    years: "2025",
    summary: "A mobile app for doses, prescriptions and doctor appointments.",
    caseStudy: {
      intro: "A mobile app for Team Pharmaceuticals that helps people take the right medicine at the right time.",
      facts: [
        { label: "My role", value: "UI/UX design" },
        { label: "Tools", value: "Figma" },
        { label: "Year", value: "2025" },
        { label: "Prototype", value: "Open in Figma", href: figma + "ALvhOPexlWXodOHufHkd4r/Team-Pharma-App?node-id=2205-20640&t=sbaJgNnlk6fPYMqH-1&scaling=scale-down&content-scaling=fixed&page-id=1859%3A3165&starting-point-node-id=2205%3A20640&show-proto-sidebar=1" },
      ],
      sections: [
        { title: "The problem", text: ["Medicine routines are personal and easy to get wrong. The app had to work for someone who only wants a quick look, and for someone who uses it every day."] },
        { title: "What I did", text: ["I started from a spoken brief and mapped two flows: one for guests and one for registered users. Then I designed the screens and connected them into a clickable prototype."] },
        { title: "What I designed", list: ["Scanning a code to add a medicine", "Medicine details with a clear next step", "A dose schedule set one simple question at a time", "Prescription upload", "Reminders for doctor appointments"] },
        { title: "Result", text: ["A prototype that covers both flows from start to finish."] },
      ],
    },
  },
  {
    slug: "east-west-university",
    name: "East West University",
    did: "Co-design",
    years: "2024",
    summary: "A university website of more than 20 pages.",
    caseStudy: {
      intro: "A university website with a main landing page, and a separate landing page for each department.",
      facts: [
        { label: "My role", value: "Co-design, homepage with one other designer" },
        { label: "Tools", value: "Figma" },
        { label: "Year", value: "2025" },
        { label: "Prototype", value: "Open in Figma", href: figma + "1Q1DafFS5NCUIEI9d2Zt5w/EWU?node-id=1104-3192&t=lfuYRefFcyiw2HAY-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1214%3A10138" },
      ],
      sections: [
        { title: "The problem", text: ["A university website holds a lot of information. Students need a clear path through courses, admission and campus life without feeling lost."] },
        { title: "What I did", text: ["I organized the content into page patterns that could be reused, so a department page and a club page feel like the same website. More than 20 screens are connected into a clickable prototype."] },
        { title: "What the design covers", list: ["Homepage and main landing page", "Faculty and department pages", "Student club pages", "A career section", "Contact pages"] },
        { title: "Result", text: ["A design of more than 20 pages, ready to review as a prototype."] },
      ],
    },
  },
  {
    slug: "team-security",
    name: "Team Security Services",
    did: "Design and build",
    years: "2025 to 2026",
    summary: "A security company’s website. I did half of the Figma design, then built it in WordPress.",
    caseStudy: {
      intro: "A company website for a security services provider in Bangladesh.",
      facts: [
        { label: "My role", value: "Half of the Figma design, WordPress build" },
        { label: "Tools", value: "Figma, WordPress, The7, Elementor" },
        { label: "Live site", value: "teamsecurity.com.bd", href: "https://teamsecurity.com.bd/" },
      ],
      sections: [
        { title: "The problem", text: ["The company offers many services to different kinds of clients. Each service needed its own page, and the content had to be easy to add to later."] },
        { title: "What I did", text: ["I did about half of the design in Figma, then built the site on The7 theme. Services are managed as custom post types, so a new one doesn’t need a new layout. Phones and computers each get images made for their screen size."] },
        { title: "Result", text: ["The site is live."] },
      ],
    },
  },
  {
    slug: "campaign-management",
    name: "Campaign Management System",
    did: "Design",
    summary: "Eight connected modules for web, tablet and mobile.",
    // No screens can be shown yet, so it is not on the home page.
    onHome: false,
    caseStudy: {
      intro: "A system for running marketing campaigns, designed for web, tablet and mobile.",
      facts: [
        { label: "My role", value: "UI/UX design" },
        { label: "Tools", value: "Figma" },
        { label: "Year", value: "2025" },
        { label: "Size", value: "Eight modules" },
      ],
      sections: [
        { title: "The problem", text: ["Eight connected modules had to feel like one product, and stay usable on a desktop, a tablet and a phone."] },
        { title: "What I did", text: ["I defined the structure first, then designed the data-heavy screens. The same layout patterns are used in every module, so people only learn them once."] },
        { title: "What I designed", list: ["Login with a second check, by code or face recognition", "Campaign and training management", "Employee profiles and history", "Layouts for web, tablet and mobile"] },
      ],
    },
  },
];

