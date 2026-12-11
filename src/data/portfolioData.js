export const PROFILE = {
  name: 'Liaqat Naveed',
  handle: '@LiaqatNavid',
  eyebrow: "HELLO, I'M",
  role: 'Enterprise Systems Architect • ServiceNow & Full-Stack Developer',
  email: 'liaqatnaveed@gmail.com',
  website: 'https://liaqatnavid.com',
  github: 'https://github.com/LiaqatNavid',
  linkedin: 'https://linkedin.com/in/liaqat-naveed-a0a3aa27',
  location: 'Pakistan • Remote Worldwide',
  aboutBio:
    'Enterprise Systems Architect with 17+ years of hands-on software engineering experience delivering mission-critical platforms across ServiceNow (CMDB, ITSM, IRM/GRC, SecOps), Oracle/SQL data migration & ETL, PHP/CodeIgniter, Java, Python, and self-hosted local AI/RAG architectures.',
  stats: [
    { label: 'Experience', value: '17+ Years Experience' },
    { label: 'Architecture', value: 'Enterprise & Cloud' },
    { label: 'Innovation', value: 'Full-Stack + AI' },
  ],
};

export const SERVICES = [
  {
    id: 'servicenow',
    title: 'Enterprise & ServiceNow Architecture',
    summary:
      'CMDB, ITSM, IRM/GRC, SecOps, Remedy migrations, and enterprise integrations.',
    details:
      'End-to-end ServiceNow platform engineering including Common Service Data Model (CSDM), automated ITAM/HAM/SAM lifecycles, Remedy-to-ServiceNow data migrations, and secure REST/SOAP enterprise integrations.',
    tags: ['ServiceNow', 'CMDB', 'ITSM', 'IRM / GRC', 'SecOps', 'ITAM / HAM / SAM'],
    accent: 'violet',
  },
  {
    id: 'fullstack',
    title: 'Full-Stack & Database Engineering',
    summary:
      'High-performance Oracle/SQL, ETL pipelines, PHP/CodeIgniter, Java, Python, ASP.NET, and REST APIs.',
    details:
      'Schema normalization, query execution plan tuning, ACID-compliant financial ledgers, and high-throughput ETL migration engines paired with scalable MVC web architectures.',
    tags: ['Oracle DB', 'PostgreSQL', 'MySQL', 'ETL Pipelines', 'PHP / CodeIgniter', 'Java / Python / ASP.NET'],
    accent: 'cyan',
  },
  {
    id: 'ai-pos',
    title: 'Local AI, Automation & POS Systems',
    summary:
      'Self-hosted LLMs (Ollama), RAG pipelines, autonomous developer workflows, and cloud Point-of-Sale platforms.',
    details:
      'Private on-premise LLM gateways powered by Ollama + vector search integrated directly into PHP/Python business apps, alongside production cloud POS, DMS, and Clinic EMR systems.',
    tags: ['Ollama AI', 'RAG Pipelines', 'Cloud POS', 'ESC/POS Drivers', 'CI/CD Automation', 'Docker'],
    accent: 'emerald',
  },
];

export const TIMELINE = [
  {
    period: '2020 — Present',
    role: 'Senior ServiceNow Developer & Systems Architect',
    organization: 'Enterprise ITSM, CMDB & GRC Practice',
    description:
      'Architecting ServiceNow CMDB, ITSM, IRM/GRC, and SecOps implementations, leading Remedy-to-ServiceNow migrations, and building automated REST integrations across hybrid enterprise infrastructure.',
    highlights: ['CMDB & CSDM', 'IRM / GRC & SecOps', 'Remedy Migrations'],
  },
  {
    period: '2016 — Present',
    role: 'Independent Software & Cloud POS Platform Founder',
    organization: 'liaqatnavid.com • Commercial ERP Suite',
    description:
      'Designed and deployed a commercial suite of 9+ live cloud applications including Cloud POS (pos.liaqatnavid.com), Distributor Management System (dms.liaqatnavid.com), Clinic EMR, and Pharmacy ERP with GitHub CI/CD.',
    highlights: ['Cloud POS & DMS', 'Financial Year Rollover', 'Self-Hosted Ollama AI'],
  },
  {
    period: '2012 — 2020',
    role: 'Full-Stack & Oracle Data Migration Specialist',
    organization: 'Enterprise Finance & Relational Systems',
    description:
      'Engineered high-volume Oracle Database (10g–19c), PostgreSQL, and SQL Server ETL pipelines, manual query optimizations, and multi-tier web applications in PHP/CodeIgniter, Java, and ASP.NET.',
    highlights: ['Oracle 10g–19c', 'ETL & Query Tuning', 'PHP / Java / ASP.NET'],
  },
  {
    period: '2009 — 2012',
    role: 'Earlier STEM & Systems Engineering Foundation',
    organization: 'Core Systems, C++ & Hardware Interfacing',
    description:
      'Built foundational expertise in C++, Assembly, relational data modeling, serial/ESC-POS thermal printer byte streaming, and deterministic cryptographic licensing.',
    highlights: ['C++ & Systems', 'ESC/POS Hardware', 'Relational Modeling'],
  },
];

