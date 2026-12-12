export const EMAIL = "duasaeed641@gmail.com";

export const LINKS = {
  email: `mailto:${EMAIL}`,
  github: "https://github.com/Dua-Saeed641",
  linkedin: "https://www.linkedin.com/in/dua-saeed-9b9012280/",
  orcid: "https://orcid.org/0009-0003-4871-0546",
  medium: "https://medium.com/@duasaeed641",
  // Drop a file at public/resume.pdf to make the Resume buttons work.
  resume: "/resume.pdf",
  paper: "https://www.sciencedirect.com/science/article/pii/S2352711026007806",
} as const;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/resume", label: "Resume" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export type TimelineItem = {
  date: string;
  title: string;
  subtitle: string;
  open: { heading: string; bullets: string[]; chips?: string[] };
};

export const TIMELINE: TimelineItem[] = [
  {
    date: "Present",
    title: "Web Front-End Developer",
    subtitle: "Freelance · India",
    open: {
      heading: "$ what i do",
      bullets: [
        "Build responsive, clean front-end websites for clients.",
        "Turn designs into working pages and keep them fast and accessible.",
      ],
      chips: ["HTML", "CSS", "JavaScript", "Responsive design", "Figma to code"],
    },
  },
  {
    date: "2023 – Present",
    title: "B.S. in Data Science and Applications",
    subtitle: "IIT Madras · India · Foundation level completed",
    open: {
      heading: "$ foundational level, completed dec 2024",
      bullets: [
        "Foundational Level Certificate in Programming and Data Science, IIT Madras BS Degree (30 Dec 2024).",
        "IITM BS workshops, Oct 2026: MongoDB with Node.js (Certificate of Excellence) and Introduction to LangChain: Chains, Retrieval and RAG.",
      ],
      chips: ["Python", "Mathematics", "MongoDB", "Node.js", "Express.js", "REST APIs", "LangChain", "RAG"],
    },
  },
  {
    date: "2023 – Present",
    title: "B.Tech in Computer Science Engineering",
    subtitle: "Maharshi Dayanand University · India · CGPA 8.2 · batch of 2027",
    open: {
      heading: "$ what i study",
      bullets: [
        "Core CS with a focus on data: databases, structures and algorithms, systems.",
        "Research paper published in 2026 and hackathon podiums along the way.",
      ],
      chips: ["DBMS", "DSA", "Python", "Operating Systems", "OOP", "Computer Networks", "Compiler Design", "AI", "Advanced Java", "Web Tech"],
    },
  },
  {
    date: "2020 – 2022",
    title: "Class X, XII",
    subtitle: "Cambridge School, Sriniwaspuri · New Delhi, India",
    open: {
      heading: "$ schooling",
      bullets: ["Secondary and senior secondary education in New Delhi."],
    },
  },
];

export type Project = {
  dir: string;
  title: string;
  desc: string;
  tree: string[]; // first line is the root folder
  stack: string[];
  repo: string; // path after github.com/
  thumb: { src: string; w: number; h: number; caption: string; href?: string };
};

