export type ProjectCategory =
  | "All"
  | "Fintech"
  | "Higher Ed"
  | "Clean Energy";

export interface PassionProjectItem {
  id: string;
  title: string;
  organization: string;
  sector: string;
  status: string;
  url?: string;
  domain?: string;
  summary: string;
  role: string;
  scope: string[];
  note?: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  organization: string;
  sector: string;
  category: Exclude<ProjectCategory, "All">;
  period: string;
  url: string;
  domain: string;
  accentHex: string;
  summary: string;
  role: string;
  focus: string;
  scope: string[];
  featured?: boolean;
  status?: string;
}

export interface ExperienceItem {
  period: string;
  company: string;
  role: string;
  current?: boolean;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  period: string;
  institution: string;
  credential: string;
  note?: string;
}

export interface CapabilityColumn {
  index: string;
  title: string;
  subtitle: string;
  groups: {
    label: string;
    items: string[];
  }[];
}

export const SITE = {
  name: "Ryan Judy",
  role: "Websites, UX & Marketing Technology",
  location: "Columbus, Ohio",
  url: "https://ryan-judy.com",
  linkedin: "https://linkedin.com/in/rjudy",
  linkedinDisplay: "linkedin.com/in/rjudy",
  availability: "Open to select freelance & advisory",
  copyrightYear: 2026,
};

export const HERO = {
  eyebrow: "Columbus, Ohio · Websites, UX & MarTech",
  headlineStart: "Websites and",
  headlineItalic: "user experiences",
  headlineEnd: "built to perform at scale.",
  lead: "My work centers on how people experience websites, from research and strategic communication to the platforms, governance, and marketing technology that keep them running. Currently supporting enterprise MarTech and headless CMS platforms at Bread Financial; previously Web Channel Manager for Ohio State's flagship site, osu.edu.",
  dossier: [
    { label: "Focus", value: "Websites, Digital Strategy & Web Platforms" },
    { label: "Currently", value: "Bread Financial · MarTech Platforms" },
    {
      label: "Previously",
      value: "Ohio State, Antenna Group, CrossCountry Mortgage",
    },
    { label: "Background", value: "Strategic Communication + Full-Stack Web" },
    { label: "Availability", value: "Open to select freelance & advisory" },
  ],
};

