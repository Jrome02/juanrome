// CV content for /experience (and the private lab explorations).
// Source: Juan's CV (ES, Dec 2026), the thesis repo README and the mini PC itself.
// Dates are "YYYY-MM"; end: null means current.
window.CV = {
  person: {
    name: "Juan Camilo Rodríguez",
    short: "Juan Camilo",
    role: "Cloud operations, DevOps and FinOps on Azure",
    location: "Pereira, Colombia",
    email: "juanrome.tech@gmail.com",
    linkedin: "https://www.linkedin.com/in/juan-rodriguez-m1/",
    summary:
      "Electronic engineer and MSc student with three years in cloud operations and process automation. I deploy, run and tune Azure infrastructure with DevOps and CI/CD, and I keep an eye on what it costs.",
  },

  jobs: [
    {
      id: "corona",
      org: "Organización Corona",
      role: "Cloud Operations Specialist",
      start: "2026-08",
      end: null,
      mode: "Remote",
      line: "cloud",
      summary:
        "I run and evolve the company's Microsoft Azure infrastructure, from cost visibility to production incidents.",
      highlights: [
        "Designed and built a cost allocation and observability platform, comparable to enterprise offerings from IBM, so every business area sees the resources and the cost of its projects.",
        "Built a service marketplace on top of it that produces quotes and creates infrastructure-as-code repositories automatically.",
        "Together, the platform and the marketplace took quoting, deploying and cost allocation from a week and a half to about a day, with auditing and one place for the data.",
        "Wrote and tuned the SQL and Azure Databricks notebooks that extract cost and usage, the base of the whole platform.",
        "Built Power BI dashboards with consumption metrics for tighter control of Azure spend.",
        "Automated Azure deployments with Terraform and Azure DevOps pipelines.",
        "Defined resource governance standards and FinOps guidelines.",
        "Run production: infrastructure incidents, observability and monitoring plans.",
        "Take part in architecture definitions and cloud service quotes.",
        "Manage DNS records and zones and automated certificate handling with Azure Key Vault.",
      ],
      metrics: [
        { label: "Quote to deployed and allocated", before: "1.5 weeks", after: "~1 day", beforeH: 252, afterH: 24 },
      ],
      stack: ["Azure", "Terraform", "Azure DevOps", "Azure Databricks", "SQL", "Power BI", "Python", "n8n", "Docker", "AKS", "Linux", "Git"],
    },
    {
      id: "voxvit-corona",
      org: "Voxvit for Organización Corona",
      role: "Senior Cloud Engineer",
      start: "2025-11",
      end: "2026-07",
      mode: "Hybrid",
      line: "cloud",
      summary:
        "Outsourced by Voxvit to Corona as DevOps and FinOps for the “Ciudadanos Digitales” project, in the cloud and FinOps cells.",
      highlights: [
        "Automated cloud billing and cost allocation: from 3–4 days of work to about 30 minutes.",
        "Built a Power BI dashboard with consumption metrics for Azure spend.",
        "Cut $2,000 USD a month from Azure Databricks through continuous monitoring and usage analysis.",
        "Shortened deployment and resource tagging by building part of the organization's IaC framework.",
        "Optimized cloud resource configuration through CI/CD pipelines.",
        "Wrote notebooks and dashboards to extract Azure Databricks costs.",
      ],
      metrics: [
        { label: "Billing and cost allocation", before: "3–4 days", after: "~30 min", beforeH: 84, afterH: 0.5 },
        { label: "Azure Databricks spend", value: "−$2,000", unit: "USD / month" },
      ],
      stack: ["Azure", "Azure Databricks", "Terraform", "Azure DevOps", "Power BI", "SQL", "REST APIs", "n8n", "Python", "Docker", "Linux", "Git"],
    },
    {
      id: "voxvit-lead",
      org: "Voxvit",
      role: "Tech Lead",
      start: "2024-12",
      end: "2025-11",
      mode: "Hybrid",
      line: "build",
      summary:
        "Led the design and development of scalable web platforms, with automation on Google Cloud and Microsoft Azure.",
      highlights: [
        "Led complex features in React and Xano that stayed maintainable and fast as the product grew.",
        "Integrated APIs and automations with Pipedream, Make and n8n, removing manual work in operations and data.",
        "Designed relational data models and SQL transformations that made the data more reliable.",
        "Set up monitoring and alerting for critical infrastructure.",
        "Set technical standards, reviewed code and mentored junior developers.",
        "Deployed cloud infrastructure with CI/CD using Azure DevOps and Terraform.",
        "Worked directly with clients in English and Spanish.",
      ],
      metrics: [],
      stack: ["React", "Xano", "GCP", "Azure", "Terraform", "Azure DevOps", "SQL", "n8n", "Make", "Pipedream"],
    },
    {
      id: "voxvit-dev",
      org: "Voxvit",
      role: "Software Developer",
      start: "2024-05",
      end: "2024-12",
      mode: "Hybrid",
      line: "build",
      summary:
        "Built custom web apps for startups and businesses with low-code tools and REST API integrations.",
      highlights: [
        "Built apps around n8n, Make, Zapier and Airtable to automate workflows and remove manual tasks.",
        "Built data transformation flows between sources, keeping them consistent as they changed.",
        "Modeled relational data in Xano, with SQL for analysis and validation.",
      ],
      metrics: [],
      stack: ["Xano", "n8n", "Make", "Zapier", "Airtable", "Bubble", "JavaScript", "SQL", "REST APIs"],
    },
    {
      id: "freelance",
      org: "Freelance",
      role: "Software Developer, Cloud & Automation",
      start: "2023-05",
      end: "2024-05",
      mode: "Pereira, Colombia",
      line: "build",
      summary:
        "Independent developer for start-ups in the US and the UK: PaaS architecture, process automation and cloud platforms, shipped in agile iterations.",
      highlights: [
        "Ran Azure infrastructure: storage, cloud databases and CI/CD pipelines for deployments.",
        "Automated business processes with Make, n8n and Power Automate.",
        "Ran backends on Xano and Supabase, keeping them available and consistent as they scaled.",
        "Built full-stack apps on Bubble and WeWeb wired to third-party REST APIs.",
        "Reworked legacy setups to be faster, easier to maintain and cheaper to run.",
      ],
      metrics: [],
      stack: ["Azure", "GCP", "Supabase", "Xano", "Bubble", "WeWeb", "Make", "n8n", "Power Automate", "JavaScript"],
    },
    {
      id: "gira",
      org: "Universidad Tecnológica de Pereira",
      role: "Research Lead, GIRA group (part-time)",
      start: "2022-08",
      end: "2023-12",
      mode: "Pereira, Colombia",
      line: "research",
      summary:
        "Led applied research on new ways to estimate how fast an object moves from a single motion-blurred image.",
      highlights: [
        "Designed and implemented speed estimation algorithms from blurred images in Python, MATLAB and R.",
        "Led a small multidisciplinary team through every stage of the project.",
        "Wrote a peer-reviewed paper and presented the results at national conferences.",
      ],
      metrics: [],
      stack: ["Python", "MATLAB", "R", "Computer vision"],
    },
  ],

  education: [
    {
      id: "msc",
      school: "Universidad Tecnológica de Pereira",
      degree: "MSc in Artificial Intelligence and Data Science",
      start: "2025-02",
      end: null,
      line: "research",
      notes: ["Thesis on stock index prediction with hybrid deep learning and Spanish-language sentiment (see projects)."],
    },
    {
      id: "bsc",
      school: "Universidad Tecnológica de Pereira",
      degree: "BSc in Electronic Engineering",
      start: "2019-02",
      end: "2023-12",
      line: "research",
      notes: [
        "GPA 4.5 / 5.0, Summa Cum Laude.",
        "Merit scholarship during the degree.",
        "Signal processing, control systems and data analysis.",
      ],
    },
  ],

  projects: [
    {
      id: "homelab",
      name: "The mini PC",
      kind: "Homelab",
      year: "2026",
      tagline: "A small Intel box under the desk that runs my thesis, my tools and this website.",
      problem:
        "I wanted my own place to run long experiments, keep my data and publish things, without renting servers or opening ports at home.",
      approach: [
        "Debian with Docker Compose: every service lives in /opt/<service> with its own compose file and secrets.",
        "Caddy is the only HTTP entry point, with two listeners: one for private services, one for public sites.",
        "Pi-hole answers *.home.arpa on the LAN; Tailscale gives me the same services from anywhere.",
        "Public sites go out through a Cloudflare Tunnel that can only reach the public listener. No open ports on the router.",
        "Beszel for monitoring, Homepage as the dashboard, Syncthing and Filebrowser for files, MLflow for experiments.",
        "Configs are git repos; cron backs up the thesis data every 6 hours with hard-linked snapshots.",
      ],
      facts: [
        { k: "CPU", v: "Intel Core i7-6700T, 8 threads" },
        { k: "Memory", v: "8 GB" },
        { k: "Disk", v: "256 GB NVMe" },
        { k: "Containers", v: "11" },
        { k: "Open ports on the router", v: "0" },
        { k: "Backups", v: "every 6 h, 14 kept" },
      ],
      services: [
        { name: "Cloudflare Tunnel", role: "public edge", zone: "edge" },
        { name: "Caddy :8081", role: "public sites", zone: "public" },
        { name: "Caddy :80", role: "private services", zone: "private" },
        { name: "Pi-hole", role: "LAN DNS, *.home.arpa", zone: "private" },
        { name: "Tailscale", role: "private access from anywhere", zone: "private" },
        { name: "Homepage", role: "dashboard", zone: "private" },
        { name: "Beszel", role: "monitoring", zone: "private" },
        { name: "Filebrowser + Syncthing", role: "files", zone: "private" },
        { name: "Papers search", role: "thesis literature", zone: "private" },
        { name: "MLflow", role: "experiment tracking", zone: "private" },
        { name: "juanrome.com", role: "this site", zone: "public" },
      ],
      stack: ["Debian", "Docker", "Caddy", "Cloudflare Tunnel", "Tailscale", "Pi-hole", "Beszel", "Git"],
    },
    {
      id: "portfolio",
      name: "juanrome.com",
      kind: "This website",
      year: "2026",
      tagline: "Plain HTML, CSS and a little JavaScript, served from the mini PC.",
      problem:
        "A personal site that says who I am in a few seconds and looks like nobody else's, without a framework to maintain.",
      approach: [
        "The home page is a code editor: introduction() runs when it comes into view and prints a plain-English introduction. On phones the code follows the running line, so the result stays on screen.",
        "This experience page is a transit map drawn from one data file, the same file that holds my CV.",
        "No framework and no build step: hand-written HTML, CSS and JavaScript, self-hosted fonts, WebP images.",
        "Strict security headers and a Content Security Policy; asset URLs carry the commit, so a deploy never meets a stale cache.",
        "A deploy script ships only committed code; next up is a dev → qa → main pipeline with security scans.",
      ],
      facts: [
        { k: "Framework", v: "none" },
        { k: "Home page weight", v: "~136 KB" },
        { k: "Lighthouse", v: "100 performance, 100 accessibility" },
        { k: "Portrait", v: "1.8 MB → 34 KB" },
        { k: "Hosting", v: "the mini PC, via Cloudflare Tunnel" },
      ],
      stack: ["HTML", "CSS", "JavaScript", "SVG", "Caddy", "Cloudflare"],
    },
    {
      id: "thesis",
      name: "Sentiment and the COLCAP",
      kind: "MSc thesis",
      year: "2025–",
      tagline: "Can what people post in Spanish on X help predict Colombia's stock index?",
      problem:
        "Most financial sentiment work is in English and on US markets. The COLCAP is a smaller market, and the conversation about it happens in Spanish.",
      approach: [
        "Collected Spanish posts on X from 2015 to 2025 about the index and its companies.",
        "Rebuilt the index's historical composition to know which companies mattered when.",
        "Labeled the corpus with a pseudo-labeling pipeline and fine-tuned Spanish transformer models for financial sentiment.",
        "Fused sentiment with technical indicators and price data in hybrid deep learning models.",
        "Every experiment is tracked in MLflow; a self-hosted search engine keeps up with the literature.",
      ],
      facts: [
        { k: "Corpus", v: "posts on X, 2015–2025" },
        { k: "Experiments", v: "6, tracked in MLflow" },
        { k: "Models", v: "Spanish transformers + hybrid deep learning" },
        { k: "First market test", v: "sentiment + prices alone ≈ chance (AUC ≈ 0.5)" },
      ],
      stack: ["Python", "PyTorch", "Transformers", "LightGBM", "MLflow", "SQL"],
    },
    {
      id: "finops",
      name: "Cost allocation platform",
      kind: "Work, Organización Corona",
      year: "2026",
      tagline: "Every business area sees what its cloud projects use and what they cost.",
      problem:
        "Quoting a cloud service, deploying it and assigning its cost to the right area took a week and a half of manual work.",
      approach: [
        "Cost and usage extracted with SQL and Databricks notebooks.",
        "An observability layer and Power BI dashboards per business area.",
        "A marketplace that turns a request into a quote and an IaC repository automatically.",
      ],
      facts: [
        { k: "Lead time", v: "1.5 weeks → ~1 day" },
        { k: "Built on", v: "Azure, Databricks, Terraform, Power BI" },
      ],
      stack: ["Azure", "Azure Databricks", "SQL", "Terraform", "Azure DevOps", "Power BI"],
    },
    {
      id: "blur",
      name: "Speed from motion blur",
      kind: "Research, GIRA",
      year: "2022–2023",
      tagline: "Estimating how fast something moved from the blur it leaves in one photo.",
      problem:
        "A blurred photo usually means lost information. We used the blur itself as the measurement.",
      approach: [
        "Modeled the blur produced by motion during the exposure.",
        "Implemented and compared estimation methods in Python, MATLAB and R.",
        "Published a peer-reviewed paper and presented at national conferences.",
      ],
      facts: [
        { k: "Output", v: "peer-reviewed paper, national conferences" },
        { k: "Team", v: "small, multidisciplinary, which I led" },
      ],
      stack: ["Python", "MATLAB", "R"],
    },
  ],

  certifications: ["Google Data Analytics Professional Certificate"],
  skills: [
    "Analytical problem solving",
    "Data-driven decisions",
    "Quality control",
    "Agile project management",
    "Technical leadership and mentoring",
    "Clear communication",
    "Adaptability",
  ],
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "C1" },
  ],
  interests: ["Gym", "Track and field", "Basketball", "Reading", "Homelabbing"],
};

// helpers shared by the explorations
window.CVUtil = {
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  fmt(ym) {
    if (!ym) return "Present";
    const [y, m] = ym.split("-").map(Number);
    return `${CVUtil.months[m - 1]} ${y}`;
  },
  range(a, b) { return `${CVUtil.fmt(a)} – ${CVUtil.fmt(b)}`; },
  toNum(ym) {
    if (!ym) { const d = new Date(); return d.getFullYear() + d.getMonth() / 12; }
    const [y, m] = ym.split("-").map(Number);
    return y + (m - 1) / 12;
  },
  esc(s) {
    return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  },
};
