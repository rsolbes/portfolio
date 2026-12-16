// English copy. Every string on the page lives here or in es.ts; es.ts must
// match this shape (TypeScript enforces it), so a missing translation fails
// the build instead of shipping.
//
// Light markup: *text* renders as emphasis where a field says so.

import { credentialUrls, links, type DimensionName } from "./shared";
import type { CaseStudy, Certification, NavItem, Stage, TimelineEntry } from "./types";

const nav: NavItem[] = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const dimensionNotes: Record<DimensionName, string> = {
  programa_presupuestario: "Budget program",
  unidad_responsable: "Responsible unit within a branch",
  ramo: "Administrative branch: ministry or agency",
  partida: "Object-of-expenditure line item",
  modalidad: "Program modality, by letter code",
  entidad_federativa: "State: geographic classification",
  actividad_institucional: "Institutional activity",
  fuente_financiamiento: "Funding source",
  finalidad: "Functional classification, level 1",
  funcion: "Functional classification, level 2",
  subfuncion: "Functional classification, level 3",
  tipo_gasto: "Type of expenditure",
};

const dataRoute: Stage[] = [
  { title: "Semantic context", detail: "Descriptive views + classification docs v1", status: "built" },
  { title: "SQL validation (sqlglot)", detail: "One SELECT only; reject SET and set_config()", status: "in-progress" },
  { title: "Read-only execution", detail: "consulta_nlq role, 15 s limit", status: "built" },
  { title: "Table + executed SQL", detail: "The query is always shown", status: "planned" },
];

const docRoute: Stage[] = [
  { title: "Document index", detail: "Articles and clauses with provenance", status: "planned" },
  { title: "Retrieval", detail: "BM25 vs dense vs hybrid, ± reranking", status: "planned" },
  { title: "Grounded generation", detail: "Faithfulness measured separately", status: "planned" },
  { title: "Answer + citations", detail: "Every claim points to a source", status: "planned" },
];

const foundation: Stage[] = [
  { title: "PostgreSQL warehouse", detail: "Star schema · 1,285,233 rows · validated load", status: "built" },
  { title: "Evaluation set", detail: "61 questions drafted · human verification gate", status: "in-progress" },
];