export const PROJECTS: Project[] = [
  {
    dir: "lunaratlas",
    title: "LunarAtlas",
    desc: "Chandrayaan-3 LIBS data pipeline: ingest, clean, store, serve. Published in SoftwareX.",
    tree: ["lunaratlas/", "|-- ingest/   CSV + PDS4 XML", "|-- store/    PostgreSQL", "`-- api/      FastAPI"],
    stack: ["python", "postgresql", "fastapi"],
    repo: "Dua-Saeed641/LunarAtlas",
    thumb: { src: "/img/paper-page.png", w: 230, h: 325, caption: "paper.pdf  ·  page 1", href: LINKS.paper },
  },
  {
    dir: "phanesys-data-engine",
    title: "Phanesys Data Engine",
    desc: "Local-first data engine: raw JSON to clean records, chunks, graph and embeddings, served by hybrid retrieval.",
    tree: ["phanesys/", "|-- pipeline/   DAG runner", "|-- retrieval/  RRF + rerank", "`-- data/       SQLite + LanceDB"],
    stack: ["python", "sqlite", "lancedb", "fastapi"],
    repo: "Dua-Saeed641/Phanesys-Data-Engine",
    thumb: { src: "/img/thumb-phanesys.png", w: 330, h: 215, caption: "architecture.png" },
  },
  {
    dir: "client-retention",
    title: "Client Retention",
    desc: "Retention and revenue analysis for Astita Media: what really keeps clients.",
    tree: ["client-retention/", "|-- correlation/", "|-- cohort/", "`-- time-series/"],
    stack: ["analytics", "cohort", "time-series"],
    repo: "Dua-Saeed641/Business-Data-Management-for-Astita-Media",
    thumb: { src: "/img/thumb-retention.png", w: 330, h: 215, caption: "dashboard.png" },
  },
  {
    dir: "trek-manager",
    title: "Trek Manager",
    desc: "Role-based trek booking app with admin, staff and trekker dashboards.",
    tree: ["trek-manager/", "|-- admin/", "|-- staff/", "`-- trekker/"],
    stack: ["flask", "sqlalchemy", "chart.js"],
    repo: "Dua-Saeed641/trekking-management-application",
    thumb: { src: "/img/thumb-trek.png", w: 330, h: 215, caption: "dashboard.png" },
  },
  {
    dir: "netbanking",
    title: "Netbanking",
    desc: "Netbanking system for customers, officers and admins with role-based access.",
    tree: ["netbanking/", "|-- customer/", "|-- officer/", "`-- admin/"],
    stack: ["flask", "sqlalchemy", "sqlite"],
    repo: "Dua-Saeed641/Netbanking-Web-Application",
    thumb: { src: "/img/thumb-netbanking.png", w: 330, h: 215, caption: "dashboard.png" },
  },
  {
    dir: "resolvyn",
    title: "Resolvyn",
    desc: "Multi-agent AI support system where risky actions wait for human approval.",
    tree: ["resolvyn/", "|-- agents/", "|-- engine/", "|-- backend/", "`-- frontend/"],
    stack: ["python", "fastapi", "langgraph"],
    repo: "Dua-Saeed641/Resolvyn",
    thumb: { src: "/img/thumb-resolvyn.png", w: 330, h: 215, caption: "dashboard.png" },
  },
];

export const ACHIEVEMENTS = [
  {
    date: "2026",
    title: "Published in SoftwareX: LunarAtlas, Chandrayaan-3 LIBS data pipeline",
    link: { label: "Read paper", href: LINKS.paper },
    img: { src: "/img/paper-page.png", w: 130, h: 184, bordered: true },
  },
  {
    date: "Apr 2026",
    title: "Matrix 3.0 Hackathon: 2nd position",
    link: { label: "GitHub", href: "https://github.com/Dua-Saeed641/NyayaAI" },
    img: { src: "/img/matrix-30.png", w: 130, h: 80, bordered: false },
  },
  {
    date: "Sep 2026",
    title: "Ctrl+Alt+Hack: 3rd position",
    link: { label: "GitHub", href: "https://github.com/Dua-Saeed641/Resolvyn" },
    img: { src: "/img/ctrl-alt-hack.png", w: 130, h: 101, bordered: false },
  },
] as const;

