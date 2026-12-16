/**
 * Single source of truth for site content.
 * Edit copy, links, projects, services and roles here — pages read from this file.
 */

export const site = {
  name: "Brotobros",
  url: "https://www.brotobros.com",
  tagline: "We code the future",
  title: "Web & App Development Company in Dubai & Kochi | Brotobros",
  description:
    "Brotobros is a software studio in Dubai and Kochi building websites, mobile apps, automated testing and AI solutions that fit your budget without compromising on quality.",
  email: "info@brotobros.com",
  location: "Dubai, UAE and Kochi, Kerala",
  youtube: "https://www.youtube.com/@Brotobros-yt",
} as const;

/* ───────────────────────── Offices & numbers ───────────────────────── */

export type Office = {
  city: string;
  /** Emirate or state, shown after the city. */
  region: string;
  countryCode: "AE" | "IN";
  phone: {
    display: string;
    /** Digits with country code, no plus — used for tel: and wa.me links. */
    digits: string;
  };
};

/** Both numbers take calls and WhatsApp. Order sets the order everywhere on the site. */
export const offices: Office[] = [
  { city: "Dubai", region: "UAE", countryCode: "AE", phone: { display: "+971 58 136 1438", digits: "971581361438" } },
  { city: "Kochi", region: "Kerala", countryCode: "IN", phone: { display: "+91 85929 59403", digits: "918592959403" } },
];

const whatsappGreeting = "Hi, I would like to know more about your website pricing and details.";

export const telHref = (office: Office) => `tel:+${office.phone.digits}`;
export const whatsappHref = (office: Office) =>
  `https://wa.me/${office.phone.digits}?text=${encodeURIComponent(whatsappGreeting)}`;
export const officeLabel = (office: Office) => `${office.city}, ${office.region}`;

export type SocialKey = "instagram" | "linkedin" | "x" | "facebook" | "youtube" | "threads";

export const socials: { key: SocialKey; label: string; href: string }[] = [
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/brotobros_/" },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/brotobros/" },
  { key: "x", label: "X", href: "https://x.com/brotobros_" },
  { key: "facebook", label: "Facebook", href: "https://www.facebook.com/profile.php?id=61578968018741" },
  { key: "youtube", label: "YouTube", href: "https://www.youtube.com/@Brotobros-yt" },
  { key: "threads", label: "Threads", href: "https://www.threads.com/@brotobros_" },
];

/* ───────────────────────── Navigation ───────────────────────── */

export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/works", label: "Works" },
  { href: "/contact", label: "Contact" },
] as const;

export const companyNav = [
  { href: "/blog", label: "Blog" },
  { href: "/careers", label: "Careers" },
] as const;

/* ───────────────────────── Home ───────────────────────── */

export const heroPromises = [
  { icon: "code", label: "Full-stack under one roof" },
  { icon: "wallet", label: "Quotes that fit your budget" },
  { icon: "globe", label: "Dubai and Kochi, working worldwide" },
  { icon: "support", label: "Support after launch" },
] as const;

export const intro = {
  statement:
    "When you need a website that fits perfectly within your budget without compromising on quality, we are here to bring your vision to life.",
  connectTitle: "How we connect you",
  connect:
    "Reach your audience in the smartest way possible — with strategies tailored to your goals, designs that inspire trust, and technology that delivers results. We help you bridge the gap between your vision and your customers, making every interaction count.",
};

/* ───────────────────────── Projects ───────────────────────── */