const caseStudies: CaseStudy[] = [
  {
    slug: "internal-app-security",
    title: "Securing Internal Staff-Built Applications",
    kicker: "App security · Company work",
    period: "2026",
    visibility: "private",
    privateNote: "Unitam",
    summary:
      "Governance, static security audits of 15+ staff-built tools, and a repeatable .NET and SQL Server remediation pipeline for an internal builder program (~30 non-IT employees across 9 to 10 departments; 37 live apps freeing 1,420+ manual hours/month).",
    problem:
      "About 30 non-technical employees use Claude Team to build internal tools; Finance’s audited registry of 37 live apps across 9 departments tracks 1,423.5 manual work hours freed per month (about 7 FTEs at 208 hours/month) for other work. My static security audits of 15+ prototypes built outside IT uncovered severe exposure patterns: hardcoded Azure Blob Storage master keys and multi-year write SAS tokens in client HTML, raw PII and commercial datasets bundled into browser downloads (up to 3,485 employee records and a 24 MB commercial dataset), browser-only JavaScript password checks, unmanaged public deployments, and shared Excel workbooks storing SQL administrator credentials against multi-million-row production views.",
    architecture: [
      "Governance and training: I created and deliver internal security workshops for ~30 builders covering three-tier data classification, Mexican privacy-law (LFPDPPP) PII anonymization rules and a pre-publish IT risk review gate.",
      "Static security audits: I review single-file HTML/JS tools and spreadsheets (15+ reviewed) without executing untrusted files, cataloging credential, PII and endpoint exposures for remediation.",
      "Repeatable .NET remediation template: I migrate prototypes onto server-side authentication (hashed passwords, server-enforced roles, access audit logs), isolated per-app SQL Server schemas (nothing in dbo), and stored-procedure routes behind an internal API layer so web apps never touch SQL directly.",
    ],
    deployment:
      "Each migrated app is reconciled against the business owner’s figures before external copies are retired, checked by GitHub Actions CI pipelines and published via PowerShell IIS release scripts that verify an HTTP 200 health route. Two migrated apps are in sustained daily production use (36 active central-office and supervisor users, 630+ authenticated logins/month, and 162 processed requests with 283 attachments across 4 business entities since October), while five more sit in testing or await internal API routes.",
    stack: ["C# · .NET", "SQL Server", "T-SQL", "GitHub Actions", "PowerShell · IIS", "Azure Storage"],
    facts: [
      { value: "15+", label: "staff tools audited" },
      { value: "630+", label: "auth logins/mo (2 live apps)" },
      { value: "1,420+", label: "hrs/mo freed (37 live apps)" },
    ],
  },
  {
    slug: "churn",
    title: "Customer Churn Prediction",
    kicker: "Data engineering · Company work",
    period: "2026",
    visibility: "private",
    privateNote: "Unitam",
    summary:
      "Ranks 136K business customers of a 111-branch retailer by how likely they are to stop buying. A monthly batch job writes scores to SQL Server for a report screen inside the company’s .NET ERP.",
    problem:
      "At-risk customers were flagged with a recency heuristic: a simple rule based on how recently they last bought. The business needed a ranked list it could act on, built from seven years of invoice history, with a risk percentage that can be trusted: a 30% risk should mean that about 3 in 10 of those customers stop buying.",
    architecture: [
      "385K customer-month snapshots from 7 years of invoices: 136K customers, 855K tickets, 104 branches, 30.5% base rate.",
      "Benchmarked a GRU over raw monthly sequences against LightGBM on RFM features (recency, frequency, monetary value). I chose LightGBM: the GRU was slightly higher on PR-AUC, while LightGBM was better calibrated and cheaper to serve.",
      "Leakage-safe evaluation: time-based train, validation and test splits, forward-computed recency, and one shared feature module for training and scoring to prevent train/serve skew.",
    ],
    deployment:
      "A LightGBM model scores business customers every month in a batch job that writes to SQL Server, and a report screen in the ERP reads that table. PR-AUC rose from 0.567 (the recency heuristic) to 0.617, and the Brier score fell from 0.260 to 0.167, so the displayed risk percentages are calibrated.",
    stack: ["Python", "LightGBM", "PyTorch", "pandas", "SQL Server", "C# · .NET"],
    facts: [
      { value: "0.617", label: "PR-AUC (was 0.567)" },
      { value: "0.167", label: "Brier (was 0.260)" },
      { value: "385K", label: "training snapshots" },
    ],
  },
  {
    slug: "casita-azul",
    title: "Casita Azul Real-Estate Platform",
    kicker: "Full-stack · Client project",
    period: "Aug – Dec 2025",
    visibility: "private",
    privateNote: "Private repositories",
    summary:
      "A public listings website and back office for a real-estate agency: a property catalog with maps and favorites, plus an admin console for properties, agents and users.",
    problem:
      "The agency needed its listings online and a way for staff to manage them without touching the database. Staff needed to publish properties with photo galleries, manage in-house and outside agents, control who can administer what, and see which listings get attention.",
    architecture: [
      "Two Angular 20 single-page apps: a public client (Ionic components, Leaflet maps, favorites, PDF brochures with jsPDF) and an admin console with route guards and an auth interceptor.",
      "Flask REST API with 37 endpoints over PostgreSQL, using pooled psycopg2 connections. Sign-in and session refresh are delegated to Supabase Auth.",
      "Property and agent images were moved out of the database and into Cloudflare R2 object storage through its S3-compatible API (boto3).",
      "Soft delete and restore for agents; per-listing view tracking feeds the admin dashboard.",
    ],
    deployment:
      "Built to be production-ready through my consulting practice, using a Gunicorn-served API, Docker, and static SPA builds with fallback routing. Changes were merged through pull requests (104 commits across two repositories). The client ended the project before launch.",
    stack: ["Angular 20", "TypeScript", "Flask", "PostgreSQL", "Supabase Auth", "Cloudflare R2", "Docker"],
    facts: [
      { value: "37", label: "API endpoints" },
      { value: "104", label: "commits" },
      { value: "2", label: "Angular apps" },
    ],
  },
  {
    slug: "os-simulators",
    title: "OS Simulators: Memory & CPU Scheduling",
    kicker: "Systems · C · GTK",
    period: "Nov – Dec 2025",
    visibility: "public",
    repo: links.osSimulatorsRepo,
    summary:
      "Two operating system simulators with live visualization: a paged memory manager built by a team of five, and a CPU scheduler.",
    problem:
      "Paging, TLB hits, page faults and scheduling policies are easy to describe but hard to visualize. The goal was to show, step by step, how an OS allocates memory and CPU time, and what happens when many processes run at once.",
    architecture: [
      "Memory manager: per-process page tables, a 4-entry TLB and FIFO page replacement over 2 MB of RAM and 4 MB of swap in 256 KB frames, with up to 50 processes and every parameter read from config.ini.",
      "Live GTK views of page tables, memory frames and TLB hit/miss statistics, plus swap operations, average access time, fragmentation and a timestamped event log.",
      "Scheduler: FCFS, SJF, Round Robin and Priority, with Gantt-chart visualization and per-algorithm performance metrics.",
    ],
    deployment:
      "Builds with a Makefile on Linux, or on Windows with MinGW. It includes technical and user manuals, plus documented test runs.",
    stack: ["C99", "GTK", "Make", "Linux · MinGW"],
    facts: [
      { value: "50", label: "max processes" },
      { value: "4", label: "scheduling policies" },
      { value: "FIFO", label: "page replacement" },
    ],
  },
  {
    slug: "pos",
    title: "Point-of-Sale System",
    kicker: "Full-stack · Retail",
    period: "Aug – Dec 2025",
    visibility: "public",
    repo: links.posRepo,
    summary:
      "Manages sales, inventory, customers and users for a small retailer, with role-based access, receipts and email notifications.",
    problem:
      "A retail business needed to register sales in real time, keep inventory accurate, manage customers and staff, and give managers reports, with each role seeing only what it should.",
    architecture: [
      "Flask application over MySQL, with the SQL schema and stored procedures versioned in the repository.",
      "Three roles (seller, manager, admin), enforced in the backend and reflected in the UI.",
      "Validation on both client and server, including a guard against negative stock; a separate processor sends SMTP notifications.",
    ],
    deployment:
      "Runs as a Flask server backed by MySQL, with SMTP settings kept in their own configuration file.",
    retrospective:
      "Next iteration: replace MD5 password hashing with Argon2id and move SMTP credentials into environment variables.",
    stack: ["Python", "Flask", "MySQL", "JavaScript"],
  },
];