export const RESUME = {
  summary:
    "Computer Science student who enjoys turning raw, fragmented data into structured systems and meaningful insights. My work spans scientific data ingestion, business analytics, and database-driven applications, with hands-on experience in Python, SQL, PostgreSQL, and data visualization. Seeking opportunities in Data Engineering and Data Analytics.",
  skills: [
    ["Analytics & Reporting", "Data Storytelling, Segmentation Analysis, ROI/Revenue Analysis, Correlation & Trend Analysis"],
    ["Statistics & Modeling", "Statistics & Probability, Regression Analysis, Predictive Modeling, Data Mining, A/B Testing"],
    ["Visualization & BI", "Power BI, Tableau, Excel (Pivot Tables, VLOOKUP), Google Sheets"],
    ["Languages", "Python (Pandas, NumPy), SQL, Java"],
    ["Databases", "MySQL, SQLite, PostgreSQL, Data Warehousing"],
    ["Data Engineering", "Data Ingestion, ETL Pipelines, Data Cleaning & Wrangling, Schema Design"],
    ["Backend & APIs", "Flask, FastAPI, REST API Development, SQLAlchemy"],
    ["Frontend & Tools", "HTML, CSS, Bootstrap, Git, GitHub"],
  ],
  projects: [
    {
      title: "Client Retention & Revenue Analysis",
      meta: "Astita Media · Jun 2026",
      bullets: [
        "Used correlation analysis to find revision count and delivery speed had minimal impact on client retention.",
        "Applied cohort and revenue analysis to show lower-volume Ad projects generated more revenue per project than high-volume Reels.",
        "Used descriptive and time-series analysis to identify revenue concentration and a 7-month period where fixed costs exceeded revenue.",
      ],
      github: "https://github.com/Dua-Saeed641/Business-Data-Management-for-Astita-Media",
    },
    {
      title: "Banking Management System",
      meta: "Python, Flask, SQLAlchemy, PostgreSQL · Jul 2026",
      bullets: [
        "Built a database-driven banking application for managing customer accounts, transactions, and core banking operations.",
        "Developed authentication, account management, deposits, withdrawals, and transaction workflows with input validation.",
        "Implemented CRUD operations using SQLAlchemy with structured workflows for reliable transaction and account management.",
      ],
      github: "https://github.com/Dua-Saeed641/Netbanking-Web-Application",
    },
    {
      title: "LunarAtlas",
      meta: "Python, PostgreSQL, XML, FastAPI · 2026",
      bullets: [
        "Built a pipeline to ingest unstructured Chandrayaan-3 LIBS CSV and PDS4 XML data into a structured, queryable format.",
        "Cleaned and normalized raw spectral and metadata records into a consistent data model.",
        "Designed PostgreSQL storage and an API-ready layer for fast frontend data retrieval and visualization.",
      ],
      github: "https://github.com/Dua-Saeed641/LunarAtlas",
    },
  ],
  education: [
    { title: "B.S. in Data Science and Applications", sub: "IIT Madras · India", date: "2023 – Present" },
    { title: "B.Tech in Computer Science Engineering", sub: "Maharshi Dayanand University · India · CGPA 8.2 · batch of 2027", date: "2023 – Present" },
    { title: "Class X, XII", sub: "Cambridge School, Sriniwaspuri · New Delhi, India", date: "2020 – 2022" },
  ],
  achievements: [
    { title: "Matrix 3.0 Hackathon: 2nd position", sub: "Apr 2026 · Secured 2nd place in a 36-hour hackathon for building a legal-tech platform.", github: "https://github.com/Dua-Saeed641/NyayaAI" },
    { title: "Ctrl+Alt+Hack: 3rd position", sub: "Sep 2026 · Secured 3rd place at Ctrl+Alt+Hack 2026.", github: "https://github.com/Dua-Saeed641/Resolvyn" },
  ],
} as const;

export const CONTACT_ROWS = [
  { label: "EMAIL", text: EMAIL, href: LINKS.email },
  { label: "LINKEDIN", text: "linkedin.com/in/dua-saeed-9b9012280", href: LINKS.linkedin },
  { label: "GITHUB", text: "github.com/Dua-Saeed641", href: LINKS.github },
  { label: "ORCID", text: "orcid.org/0009-0003-4871-0546", href: LINKS.orcid },
  { label: "MEDIUM", text: "medium.com/@duasaeed641", href: LINKS.medium },
] as const;

export const BLOG_POST = {
  date: "22 Nov 2026 · Medium",
  title: "What Breaks in a RAG Pipeline When Real Data Arrives",
  desc: "What goes wrong in the ingestion layer of a local-first RAG system: missing records, duplicates, misattributed quoted replies, poor chunking, watermark and timezone bugs, and how to evaluate retrieval honestly.",
  href: "https://medium.com/@duasaeed641/it-isnt-hallucinating-it-s-retrieving-the-wrong-thing-cd392b4cdf0d",
} as const;