export const PROJECTS = [
  {
    num: '01',
    title: 'Cloud POS & Inventory Platform',
    category: 'Enterprise Retail & Distribution SaaS',
    url: 'https://pos.liaqatnavid.com',
    urlLabel: 'pos.liaqatnavid.com',
    description:
      'Full-stack Point of Sale, multi-counter billing, financial year rollover, and real-time inventory management system with ESC/POS thermal printing, role-permission matrix, and integrated AI assistant.',
    tech: ['PHP 8 / CodeIgniter 4', 'MySQL', 'REST API', 'ESC/POS', 'GitHub Auto-Deploy'],
    metrics: [
      { label: 'Modules', value: '58+ Tables' },
      { label: 'Checkout', value: 'Real-Time AJAX' },
      { label: 'Deployment', value: 'Cloud + Local' },
    ],
    accent: '#8b5cf6',
  },
  {
    num: '02',
    title: 'ServiceNow CMDB & IRM/GRC Suite',
    category: 'Enterprise Governance & ITSM',
    url: 'https://github.com/LiaqatNavid',
    urlLabel: 'Enterprise Architecture',
    description:
      'Enterprise configuration management database (CMDB), ITAM/HAM/SAM asset lifecycle automation, risk governance (IRM/GRC), and automated SecOps incident-to-remediation workflows.',
    tech: ['ServiceNow', 'CMDB / CSDM', 'ITSM', 'IRM / GRC', 'SecOps', 'REST APIs'],
    metrics: [
      { label: 'Scope', value: 'ITAM / HAM / SAM' },
      { label: 'Compliance', value: 'IRM / GRC' },
      { label: 'Integration', value: 'Bidirectional REST' },
    ],
    accent: '#22d3ee',
  },
  {
    num: '03',
    title: 'Oracle SQL & Legacy ETL Engine',
    category: 'High-Volume Data Migration',
    url: 'https://github.com/LiaqatNavid/accounting-system',
    urlLabel: 'Accounting & ETL',
    description:
      'High-volume relational data migration, manual SQL execution-plan optimization, and automated financial reporting (General Ledger, Chart of Accounts, Balance Sheet & P/L) reducing manual effort by 60%+.',
    tech: ['Oracle 19c', 'PostgreSQL', 'PL/SQL', 'ETL Pipelines', 'PHP / Laravel'],
    metrics: [
      { label: 'Efficiency', value: '60%+ Faster' },
      { label: 'Integrity', value: 'ACID Double-Entry' },
      { label: 'Scale', value: 'Multi-Year Rollover' },
    ],
    accent: '#a855f7',
  },
  {
    num: '04',
    title: 'Self-Hosted Local AI & RAG Workstation',
    category: 'Private LLM & Autonomous Workflows',
    url: 'https://github.com/LiaqatNavid/pos',
    urlLabel: 'Ollama + RAG Integration',
    description:
      'Private LLM API gateway powered by Ollama and vector similarity search, integrated directly with PHP/Python business applications for natural-language sales analytics, token metering, and automated workflows.',
    tech: ['Ollama AI', 'Python', 'RAG / Vector Search', 'PHP 8', 'Docker'],
    metrics: [
      { label: 'Privacy', value: '100% Self-Hosted' },
      { label: 'Latency', value: 'Local LAN Inference' },
      { label: 'Tracking', value: 'Token & Usage Logs' },
    ],
    accent: '#10b981',
  },
];

export const TECH_SPHERES = [
  { label: 'ServiceNow', color: '#81b5a1' },
  { label: 'Oracle', color: '#ef4444' },
  { label: 'SQL', color: '#38bdf8' },
  { label: 'JavaScript', color: '#facc15' },
  { label: 'PHP', color: '#8b5cf6' },
  { label: 'Python', color: '#3b82f6' },
  { label: 'Java', color: '#f97316' },
  { label: 'C++', color: '#6366f1' },
  { label: 'ASP.NET', color: '#a855f7' },
  { label: 'React', color: '#22d3ee' },
  { label: 'Three.js', color: '#e2e8f0' },
  { label: 'REST API', color: '#10b981' },
  { label: 'CMDB', color: '#c084fc' },
  { label: 'Git', color: '#f43f5e' },
  { label: 'Ollama AI', color: '#34d399' },
  { label: 'Docker', color: '#0ea5e9' },
];