export type ProjectShot = {
  /** Screenshot in /public/work. */
  src: string;
  /** Describes the screen — used as alt text and caption. */
  caption: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  name: string;
  client: string;
  category: string;
  /** One line for cards, carousels and metadata. */
  summary: string;
  /** Intro paragraphs for the project page. */
  overview: string[];
  /** What the build includes, shown on the project page. */
  highlights: { title: string; body: string }[];
  url: string;
  /** Shown in the card artwork's address bar. */
  domain: string;
  /** Optional note under the live link, e.g. while a domain is being set up. */
  linkNote?: string;
  /** Short pills on the Works cards. */
  tags: string[];
  /** Tech stack, when known. */
  stack?: string[];
  /** Accent pair for the card artwork and the project page. */
  accent: [string, string];
  /** Real screenshots; the first is the cover. */
  shots: [ProjectShot, ...ProjectShot[]];
};

const shot = (src: string, caption: string, height = 868): ProjectShot => ({ src, caption, width: 1374, height });

export const projects: Project[] = [
  {
    slug: "carnation",
    name: "Car Nation",
    client: "Car Nation Auto Garage, Abu Dhabi",
    category: "Business website",
    summary:
      "A bold website for an Abu Dhabi auto garage — repairs, detailing, recovery and pickup, with quick WhatsApp contact.",
    overview: [
      "Car Nation is an auto garage in Abu Dhabi offering repairs, detailing, recovery and pickup.",
      "We built a dark, high-contrast site with a cinematic opening, a bold services band and contact links that stay on screen while visitors browse.",
    ],
    highlights: [
      { title: "Cinematic opening", body: "A full-screen hero with the Car Nation Auto Garage mark and a clear promise to drivers." },
      { title: "Services you can't miss", body: "Diagnostics, body works and painting run across the page in large moving type." },
      { title: "Contact within reach", body: "The phone number sits in the header, with WhatsApp and social links pinned to the side." },
      { title: "Built for phones", body: "Layouts adapt from small phones to wide desktops, so the garage looks sharp on any screen." },
    ],
    url: "http://carnationauh.com/",
    domain: "carnationauh.com",
    tags: ["Web design", "Responsive build", "SEO-ready"],
    accent: ["#ff5a36", "#f2389c"],
    shots: [
      shot("/work/carnation.jpg", "Car Nation home page with the auto garage hero", 816),
      shot("/work/carnation-services.jpg", "Services band: diagnostics, body works and painting", 703),
    ],
  },
  {
    slug: "flyway",
    name: "Flyway",
    client: "Flyway Travel, Abu Dhabi",
    category: "Travel platform",
    summary:
      "A travel and visa services website for an Abu Dhabi agency, with 26 services and a dedicated guide for each major visa.",
    overview: [
      "Flyway Travel is an Abu Dhabi agency handling flights, hotels, holidays, visas and immigration paperwork for travellers across the UAE.",
      "We built a motion-rich web app where every service has its own photo card, and the most requested visas — Schengen, UK, USA, Canada, Australia and Japan — get pages with documents, processing times and a downloadable application form.",
    ],
    highlights: [
      { title: "26 services, one grid", body: "Each service is a photo card with a short pitch and what's included, linking to contact or its own page." },
      { title: "Visa guides", body: "Country pages cover visa types, required documents and processing time, with the application form to download." },
      { title: "Colour and motion", body: "Gradient sections and animated cards keep a long list of services easy to browse." },
      { title: "A way to ask on every page", body: "A call prompt, WhatsApp and social links follow travellers through the site." },
    ],
    url: "https://www.flywaytraveluae.com/",
    domain: "flywaytraveluae.com",
    tags: ["React", "Vite", "Framer Motion", "Tailwind CSS"],
    stack: ["React", "Vite", "Tailwind CSS", "React Router", "Framer Motion", "EmailJS"],
    accent: ["#f47a20", "#ffc24b"],
    shots: [
      shot("/work/flyway.jpg", "Flyway services grid with photo cards"),
      shot("/work/flyway-schengen.jpg", "Schengen visa guide with visa types, documents and processing time"),
      shot("/work/flyway-approach.jpg", "How Flyway plans a trip, step by step"),
    ],
  },
  {
    slug: "spekora",
    name: "Spekora",
    client: "Spekora, Kochi",
    category: "Speaker booking platform",
    summary:
      "A platform where colleges and organisations find and book seminar speakers, and speakers build profiles to get invited.",
    overview: [
      "Spekora connects colleges, universities, schools and NGOs with experienced speakers for seminars, online or in person.",
      "We built the web platform: topic search on the home page, a speakers directory with category, subcategory and city filters, and separate sign-ups for institutions and speakers.",
    ],
    highlights: [
      { title: "Search by topic", body: "Visitors start from a search box and popular topics, then go straight to matching speakers." },
      { title: "Filterable directory", body: "The speakers page narrows results by category, subcategory and city." },
      { title: "Two sides, one platform", body: "Institutions register to send booking requests; speakers join to list their topics and experience." },
      { title: "The story, told clearly", body: "About, mission and how-it-works pages explain the process for colleges and speakers alike." },
    ],
    url: "https://spekora-frontend.vercel.app/",
    domain: "spekora.com",
    linkNote: "spekora.com and spekora.in are on the way. This link opens the live preview.",
    tags: ["Web platform", "Search & filters", "User accounts"],
    accent: ["#16e0a6", "#1fb6ff"],
    shots: [
      shot("/work/spekora.jpg", "Spekora home page with topic search"),
      shot("/work/spekora-speakers.jpg", "Speakers directory with filters"),
      shot("/work/spekora-about.jpg", "About Spekora page"),
    ],
  },
  {
    slug: "voxy",
    name: "Voxy",
    client: "Voxy",
    category: "E-commerce store",
    summary:
      "An online football store with boot, ball and glove collections, product search and filters, wishlists and user accounts.",
    overview: [
      "Voxy is an online store for football gear: boots, balls and goalkeeper gloves.",
      "We designed and built the storefront, from a home page that leads with new-season products to a shop with search and filters, wishlists and customer accounts.",
    ],
    highlights: [
      { title: "Collections", body: "Boots, balls and gloves grouped so shoppers reach the right gear quickly." },
      { title: "Search and filters", body: "The shop pairs a search box with filters to narrow the catalogue." },
      { title: "Wishlist and cart", body: "Shoppers save favourites and reach their cart from the header on every page." },
      { title: "Customer accounts", body: "Sign-in from the header lets returning customers pick up where they left off." },
    ],
    url: "http://voxy.ansilrahman.in/",
    domain: "voxy.ansilrahman.in",
    tags: ["E-commerce", "Product catalogue", "User accounts"],
    accent: ["#2ee6d6", "#7b2ff7"],
    shots: [
      shot("/work/voxy.jpg", "Voxy home page leading with new-season gear", 816),
      shot("/work/voxy-shop.jpg", "Shop page with search and filters", 816),
    ],
  },
  {
    slug: "adrita-sarkar",
    name: "Adrita Sarkar",
    client: "Adrita Sarkar, Dubai",
    category: "Personal portfolio",
    summary: "A portfolio for a Dubai-based SEO executive, led by an animated 3D character of Adrita who greets visitors.",
    overview: [
      "Adrita Sarkar is an SEO and digital marketing executive based in Dubai.",
      "We built her portfolio around an interactive hero: an animated 3D Adrita at her laptop who says hello when you click. The rest of the site walks through her expertise, skills, career from Kolkata to Dubai, certifications and a contact form.",
    ],
    highlights: [
      { title: "Interactive hero", body: "Animated character videos of Adrita respond to a “Say hello” button, with sound if you want it." },
      { title: "Expertise as cards", body: "SEO, paid media, content and analytics shown as a stacked set of cards." },
      { title: "Career timeline", body: "Education and work from Kolkata to Dubai laid out as one journey." },
      { title: "Credentials", body: "Google certifications scroll past in a marquee, with further courses listed below." },
    ],
    url: "https://adritasarkar.com/",
    domain: "adritasarkar.com",
    tags: ["Web design", "Interactive hero", "Next.js"],
    stack: ["Next.js", "Tailwind CSS"],
    accent: ["#ff4e50", "#ffb199"],
    shots: [
      shot("/work/adrita.jpg", "Interactive hero with the 3D character of Adrita"),
      shot("/work/adrita-about.jpg", "About section with an ID-card profile"),
      shot("/work/adrita-expertise.jpg", "Expertise shown as stacked cards"),
    ],
  },
  {
    slug: "ansil-rahman",
    name: "Ansil Rahman",
    client: "Ansil Rahman, Dubai",
    category: "Personal portfolio",
    summary: "A developer portfolio with an animated network hero, a typed intro and a work gallery linking to live sites and code.",
    overview: [
      "Ansil Rahman is a full-stack developer in Dubai and one of the Brotobros crew.",
      "His portfolio opens on a dark, animated network scene with a typed introduction, then moves through services, a project gallery with live and GitHub links, an about page with skills and qualifications, testimonials and contact.",
    ],
    highlights: [
      { title: "Animated hero", body: "A 3D network background and a typed name set the tone in the first second." },
      { title: "Side navigation", body: "An icon rail keeps every page one click away." },
      { title: "Work gallery", body: "Projects shown as cards, each with links to the live site and the GitHub repository." },
      { title: "About in tabs", body: "Counting stats plus tabs for skills and tools, personal info and qualifications." },
    ],
    url: "https://www.ansilrahman.in/",
    domain: "ansilrahman.in",
    tags: ["Web design", "Animation", "Portfolio"],
    accent: ["#ff2b45", "#6d5cff"],
    shots: [
      shot("/work/ansil.jpg", "Hero with the animated network and typed intro"),
      shot("/work/ansil-work.jpg", "Work gallery with project cards"),
      shot("/work/ansil-about.jpg", "About page with stats and skills"),
    ],
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

/* ───────────────────────── Services ───────────────────────── */

export type ServiceIcon = "fullstack" | "mobile" | "testing" | "ml" | "support";

export type Service = {
  slug: string;
  icon: ServiceIcon;
  title: string;
  description: string;
  capabilities: string[];
  /** Longer copy for the services page. */
  overview: string;
  deliverables: string[];
  tools: string[];
  goodFor: string;
};

export const services: Service[] = [
  {
    slug: "full-stack-development",
    icon: "fullstack",
    title: "Full-Stack Development",
    description:
      "We handle frontend, backend, databases, APIs, and deployment — delivering complete, ready-to-use solutions in one place.",
    capabilities: ["Frontend", "Backend", "Databases", "APIs", "Deployment"],
    overview:
      "From marketing websites to complex web apps, we plan the architecture, build the frontend and backend, connect your data and ship it to production — one team, start to finish.",
    deliverables: [
      "Responsive websites and landing pages",
      "Custom web apps and dashboards",
      "REST and GraphQL APIs",
      "Database design and integrations",
      "Authentication and payments",
      "Cloud deployment and CI/CD",
    ],
    tools: ["Next.js", "React", "Node.js", "NestJS", "TypeScript", "PostgreSQL", "MongoDB", "Vercel"],
    goodFor: "Startups launching an MVP, businesses replacing an outdated site, and teams that need an internal tool.",
  },
  {
    slug: "mobile-app-development",
    icon: "mobile",
    title: "Mobile App Development",
    description:
      "We build fast, intuitive apps for Android, iOS, and cross-platform — no crashes, no clutter, just apps users love.",
    capabilities: ["Android", "iOS", "Cross-platform"],
    overview:
      "We design and build mobile apps that feel native on every device, connect them to your backend, and take them all the way through store release.",
    deliverables: [
      "Android and iOS apps",
      "Cross-platform apps from one codebase",
      "App UI and UX design",
      "Push notifications and offline support",
      "API and backend integration",
      "App Store and Google Play release",
    ],
    tools: ["Flutter", "React Native", "Kotlin", "Swift", "Firebase"],
    goodFor: "Businesses taking a service mobile, and products that need an app alongside their web platform.",
  },
  {
    slug: "automation-testing",
    icon: "testing",
    title: "Automation Testing",
    description:
      "We build automated QA systems that catch bugs early — enabling faster releases, lower costs, and confident launches.",
    capabilities: ["End-to-end tests", "CI pipelines", "Regression suites"],
    overview:
      "We set up automated tests around the parts of your product that matter most, run them on every change, and report results in plain language.",
    deliverables: [
      "Test strategy and coverage plan",
      "End-to-end UI test suites",
      "API and integration tests",
      "Regression testing on every release",
      "CI pipeline integration",
      "Readable test reports",
    ],
    tools: ["Playwright", "Selenium", "Cypress", "Jest", "GitHub Actions"],
    goodFor: "Teams shipping often, products with critical flows like sign-up or checkout, and apps with recurring bugs.",
  },
  {
    slug: "machine-learning-solutions",
    icon: "ml",
    title: "Machine Learning Solutions",
    description:
      "From chatbots to predictive analytics, we add AI that learns, adapts, and delivers better results over time.",
    capabilities: ["Chatbots", "Predictive analytics", "AI integrations"],
    overview:
      "We add practical AI to your product — assistants that answer customers, models that forecast and recommend, and automations that take repetitive work off your team.",
    deliverables: [
      "AI chatbots and assistants",
      "Predictive analytics and forecasting",
      "Recommendation features",
      "Document and data processing",
      "LLM features in existing products",
      "Model monitoring and improvement",
    ],
    tools: ["Python", "TensorFlow", "PyTorch", "LangChain", "LLM APIs"],
    goodFor: "Businesses with data they're not using yet, and products that need smarter search, support or automation.",
  },
  {
    slug: "maintenance-and-support",
    icon: "support",
    title: "Maintenance & Tech Support",
    description:
      "We provide updates, fixes, and optimizations to keep your tech running like new long after launch.",
    capabilities: ["Updates", "Bug fixes", "Performance tuning"],
    overview:
      "We look after your website or app after launch — keeping it secure, fast and up to date, and fixing issues before your customers notice them.",
    deliverables: [
      "Security and dependency updates",
      "Bug fixes and troubleshooting",
      "Performance and Core Web Vitals tuning",
      "Uptime monitoring",
      "Content and feature updates",
      "Backups and recovery",
    ],
    tools: ["Vercel", "Docker", "Google Cloud", "GitHub Actions"],
    goodFor: "Live sites and apps without an in-house developer, and products inherited from another team.",
  },
];

export const serviceOptions = [
  "Website",
  "Web app",
  "Mobile app",
  "Automation testing",
  "AI / ML",
  "Maintenance",
] as const;

export const faqs = [
  {
    title: "How much does a project cost?",
    body: "It depends on scope. After a short call we send a fixed quote with a clear breakdown, sized to your budget — you'll know the total before any work starts.",
  },
  {
    title: "How long does it take?",
    body: "Timelines depend on what we're building. Your quote includes a schedule with milestones, and you'll see progress every week.",
  },
  {
    title: "Will I talk to the developers directly?",
    body: "Yes. You work directly with the people designing and building your product — no account managers in between.",
  },
  {
    title: "Can you take over an existing project?",
    body: "Yes. We start with a review of the code and setup, fix anything urgent, then plan improvements with you.",
  },
  {
    title: "Do you work with clients in other countries?",
    body: "Yes. We're based in Dubai and Kochi and work with clients wherever they are, scheduling calls around your time zone.",
  },
  {
    title: "What happens after launch?",
    body: "We offer ongoing maintenance and support — updates, fixes and improvements — so your product keeps running like new.",
  },
];

/* ───────────────────────── About ───────────────────────── */

export const about = {
  heading: "More than a tech team — your partners in building a stronger digital presence.",
  items: [
    {
      title: "Why choose Brotobros?",
      body: "At Brotobros, our passion is turning bold ideas into high-performance digital products. From pixel-perfect designs to AI-powered solutions, we blend creativity and technology to deliver results that stand out. Whether you're launching a startup, scaling your business, or upgrading your tech, we bring the skills, tools, and vision to make it happen.",
    },
    {
      title: "Our story",
      body: "Brotobros started as a group of developer friends building things together. Today we take on client work as one tight team — you talk directly to the people designing and writing your product, with no layers in between.",
    },
    {
      title: "How we work",
      body: "Short feedback loops. We agree scope and budget up front, share progress every week, and ship in small, testable releases so you see your product take shape early.",
    },
    {
      title: "Our mission",
      body: "Make quality software affordable for startups and growing businesses — fast, well-built products without agency overheads.",
    },
  ],
  stats: [
    { value: 3, suffix: "", label: "Live client launches" },
    { value: 5, suffix: "", label: "Services under one roof" },
    { value: 100, suffix: "%", label: "Remote, working worldwide" },
  ],
  values: [
    {
      icon: "pricing",
      title: "Honest pricing",
      body: "Clear quotes up front, sized to your budget. No surprise invoices halfway through.",
    },
    {
      icon: "direct",
      title: "Direct access",
      body: "You talk to the developers building your product, not a chain of account managers.",
    },
    {
      icon: "quality",
      title: "Quality by default",
      body: "Tested code, accessible interfaces and fast pages are part of every build — not paid extras.",
    },
    {
      icon: "partner",
      title: "In it for the long run",
      body: "We stay on after launch with updates, fixes and improvements as your business grows.",
    },
  ],
} as const;

export const process = [
  {
    title: "Discover",
    description: "We learn your goals, your users and your budget, then agree scope and a timeline together.",
    points: ["Goals and audience", "Scope and budget", "Milestones"],
  },
  {
    title: "Design",
    description: "Wireframes and interface designs you can click through before any production code is written.",
    points: ["Wireframes", "UI design", "Clickable prototype"],
  },
  {
    title: "Build",
    description: "Frontend, backend and integrations, shipped in weekly increments and covered by automated tests.",
    points: ["Weekly releases", "Automated testing", "Progress demos"],
  },
  {
    title: "Launch & support",
    description: "We deploy, monitor and keep improving your product after it goes live.",
    points: ["Deployment", "Monitoring", "Ongoing updates"],
  },
];

/* ───────────────────────── Contact ───────────────────────── */

export const contact = {
  heading: "Let's talk tech",
  hook: "Got an idea? A stubborn bug? Or a bold startup dream?",
  body: "We're here to turn your vision into reality — with code that works and design that wows. Whether you need a brand-new project, a collaboration, or a tech rescue mission, Brotobros is ready to jump in.",
};

/* ───────────────────────── Careers ───────────────────────── */

export type Role = {
  slug: string;
  title: string;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  location: string;
  summary: string;
};

/**
 * Open positions. Leave empty when you aren't hiring — the page shows a
 * general-application message instead. Example:
 * { slug: "frontend-developer", title: "Frontend Developer (React / Next.js)", type: "Full-time",
 *   location: "Remote", summary: "Build fast, accessible interfaces for client websites and apps." }
 */
export const openRoles: Role[] = [];

export const careerPerks = [
  { icon: "remote", title: "Remote-first", body: "Work from anywhere. We collaborate online across time zones." },
  { icon: "real", title: "Real client work", body: "Ship websites, apps and AI features that real businesses rely on." },
  { icon: "learn", title: "Learn together", body: "Pair on hard problems, review each other's code and pick up new tools as a team." },
  { icon: "grow", title: "Grow with us", body: "We're just getting started — early teammates help shape how Brotobros works." },
] as const;