const timeline: TimelineEntry[] = [
  {
    period: "Jul 2026 – Present",
    current: true,
    title: "Software & Cloud Security Engineer",
    org: "Unitam Uniformes",
    place: "Tampico, MX",
    points: [
      "Reporting directly to the IT manager and regularly briefing the CEO and department heads at a 111-branch uniform retailer (800 to 1,000 employees), I co-lead our Microsoft 365 migration (800+ mailboxes moving off a legacy cPanel mail host retiring in 2027). As one of four Global Admins, I own Entra ID Conditional Access and MFA policy (in pilot), Defender for Office 365, and partner and admin access audits, and I investigated a password-spray attack from 1,000+ foreign IP addresses confirming zero compromised accounts.",
      "Compared Microsoft 365 quotes from four resellers across three license mixes, projecting MXN 650K to 914K (about USD 33K to 46K) in yearly savings from retiring cPanel mail, a third-party antivirus product and perpetual Office licenses.",
      "I built GitHub Actions CI pipelines plus scripted IIS releases across 7 internal .NET repositories: every push and pull request runs a custom secret-detection script (SQL connection passwords, Azure Storage keys, SAS signatures and local config files), a JavaScript syntax check and a Release build; 6 active repos also run automated test suites (85 runs on main since early November, 83 green, zero credentials flagged in main), paired with PowerShell scripts I wrote to publish releases to IIS and verify a 200 health route.",
      "I own governance, static audits (15+ tools reviewed) and .NET remediation for ~30 non-technical Claude Team builders across 9 to 10 departments (Finance’s audited registry of 37 live apps tracks 1,420+ manual hours/month freed for other work, about 7 FTEs): I deliver workshops on three-tier data classification and Mexican privacy-law (LFPDPPP) PII rules, and migrate prototypes onto server-authenticated .NET apps with isolated SQL Server schemas behind an internal API (2 live apps with 36 active users and 630+ logins/month; 5 in testing or awaiting API routes).",
      "I built our Mercado Libre sales channel integration end to end in .NET 8 (finished and in pilot on the marketplace’s test application): an Azure-hosted webhook API verifies app and seller identity and forwards notifications to an internal API, a SQL Server queue and a Windows service processing orders, stock sync, shipping labels, invoices and cancellations with OAuth 2.0 (PKCE) and automatic token refresh.",
      "In our five-layer C# ERP (.NET Framework, WinForms, DevExpress) and T-SQL stored procedures, I integrated BBVA Verifone card terminals through a local Windows service agent (validated in testing for charges and voucher printing) and traced 70 tickets missing from sales reports to a bulk edit that had changed the salesperson on 6,313 customer records.",
      "Shipped a monthly LightGBM customer churn-scoring batch that writes to SQL Server for an ERP report screen: 385K training snapshots, PR-AUC 0.617 against 0.567 for a recency heuristic, Brier score 0.260 down to 0.167, with one shared feature module for training and scoring.",
    ],
    tags: [
      "C#",
      ".NET 8",
      ".NET Framework",
      "SQL Server",
      "T-SQL",
      "Microsoft 365",
      "Entra ID",
      "Azure",
      "GitHub Actions",
      "Python",
      "LightGBM",
    ],
  },
  {
    period: "Jan – Jun 2026",
    title: "Academic Exchange, Computer Engineering",
    org: "Universidad de Burgos",
    place: "Spain",
    points: ["One-semester undergraduate exchange in Computer Engineering."],
    tags: ["Computer Engineering"],
  },
  {
    period: "Feb – Dec 2025",
    title: "Founder, IT Security, Infrastructure & Software Consultant",
    org: "Solbes Soluciones Inteligentes",
    place: "Tampico, MX",
    points: [
      "I started and ran my own IT security, infrastructure and custom software practice for 10 to 12 local businesses, handling every engagement myself from scoping through deployment and support.",
      "I built containerized point-of-sale and inventory platforms (Python and Flask, TypeScript and Angular, PostgreSQL, Docker) with role-based access control, deployed Linux servers and hardened client networks.",
      "My automation scripts cut manual data entry by 60%.",
    ],
    tags: ["Python", "Flask", "TypeScript", "Angular", "PostgreSQL", "Docker", "Linux"],
  },
  {
    period: "Jan 2023 – Sep 2025",
    title: "Systems & Infrastructure Administrator (Part-time)",
    org: "CIYASA S.A. de C.V.",
    place: "Tampico, MX",
    points: [
      "I was the company’s only IT person. I kept Linux and on-premises servers at about 99% uptime, built a dual-ISP failover network, managed Google Cloud resources and wrote Python monitoring and automation tools.",
    ],
    tags: ["Linux", "GCP", "Python", "Networking"],
  },
  {
    period: "Aug 2022 – May 2027",
    title: "B.Eng. in Computer Systems Engineering",
    org: "Universidad Autónoma de Tamaulipas",
    place: "Tampico, MX",
    points: [
      "GPA 9.13 / 10.00.",
      "Coursework spans linear algebra, probability and statistics, numerical methods, algorithms, operating systems, networks and databases, with AI and embedded systems in the final year.",
    ],
    tags: ["Algorithms", "Operating systems", "Databases", "AI"],
  },
];