export const PASSION_PROJECTS: PassionProjectItem[] = [
  {
    id: "currents",
    title: "Currents",
    organization: "Web App",
    sector: "Universal Media Tracker",
    status: "In Development",
    url: "https://solstice-gamma.vercel.app/",
    domain: "solstice-gamma.vercel.app",
    summary:
      "A personal web application for tracking everything you're watching, reading, listening to, and playing in one place. Built to solve my own media-tracking clutter and stay hands-on with full-stack product design and React development.",
    role: "Creator & Full-Stack Developer",
    scope: ["Full-Stack Web App", "Product Design", "React", "UI Architecture"],
  },
  {
    id: "red-brick",
    title: "Red Brick: An Ohio University Tale",
    organization: "2.5D Pixel-Art Game",
    sector: "1990s Campus Zelda-Like",
    status: "Playtest Build v0.1",
    summary:
      "A cozy, nostalgic 2.5D pixel-art Zelda-like set on 1990s Ohio University's campus in Athens, Ohio, modeled on the 1992 campus map. Instead of swords, college milestones like a Bobcat ID, The Trapper Keeper, and a Sturdy Umbrella unlock new areas and shortcuts across four academic years.",
    role: "Creator, Game Designer & Developer",
    scope: ["HTML5 Canvas", "JavaScript (ES Modules)", "2.5D Physics", "Game Design"],
    note: "Milestone 1 Vertical Slice · Local playtest build",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "osu-edu",
    index: "01",
    title: "Ohio State Enterprise Website",
    organization: "The Ohio State University",
    sector: "Higher Education",
    category: "Higher Ed",
    period: "2022 - 2025",
    url: "https://osu.edu",
    domain: "osu.edu",
    accentHex: "#BA0C2F",
    summary:
      "Led digital strategy, UX, SEO/SEM alignment, and cross-departmental web governance for osu.edu, one of the highest-traffic university websites in the country. Directed testing, personalization, and omni-channel web campaigns while partnering with IT across mobile apps and university-wide podcasting platforms.",
    role: "Web Channel Manager",
    focus:
      "Enterprise web governance, Drupal & Acquia technical audits and content standards, AB Tasty experimentation, SEO/paid search alignment (GA4, BrightEdge, SEMrush, Google Ads), plus mobile app and podcasting platform collaboration.",
    scope: [
      "Web Governance",
      "Drupal & Acquia",
      "AB Tasty",
      "BrightEdge & SEMrush",
      "UX & Content Strategy",
      "GA4 & Google Ads",
      "WCAG Accessibility",
    ],
  },
  {
    id: "buckeye-ux",
    index: "02",
    title: "Buckeye UX Design System",
    organization: "The Ohio State University",
    sector: "Higher Education · Design Systems",
    category: "Higher Ed",
    period: "2022 - 2025",
    url: "https://bux.osu.edu",
    domain: "bux.osu.edu",
    accentHex: "#4A5568",
    summary:
      "Led governance and strategic communications for Ohio State's enterprise UX design system. Partnered with product, design, and engineering teams to expand adoption across decentralized university digital properties and maintain consistent usability and WCAG accessibility standards at scale.",
    role: "Governance & Communications Lead",
    focus:
      "Design system governance, internal product communications, campus-wide adoption workflows, and usability & WCAG accessibility standards.",
    scope: [
      "Design System Governance",
      "Product Communications",
      "UX Strategy",
      "WCAG Accessibility",
    ],
  },
  {
    id: "bread-financial-pac",
    index: "03",
    title: "Payment Assistance Center",
    organization: "Bread Financial",
    sector: "Fintech / Credit",
    category: "Fintech",
    period: "2025 - Present",
    url: "https://d.comenity.net/pac/ikeaprojekt/find-account",
    domain: "d.comenity.net/pac",
    accentHex: "#0F5257",
    summary:
      "Supporting and enhancing the self-service digital experience for Bread Financial cardholders seeking payment assistance in a high-compliance fintech environment. Partnering across business, product, technology, and content teams to streamline headless content delivery and keep sensitive customer journeys clear and accessible.",
    role: "Marketing Technology Platforms Specialist",
    focus:
      "Headless content delivery (AEM & GraphQL), Adobe Workfront & Jira workflow coordination, Salesforce Marketing Cloud & API integration support, analytics, and WCAG accessibility.",
    scope: [
      "AEM & GraphQL",
      "Workfront & Jira",
      "Salesforce MC",
      "API Integration",
      "Data Analytics",
      "WCAG Accessibility",
    ],
  },
  {
    id: "crosscountry-lo-first",
    index: "04",
    title: "LO First Branch & Loan Officer Platform",
    organization: "CrossCountry Mortgage",
    sector: "Fintech / Mortgage",
    category: "Fintech",
    period: "2018 - 2021",
    url: "https://crosscountrymortgage.com/pepper-pike-oh-2039/",
    domain: "crosscountrymortgage.com",
    accentHex: "#1D3557",
    summary:
      "Led strategy and end-to-end execution of a unified web and landing page framework spanning corporate brand initiatives and hundreds of localized branch and Loan Officer channels. Built around local SEO, conversion UX, and Salesforce lead routing to turn local search traffic into qualified borrower inquiries.",
    role: "Sr. Digital Marketing Manager",
    focus:
      "Unified corporate and multi-branch web architecture across hundreds of localized channels, Kentico CMS & Salesforce CRM integration, local SEO/SEM, conversion UX, and attribution reporting.",
    scope: [
      "Multi-Branch Architecture",
      "Kentico",
      "Salesforce CRM",
      "Local SEO / SEM",
      "UX & Content Strategy",
      "Tracking & Attribution",
    ],
  },
  {
    id: "epic-cleantec",
    index: "05",
    title: "Epic Cleantec",
    organization: "Antenna Group Client",
    sector: "Clean Energy",
    category: "Clean Energy",
    period: "2021 - 2022",
    url: "https://epiccleantec.com/",
    domain: "epiccleantec.com",
    accentHex: "#2F5D46",
    summary:
      "Led website research, UX strategy, and implementation of a custom WordPress and HubSpot site for clean-water technology company Epic Cleantec. Used stakeholder discovery, audience research, and information architecture to translate technical sustainability solutions into clear commercial value and B2B lead conversion.",
    role: "Web & UX Strategist",
    focus:
      "Website & audience research, stakeholder discovery, competitive & content audits, information architecture, custom WordPress & HubSpot build, and B2B lead conversion.",
    scope: [
      "Website Research",
      "UX Strategy & IA",
      "Content Strategy",
      "Technical Requirements",
      "WordPress",
      "HubSpot",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "2025 - Present",
    company: "Bread Financial",
    role: "Marketing Technology Platforms Specialist",
    current: true,
    summary:
      "Supporting enterprise marketing technology and headless CMS platforms powering Bread Financial's customer web and mobile experiences in a high-compliance fintech environment. Partnering across product, content, and engineering teams on Adobe Experience Platform (AEP), AEM, GraphQL delivery, workflow operations, and AI-enabled search visibility.",
    highlights: [
      "Adobe Experience Platform (AEP)",
      "AEM Headless & GraphQL",
      "Adobe Brand Visibility & Agentic AI",
      "Workfront & Jira Operations",
    ],
  },
  {
    period: "2022 - 2025",
    company: "The Ohio State University",
    role: "Web Channel Manager",
    summary:
      "Managed digital strategy, UX, SEO/SEM alignment, experimentation, and cross-departmental web governance for osu.edu. Maintained enterprise technical audits and content standards via Drupal and Acquia, led Buckeye UX design system governance and communications, and collaborated with IT across mobile apps and university-wide podcasting platforms.",
    highlights: [
      "Drupal & Acquia Governance",
      "Buckeye UX Design System",
      "AB Tasty, BrightEdge & SEMrush",
      "Mobile & Podcast Platforms",
    ],
  },
  {
    period: "2021 - 2022",
    company: "Antenna Group",
    role: "Web & UX Strategist",
    summary:
      "Led website research and UX strategy at an integrated marketing and PR agency serving sustainability, clean energy, and mobility clients. Conducted stakeholder discovery, audience and competitive research, site audits, and information architecture to guide custom WordPress and HubSpot builds engineered for clear positioning and lead conversion.",
    highlights: [
      "Website & Audience Research",
      "Site Audits & Discovery",
      "Information Architecture",
      "WordPress & HubSpot",
    ],
  },
  {
    period: "2018 - 2021",
    company: "CrossCountry Mortgage, LLC",
    role: "Sr. Digital Marketing Manager",
    summary:
      "Owned websites, local SEO, SEO/SEM, CRM integrations, and inbound marketing campaigns for one of the nation's largest mortgage lenders. Led a unified web and landing page framework spanning corporate brand initiatives and hundreds of localized branch and loan officer channels, partnering across internal teams and external agencies.",
    highlights: [
      "Hundreds of Branch & LO Sites",
      "Kentico & Salesforce CRM",
      "Local SEO / SEM & Inbound",
      "Attribution & Analytics",
    ],
  },
  {
    period: "2014 - 2018",
    company: "The Young Team - Keller Williams Greater Cleveland",
    role: "Marketing Director",
    summary:
      "Directed digital, creative, and event marketing for a high-volume Keller Williams real estate team. Developed WordPress websites, implemented CRM systems, and managed marketing automations and inbound content to expand brand visibility and steady buyer/seller lead flow.",
    highlights: [
      "WordPress Web Development",
      "CRM & Automations",
      "Inbound Content & Campaigns",
      "Digital & Event Marketing",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: "2017",
    institution: "Case Western Reserve University",
    credential: "Full-Stack Web Development Certificate",
    note: "24-week intensive bootcamp (front-end & back-end frameworks)",
  },
  {
    period: "2010 - 2014",
    institution: "Ohio University",
    credential: "B.S. Journalism, Strategic Communication (Cum Laude)",
    note: "E.W. Scripps School of Journalism · Political Communication Certificate",
  },
];

export const CAPABILITIES: CapabilityColumn[] = [
  {
    index: "01",
    title: "Strategy & Governance",
    subtitle: "Structuring complex digital ecosystems so teams ship coherently.",
    groups: [
      {
        label: "Web & UX",
        items: [
          "Digital Strategy",
          "Website & Audience Research",
          "Web Governance",
          "UX Strategy",
          "Content Strategy",
          "Information Architecture",
          "Design System Governance",
        ],
      },
      {
        label: "Growth & Search",
        items: [
          "SEO / AEO / GEO",
          "Technical & Local SEO",
          "Conversion Optimization",
          "A/B Testing & Personalization",
          "Paid Media & Attribution",
          "Inbound & Email Marketing",
        ],
      },
      {
        label: "Operations",
        items: [
          "Campaign Management",
          "Marketing Automation",
          "CRM Strategy",
          "Audience Segmentation",
          "Workflow & Sprint Ops",
          "Data & Analytics",
        ],
      },
    ],
  },
  {
    index: "02",
    title: "Platforms & MarTech",
    subtitle: "Hands-on fluency across enterprise CMS, CRM, workflow, search, and analytics.",
    groups: [
      {
        label: "CMS & Experience",
        items: [
          "Adobe Experience Manager (AEM)",
          "Adobe Experience Platform (AEP)",
          "Drupal & Acquia",
          "WordPress",
          "Kentico",
        ],
      },
      {
        label: "CRM, Workflow & Automation",
        items: [
          "Salesforce",
          "Salesforce Marketing Cloud",
          "HubSpot",
          "Adobe Workfront",
          "Jira",
          "Marketo",
          "Zapier & Mailchimp",
        ],
      },
      {
        label: "Analytics, AI & Search",
        items: [
          "Google Analytics 4 & GTM",
          "Adobe Brand Visibility (LLM Optimizer)",
          "Adobe Agentic AI",
          "AB Tasty",
          "BrightEdge",
          "SEMrush",
          "Google Search Console",
          "Hotjar & Looker Studio",
          "Ahrefs & Screaming Frog",
        ],
      },
    ],
  },
  {
    index: "03",
    title: "Engineering & Web",
    subtitle: "Technical depth to collaborate closely with developers and build directly.",
    groups: [
      {
        label: "Frontend & Design",
        items: [
          "HTML5 & Semantic Markup",
          "CSS3 & Responsive Design",
          "JavaScript",
          "React.js",
          "Accessibility (WCAG)",
          "Figma, Sketch & InVision",
        ],
      },
      {
        label: "Backend & Data",
        items: [
          "Node.js",
          "GraphQL",
          "REST APIs",
          "PHP",
          "MySQL & MongoDB",
          "ASP.NET",
          "Git",
        ],
      },
      {
        label: "Channels & Creative",
        items: [
          "Google Ads",
          "Meta Business Suite",
          "Adobe Creative Suite",
          "Programmatic Advertising",
        ],
      },
    ],
  },
];

export const ABOUT = {
  eyebrow: "About",
  pullQuote:
    "Great websites pair strategic communication and intuitive user experience with solid architecture.",
  paragraphs: [
    "I'm Ryan Judy, a Columbus-based digital strategist and marketing technologist with a core focus on websites and user experience. Over the past decade, I've worked across higher education, financial services, clean energy, real estate, and agency environments, sitting in the space where strategic communication, usability, and web platforms come together.",
    "At The Ohio State University, I managed digital strategy, UX, SEO/SEM alignment, and web governance for osu.edu, guiding Buckeye UX design system adoption and collaborating across web, mobile, and podcasting channels. Today at Bread Financial, I support enterprise MarTech and headless CMS platforms (Adobe Experience Platform, AEM, and GraphQL) powering high-compliance web and mobile customer experiences.",
    "My path started in Strategic Communication at Ohio University (E.W. Scripps School of Journalism) and later an intensive full-stack web development bootcamp at Case Western Reserve University. That mix of strategic communication and engineering means I care as much about how a message lands as I do about how the CMS, GraphQL layer, and analytics behind it hold up in production.",
  ],
};
