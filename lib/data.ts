export const EMAIL = "duasaeed641@gmail.com";

export const LINKS = {
  // Opens a Gmail compose window instead of the computer's default mail app (Outlook).
  email: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`,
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
  open: { lines: string[]; links?: { label: string; href: string }[] };
};

export const TIMELINE: TimelineItem[] = [
  {
    date: "Present",
    title: "Web Front-End Developer",
    subtitle: "Freelance · India",
    open: {
      lines: ["Responsive, fast client websites"],
    },
  },
  {
    date: "2023 – Present",
    title: "B.S. in Data Science and Applications",
    subtitle: "IIT Madras · India",
    open: {
      lines: ["Maths and Statistics", "Python, DSA, DBMS, SQL", "App Development (MAD I and II), Java", "Business Data Management"],
      links: [
        {
          label: "MAD I project: Trekking management app",
          href: "https://github.com/Dua-Saeed641/trekking-management-application",
        },
        {
          label: "BDM project: Astita Media analysis",
          href: "https://github.com/Dua-Saeed641/Business-Data-Management-for-Astita-Media",
        },
      ],
    },
  },
  {
    date: "2023 – Present",
    title: "B.Tech in Computer Science Engineering",
    subtitle: "Maharshi Dayanand University · India · CGPA 8.2 · batch of 2027",
    open: {
      lines: ["DSA, DBMS, Operating Systems, Networks", "Python, Java, AI, Web Technologies", "Minor project: Phanesys, a local-first AI assistant"],
    },
  },
  {
    date: "2020 – 2022",
    title: "Class X, XII",
    subtitle: "Cambridge School, Sriniwaspuri · New Delhi, India",
    open: { lines: ["Physics, Chemistry, Maths, Computer Science", "Python and SQL"] },
  },
];

export type Project = {
  dir: string;
  title: string;
  headline: string;
  desc: string;
  stats: { value: string; label: string; note: string }[];
  stack: string[];
  repo?: string; // path after github.com/; leave out while the repo is not public
  live?: string;
  shot?: { src: string; w: number; h: number; label?: string; fit?: "cover" | "contain"; href?: string };
  report?: string;
  logo?: string;
  mark?: string; // lettering shown when there is no logo file
  diagram: { label: string; src: string; w: number; h: number };
  conclusions?: string[];
};

export const PROJECTS: Project[] = [
  {
    dir: "lunaratlas",
    title: "LunarAtlas",
    headline: "Raw moon data, made queryable.",
    desc: "An open pipeline that turns Chandrayaan-3 LIBS archives into PostgreSQL records and an interactive spectrum viewer.",
    stats: [
      { value: "613", label: "Spectra", note: "Processed from the raw ISRO archive" },
      { value: "1.28M", label: "Data points", note: "Cleaned and held in the production database" },
    ],
    live: "https://lunaratlas.in",
    shot: { src: "/projects/lunaratlas-live.jpg", w: 1280, h: 809 },
    stack: ["python", "postgresql", "fastapi"],
    repo: "Dua-Saeed641/LunarAtlas",
    logo: "/projects/lunaratlas-logo.png",
    diagram: { label: "system design", src: "/projects/lunaratlas-design.svg", w: 760, h: 500 },
  },
  {
    dir: "phanesys",
    title: "Phanesys",
    headline: "All your apps, one assistant.",
    desc: "A local-first AI assistant that reads your connected apps and files, and answers from them on your own machine.",
    stats: [
      { value: "4", label: "Data stores", note: "MongoDB, PostgreSQL, Qdrant and Neo4j" },
      { value: "100%", label: "Local", note: "Models run through Ollama; no data leaves the machine" },
    ],
    stack: ["python", "qdrant", "neo4j", "ollama"],
    mark: "P",
    diagram: { label: "system design", src: "/projects/phanesys-design.svg", w: 900, h: 640 },
  },
  {
    dir: "retention",
    title: "Client Retention",
    headline: "Why clients stay, and why they leave.",
    desc: "A study of retention, delivery and profit for a video editing agency, with recommendations.",
    stats: [
      { value: "338", label: "Projects", note: "Delivery records analysed" },
      { value: "12", label: "Clients", note: "Compared across active and churned cohorts" },
    ],
    stack: ["analytics", "cohort", "time-series"],
    repo: "Dua-Saeed641/Business-Data-Management-for-Astita-Media",
    report: "https://github.com/Dua-Saeed641/Business-Data-Management-for-Astita-Media/blob/main/Final_Report.pdf",
    mark: "BDM",
    conclusions: [
      "Turnaround time is the one factor that reliably predicts retention (r = 0.48).",
      "Revision rounds and feedback scores do not hold up as drivers at this sample size.",
      "Only half of the churn was within the agency's control.",
      "Instagram Reels earn the most but use editor time worst; ADs use it best.",
      "74.2% of revenue sits with two clients, one already lost.",
    ],
    diagram: { label: "analysis flow", src: "/projects/retention-design.svg", w: 720, h: 480 },
  },
  {
    dir: "trek",
    title: "Trek Manager",
    headline: "Every trek, booking and guide in one place.",
    desc: "A booking app where admins run treks, staff guide them and trekkers book their slots.",
    stats: [
      { value: "3", label: "Roles", note: "Admin, staff and trekker" },
      { value: "4", label: "Tables", note: "Users, staff profiles, treks and bookings" },
    ],
    stack: ["flask", "sqlalchemy", "chart.js"],
    repo: "Dua-Saeed641/trekking-management-application",
    live: "https://trekking-management-application-drab.vercel.app",
    shot: { src: "/projects/trek-live.jpg", w: 1280, h: 809 },
    logo: "/projects/trek-logo.png",
    diagram: { label: "ERD", src: "/projects/trek-erd.svg", w: 760, h: 600 },
  },
  {
    dir: "netbanking",
    title: "Netbanking",
    headline: "Banking with clear roles.",
    desc: "Accounts, transactions and savings schemes, each role seeing only what it should.",
    stats: [
      { value: "3", label: "Roles", note: "Admin, relationship officer and customer" },
      { value: "7", label: "Tables", note: "From accounts to assigned schemes" },
    ],
    shot: { src: "/projects/netbanking-shot.jpg", w: 1024, h: 440, label: "the app", fit: "contain" },
    stack: ["flask", "sqlalchemy", "postgresql"],
    repo: "Dua-Saeed641/Netbanking-Web-Application",
    live: "https://netbanking-web-application-3.onrender.com",
    logo: "/projects/netbanking-logo.png",
    diagram: { label: "ERD", src: "/projects/netbanking-erd.svg", w: 720, h: 480 },
  },
  {
    dir: "resolvyn",
    title: "Resolvyn",
    headline: "Resolves issues, not just answers.",
    desc: "AI support agents that find the order, fix the problem and ask a human before risky actions.",
    stats: [
      { value: "147", label: "Tests", note: "Run without a GPU or API keys" },
      { value: "13 ms", label: "Judgment", note: "To read intent and urgency in each message" },
    ],
    stack: ["python", "fastapi", "langgraph"],
    repo: "LovekeshAnand/Resolvyn",
    live: "https://resolvyn-roan.vercel.app",
    shot: { src: "/projects/resolvyn-live.jpg", w: 1280, h: 809 },
    logo: "/projects/resolvyn-logo.png",
    diagram: { label: "system design", src: "/projects/resolvyn-design.svg", w: 760, h: 530 },
  },
];

export const ACHIEVEMENTS = [
  {
    date: "2026",
    title: "Published in SoftwareX: LunarAtlas, Chandrayaan-3 LIBS data pipeline",
    link: { label: "Read paper", href: LINKS.paper },
    img: { src: "/img/paper-page.png", w: 130, h: 173, bordered: true },
  },
  {
    date: "Apr 2026",
    title: "Matrix 3.0 Hackathon: 2nd position",
    link: { label: "GitHub", href: "https://github.com/Dua-Saeed641/NyayaAI" },
    img: { src: "/img/matrix-30.jpg", w: 130, h: 80, bordered: false },
  },
  {
    date: "Sep 2026",
    title: "Ctrl+Alt+Hack: 3rd position",
    link: { label: "GitHub", href: "https://github.com/LovekeshAnand/Resolvyn" },
    img: { src: "/img/ctrl-alt-hack.jpg", w: 130, h: 101, bordered: false },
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
    { title: "Ctrl+Alt+Hack: 3rd position", sub: "Sep 2026 · Secured 3rd place at Ctrl+Alt+Hack 2026.", github: "https://github.com/LovekeshAnand/Resolvyn" },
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
  desc: "What goes wrong when a local-first RAG system meets real data.",
  href: "https://medium.com/@duasaeed641/it-isnt-hallucinating-it-s-retrieving-the-wrong-thing-cd392b4cdf0d",
} as const;