const certifications: Certification[] = [
  { name: "Google Cybersecurity", code: "Professional Certificate", issuer: "Google", status: "earned", date: "Jul 2026", href: credentialUrls.googleCyber },
  { name: "Microsoft Azure Data Fundamentals", code: "DP-900", issuer: "Microsoft", status: "earned", date: "Jul 2026", href: credentialUrls.azureData },
  { name: "IT Specialist: Databases", issuer: "Certiport · Pearson VUE", status: "earned", date: "Jul 2026", href: credentialUrls.itsDatabases },
  { name: "Generative AI Foundations", issuer: "Certiport · Pearson VUE", status: "earned", date: "Jul 2026", href: credentialUrls.genAi },
];

export const en = {
  meta: {
    title: "Rodrigo Solbes · Full-Stack, Cloud Security & Systems Engineering",
    description:
      "Software and cloud security engineer owning Microsoft 365 and Entra ID security, .NET applications, SQL Server databases, GitHub Actions CI pipelines and marketplace integrations for a 111-branch retailer. Dual Spanish (EU) and Mexican citizen.",
    ogLocale: "en_US",
  },
  site: { name: "Rodrigo Solbes", location: "Tampico, Mexico" },
  ui: {
    skipToContent: "Skip to content",
    primaryNav: "Primary",
    backToTopAria: "back to top",
    githubProfile: "GitHub profile",
    themeToggle: "Toggle light and dark theme",
    themeTitle: "Toggle theme",
    languageSwitch: { label: "ES", aria: "Ver esta página en español" },
    status: { built: "Built", "in-progress": "In progress", planned: "Planned" },
    opensNewTab: "opens in a new tab",
    copied: "Copied to clipboard",
    now: "now",
    target: "target",
    cvLabel: "CV",
    cvAria: "Download Résumé (PDF)",
  },
  nav,
  hero: {
    nowBadge: "Now",
    nowText: "Co-leading a Microsoft 365 and Entra ID migration for 800+ mailboxes",
    tagline: "Engineering software and systems *you can verify.*",
    intro:
      "I’m a software and cloud security engineer in Tampico, Mexico. I build and run the systems a 111-branch retailer depends on: its Microsoft 365 and Entra ID tenant, its .NET ERP and SQL Server databases, and the integrations between them. I take a system from first scoping to production support, and I like work where the result can be checked.",
    ctaPrimary: "Read the case studies",
    ctaResume: "Résumé (PDF)",
    ctaContact: "Get in touch",
    facts: [
      { label: "Focus", value: "Full-stack · Cloud security · CI/CD" },
      { label: "Based in", value: "Tampico, MX · EN / ES" },
      { label: "Eligible to work", value: "EU (Spanish citizen) · Mexico" },
      { label: "Degree", value: "B.Eng. CompE · UAT ’27" },
    ],
  },
  figure: {
    status: "loaded · reconciled",
    title: "Star schema of the Mexican federal budget warehouse",
    description: "A central fact table, hecho_gasto, with 1,285,233 rows, joined to twelve dimension tables.",
    rows: "rows",
    caption: "Federal budget warehouse, 2020–2025. Twelve dimension tables around one fact table. Hover over or tap a node.",
    notes: dimensionNotes,
  },
  abstract: {
    label: "Abstract",
    leadStrong: "I build and secure systems where every result can be checked.",
    leadRest:
      "At work, I co-lead a Microsoft 365 and Entra ID migration for 800+ mailboxes, run GitHub Actions CI checks across internal .NET repositories, remediate staff-built tools behind authenticated APIs and isolated SQL Server schemas, and maintain a 111-branch ERP. Whether I’m hardening cloud identity, shipping a webhook queue or locking down a database role, I build systems with least privilege and clear proof of what ran. Available full-time. I’m a dual Spanish (EU) and Mexican citizen with a valid Spanish DNI, so I can work anywhere in the EU without visa sponsorship. Open to remote work or relocation.",
    keywordsLabel: "Keywords",
    keywords: [
      "full-stack .NET",
      "Microsoft 365 & Entra ID",
      "CI/CD pipelines",
      "least privilege",
      "SQL Server & PostgreSQL",
      "application security",
      "TypeScript & Next.js",
    ],
    principles: [
      {
        title: "Evidence over assertion",
        body: "Every release, reconciliation and query carries its proof: a 200 health-route check, row totals matched to the peso, or the exact SQL that ran. When data cannot support a result, the system surfaces that gap.",
      },
      {
        title: "Reproducible by default",
        body: "Builds, secret checks and test suites run on every push and pull request. Data loads execute inside single transactions with logged hashes, and batch pipelines share one module across testing and production.",
      },
      {
        title: "Defense in depth",
        body: "Web apps never query tables directly, the database role does not trust the validator, and CI scripts catch credentials before release. Each boundary is tested for what it actually blocks.",
      },
    ],
  },
  work: {
    label: "Selected work",
    title: "Case studies in full-stack engineering, cloud security and data systems.",
    lead: "For each one: the operational problem, the architecture, how it runs, and the numbers behind it.",
  },
  budget: {
    featured: "Featured",
    context: "Independent project · Database security & query guardrails",
    period: "2026",
    name: "Public Budget Query Engine · presupuesto-nlq-mx",
    headline: "Query 1.28M rows of Mexican federal budget data in Spanish behind a least-privilege PostgreSQL role and verifiable SQL guardrails.",
    viewRepo: "View repository",
    labels: { problem: "Problem", approach: "Approach", architecture: "Architecture", notes: "Engineering notes" },
    problem:
      "Mexico publishes its federal budget as open data, but reading it takes both data skills and government-accounting knowledge. The figures are stored in tables keyed by alphanumeric codes that only make sense if you look them up in separate catalogs, and the rules that explain them are in regulatory PDFs. The data is open, but most people can’t use it.",
    approach:
      "The system answers Spanish questions in one of two ways. The data route turns the question into SQL over a documented semantic layer (descriptive views), validates it, runs it under a read-only database role, and returns the results along with the exact query. The document route retrieves passages from official regulations and answers with citations. A router decides which route to use, and the system declines to answer when the evidence isn’t strong enough.",
    metrics: [
      { value: 1285233, suffix: "", label: "fact rows loaded and reconciled" },
      { value: 6, suffix: "", label: "fiscal years normalized, 2020–2025" },
      { value: 12, suffix: "", label: "dimension tables" },
      { value: 11, suffix: "/11", label: "security checks passing" },
    ],
    pipeline: {
      figure: "Fig. 2",
      caption: "System architecture and build status",
      input: { title: "Question", detail: "Spanish, natural language" } as Stage,
      router: { title: "Router", detail: "LLM vs trained classifier vs both routes", status: "planned" } as Stage,
      dataLane: "Data route · text-to-SQL",
      docLane: "Document route · RAG",
      dataRoute,
      docRoute,
      foundationsLabel: "Foundations",
      foundation,
      abstention:
        "Either route can end with the system declining to answer. When the evidence can’t support an answer, saying so is the right result.",
    },
    tabs: { integrity: "Data integrity", privilege: "Least privilege", evaluation: "Evaluation design" },
    integrity: {
      title: "The CSV and XLSX files don’t match.",
      body: [
        "The Ministry of Finance publishes each fiscal year in both CSV and XLSX formats. A row-by-row comparison showed they don’t contain the same data, so I choose the source format separately for each year. Every correction is declared in a normalization log, because an unrecorded fix looks the same as tampering with the data.",
        "Each load runs as a single transaction. At the end, it checks that row counts and the totals for each stage (approved, accrued, paid) match the source exactly, down to the peso. If anything doesn’t match, the whole load is rolled back. So if a load log exists, validation passed.",
      ],
      headers: { year: "Year", source: "Source", why: "Why" },
      reasons: [
        "CSV drops 10 rows",
        "CSV drops 2 rows and blanks amounts",
        "CSV drops 3 rows, adds 828,067 filler rows",
        "CSV drops 1 row and corrupts a key",
        "CSV overstates branch 51 by MXN 9,699 million",
        "Both formats match; CSV loads faster",
      ],
      caption: "Table 1 · Source format per fiscal year, from docs/bitacora_normalizacion.md",
    },
    privilege: {
      title: "The database doesn’t trust the validator.",
      body: [
        "The system runs SQL written by a language model, so safety can’t depend on the validator being right. The query role can only read views: the semantic layer, plus a raw pass-through schema kept as the experiment’s control condition. In PostgreSQL, a view runs with its owner’s privileges, so views are the only way in and the base tables stay out of reach.",
        "Session settings are treated as *safeguards*, not *barriers*, because a session can change them with SET. That’s why the orchestrator must enforce its own timeout and use sqlglot to reject SET and set_config(), a validation step currently in progress.",
      ],
      listing: `-- The semantic layer is the only way in.
REVOKE ALL ON ALL TABLES IN SCHEMA presupuesto FROM consulta_nlq;
REVOKE CONNECT, TEMPORARY ON DATABASE presupuesto_nlq FROM PUBLIC;
GRANT  USAGE  ON SCHEMA semantica TO consulta_nlq;
GRANT  SELECT ON ALL TABLES IN SCHEMA semantica TO consulta_nlq;

-- Safeguards, not barriers: a session can SET these.
ALTER ROLE consulta_nlq SET default_transaction_read_only = on;
ALTER ROLE consulta_nlq SET statement_timeout = '15s';
ALTER ROLE consulta_nlq CONNECTION LIMIT 5;`,
      listingCaption:
        "Listing 1 · Least-privilege role, abridged from src/sql/03_rol_consulta.sql (comments translated)",
      checks: [
        "Runs as the role",
        "Reads the semantic layer",
        "Reads the raw schema (experiment control)",
        "Cannot read base tables",
        "Cannot write, even with read-only off",
        "Cannot create temp tables",
        "Confined to its database",
        "Read-only by default",
        "Writes blocked by default",
        "Statement timeout set",
        "Timeout enforced (20 s → 15 s)",
      ],
      checksCaption:
        "Table 2 · 11 of 11 checks pass against exact values or SQLSTATE codes (tests/verificar_rol_consulta.py). Barriers highlighted.",
    },
    evaluation: {
      title: "Measure the bias, don’t hide it.",
      body: [
        "Accuracy is measured by running each query and comparing its results, not its SQL text (execution accuracy), against a set of questions checked by hand. The questions come from two sources, analyzed separately: real transparency requests from citizens, quoted word for word, and questions written with an LLM’s help from a schema-coverage matrix, so they cover the schema systematically. If the system scores higher on the generated questions, the difference shows how biased those questions are.",
        "Only questions verified by a person are used in experiments. The documentation given to the model was frozen at version 1 on September 21, 2026, and every question is dated, so any gain can be reported separately for questions written before and after the freeze.",
      ],
      ladderLabel: "Experimental ladder · 3 runs each",
      ladder: [
        { id: "C1", title: "Schema only", detail: "1a raw tables · 1b semantic views" },
        { id: "C2", title: "+ Documentation", detail: "Column comments and classification rules" },
        { id: "C3", title: "+ Retrieved examples", detail: "Similar solved questions in the prompt" },
        { id: "C4", title: "+ Self-correction", detail: "Retry on execution errors" },
      ],
      behaviorLabel: "Expected behavior · 61 drafted",
      behaviors: ["Answer", "Ambiguous", "Decline"],
      behaviorNote:
        "Real citizen requests skew toward unanswerable questions: 78% of the first three batches asked for data the warehouse doesn’t hold. That’s why extra answerable questions are generated.",
      rqLabel: "Evaluation questions",
      researchQuestions: [
        "How accurately can an LLM generate SQL from Spanish questions about public budget data?",
        "Which kinds of context (classification docs, retrieved examples) improve that accuracy?",
        "How faithfully are document answers grounded in the sources they cite?",
        "How accurately can the system pick the right route for each question?",
        "What share of unanswerable questions does the system correctly recognize as unanswerable?",
      ],
    },
  },
  financeCoach: {
    featured: "Featured · Full-stack",
    context: "Personal project",
    period: "Oct 2026",
    status: "Live",
    name: "AI Money Coach · finance-coach",
    headline:
      "A full-stack payment planner that schedules bills around weekly paychecks and runs all money math in a deterministic tested engine.",
    viewRepo: "View repository",
    labels: {
      app: "The app",
      problem: "Problem",
      approach: "Approach",
      agent: "How the system works",
      decisions: "Engineering decisions",
    },
    screens: [
      { id: "coach", label: "Coach", alt: "The coach planning payments paycheck by paycheck, with amounts and dates" },
      {
        id: "dashboard",
        label: "Dashboard",
        alt: "Dashboard with cash available, upcoming payments with a running balance, and the months ahead",
      },
      { id: "statement", label: "Statement import", alt: "Transactions read from a bank statement, ready to review before saving" },
      { id: "spending", label: "Spending", alt: "Spending by category, top merchants and the transaction list" },
    ],
    phoneAlt: "The dashboard on a phone, installed as an app",
    screensNote: "Screenshots use made-up data.",
    problem:
      "Banking apps show your balances, not whether upcoming payments fit within weekly pay cycles. With several cards, interest-free installment schedules (MSI) and small loans, the real question is timing: what falls due before the next payday, and which part of each card balance must be paid in full to avoid interest.",
    approach:
      "I built a full-stack Next.js 16 and TypeScript app where all money arithmetic runs in a deterministic calculation engine written in code, never in the LLM. The assistant calls 20 typed tools validated with Zod to read and update accounts, payment plans and transactions, and parses PDF bank statements, CSV files and screenshots into rows the user reviews before saving. Every push to GitHub deploys automatically to Vercel.",
    metrics: [
      { value: 79, suffix: "", label: "Vitest tests across engine, payments, dates, forms, tools and login lockout" },
      { value: 20, suffix: "", label: "typed tools to read, calculate and update records" },
      { value: 3, suffix: "", label: "input formats: PDF, CSV, screenshot" },
      { value: 2, suffix: "", label: "reply languages: Spanish and English" },
    ],
    agent: {
      ask: { title: "You ask", detail: "“Plan my next 4 paychecks”" },
      model: { title: "Claude", detail: "Streaming tool loop with adaptive thinking" },
      answer: { title: "Answer", detail: "Streamed back; every figure comes from a tool" },
      toolsTitle: "20 tools",
      groups: [
        {
          title: "Read",
          tools: [
            "get_financial_overview",
            "get_cash_flow",
            "get_monthly_projection",
            "get_spending_summary",
            "search_transactions",
            "list_records",
            "list_payment_targets",
            "list_memories",
          ],
        },
        { title: "Calculate", tools: ["calculate", "plan_payoff"] },
        {
          title: "Act",
          tools: [
            "save_record",
            "delete_record",
            "record_payment",
            "record_money_in",
            "log_transaction",
            "update_transaction",
            "delete_transaction",
            "set_profile",
            "remember",
            "forget",
          ],
        },
      ],
      engine: {
        title: "Calculation engine",
        detail: "Due dates from each card’s statement day · MSI vs. pay-in-full balance · cash balance through every payday",
      },
      store: { title: "libSQL / Turso", detail: "Accounts, plans, transactions, goals and chat history" },
    },
    decisions: [
      {
        title: "Math in code, not in the model",
        body: "The LLM never does arithmetic. A deterministic engine covered by 79 Vitest tests (across engine math, payments, dates, form checks, coach tools and login lockout) computes every schedule, due date and balance.",
      },
      {
        title: "Tools that act, with guardrails",
        body: "Inputs are validated with Zod before any tool runs. Recording a payment updates balances, installment progress and due dates in a single step, and a duplicate check stops the same payment from being recorded twice.",
      },
      {
        title: "Extraction with a human in the loop",
        body: "The model reads statements and receipts and returns structured output validated against a schema. If screenshots overlap, repeated rows are removed in the same request, and every row is reviewed before it’s saved.",
      },
      {
        title: "Automatic Vercel deploys and cache-stable history",
        body: "Every push to the GitHub repository deploys automatically to Vercel. Conversations keep a fixed system prompt and append-only message history so prompt caching stays effective across turns.",
      },
    ],
  },
  caseStudiesUi: {
    repository: "Repository",
    forProject: "for",
    tabs: { problem: "Problem", architecture: "Architecture", deployment: "Deployment" },
    alsoOnGithub: "Also on GitHub",
  },
  caseStudies,
  archive: [
    {
      name: "smart-home",
      detail: "ESP32 sensors (temperature, humidity, motion, light) with a real-time Firebase dashboard and device control",
      lang: "ESP32 · Firebase",
      href: links.smartHomeRepo,
    },
    {
      name: "puntodventa",
      detail: "Cross-platform point-of-sale prototype with Firebase",
      lang: "Flutter",
      href: links.puntodventaRepo,
    },
    {
      name: "login-casita-azul",
      detail: "First Angular prototype of the Casita Azul sign-in flow",
      lang: "Angular",
      href: links.loginCasitaAzulRepo,
    },
  ],
  experience: {
    label: "Experience & credentials",
    title: "Three years owning software, security and infrastructure end to end.",
    lead: "From Linux servers and my own security and software practice to Microsoft 365, GitHub Actions CI pipelines and .NET systems across 111 retail branches.",
    labels: {
      timeline: "Timeline",
      recognition: "Recognition",
      certifications: "Certifications",
      verifiable: "verifiable credentials",
      capabilities: "Capabilities",
      verify: "Verify credential",
      earned: "Earned",
      inProgress: "In progress",
      ctf: "Capture the Flag",
    },
    timeline,
    awards: [
      { place: "1st Place · Team", event: "MetaRed Mexico National Cybersecurity CTF Championship", year: "2025" },
      { place: "1st Place · Team", event: "ANIEI Cybersecurity CTF at ANUIES-TIC", year: "2025" },
    ],
    certifications,
    capabilities: [
      {
        area: "Cloud, Security & DevOps",
        items: [
          "CI/CD (GitHub Actions, Vercel)",
          "Microsoft Azure (App Service, Storage)",
          "Microsoft 365 & Entra ID (Global Admin, Conditional Access, Defender for Office 365)",
          "Exchange Online",
          "GCP",
          "Docker",
          "Linux",
          "Git",
        ],
      },
      {
        area: "Languages",
        items: ["Python", "TypeScript", "JavaScript", "C#", "SQL (T-SQL, PostgreSQL)", "PowerShell", "Bash", "C", "Java"],
      },
      {
        area: "Backend, Web & Data",
        items: [".NET", "REST APIs", "Webhooks", "Next.js", "Angular", "Flask", "SQL Server", "PostgreSQL", "LightGBM", "sqlglot"],
      },
      {
        area: "Spoken languages",
        items: ["Spanish (native)", "English (full professional)"],
      },
    ],
  },
  contact: {
    label: "Contact",
    title: "Let’s build systems people can *check*.",
    body: "Available full-time. I’m a dual Spanish (EU) and Mexican citizen with a valid Spanish DNI, so I can work anywhere in the EU without visa sponsorship. Open to remote work or relocation for full-stack, cloud security and systems engineering roles. I reply in English or Spanish.",
    email: "Email me",
    resume: "Résumé (PDF)",
    // Served from public/. Set to null to hide the button.
    resumeHref: "/Rodrigo-Solbes-CV.pdf" as string | null,
  },
  footer: {
    colophon: "Set in Geist, Geist Mono and Newsreader. Built with Next.js, Tailwind CSS and Motion.",
    backToTop: "Back to top",
  },
};

export type Dictionary = typeof en;
