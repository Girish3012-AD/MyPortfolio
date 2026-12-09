export const site = {
  name: "Girish Prakash Mahajan",
  short: "Girish Mahajan",
  email: "gpmahajan075@gmail.com",
  eyebrow: "DATA SCIENCE · GENAI SYSTEMS · ANALYTICS | SHIRPUR, MH · OPEN TO RELOCATE",
  headline: { before: "I build data & AI systems", italic: "that *ship*" },
  bio:
    "B.Tech CSE (Data Science) student at R.C. Patel Institute of Technology, Shirpur (2024–2028) and Co-Founder at ilabs. I don't just train models in notebooks—I engineer end-to-end analytics pipelines, agentic AI workflows, and production web platforms that solve real operational bottlenecks. Focused on applied Data Science, Data Engineering, and Generative AI systems.",
  focus: [],
  status: "Open to 2027 Internships & Full-Time Roles",
  roles: "Co-Founder @ ilabs",
}

export const links = {
  github: "https://github.com/Girish3012-AD",
  linkedin: "https://www.linkedin.com/in/girish-mahajan-1ab914301/",
  devpost: "https://devpost.com/prakashmahajan075",
  leetcode: "https://leetcode.com/u/GIRISHMAHAJAN/",
  aws: "https://builder.aws.com/community/@girish076",
}

// ilabs Ventures - 3 projects
export const ventures: Item[] = [
  {
    category: "Technology Studio",
    title: "ilabs",
    description:
      "Co-founded ilabs to turn messy manual workflows into reliable commercial software and operational platforms for local businesses and industrial clients.",
    tags: ["SaaS", "Operations", "Full-Stack"],
  },
  {
    category: "Operations Software",
    title: "Management Software SSM",
    description:
      "Built a commercial business management platform purchased and actively used by a Shirpur-based social media marketing franchise to unify employee attendance, client deliverables, payroll, and cashflow. Repository: https://github.com/ilabs4u/Management-Software-SSM",
    tags: ["Commercial SaaS", "Operations Platform", "Payroll & Cashflow"],
  },
  {
    category: "Freelance Platform",
    title: "CreatorHub",
    description:
      "Audited and engineered a freelance management platform with role-based workflows and edge deployment.",
    tags: ["Next.js 15", "TypeScript", "Tailwind v4", "Supabase", "Cloudflare Pages"],
  },
]

// Flagship Systems - 3 projects
export const flagship: Item[] = [
  {
    category: "Agentic Geospatial AI",
    meta: "2026",
    title: "SATQuery AI (CogniSights)",
    description:
      "Built for Smart India Hackathon (PS26167). Engineered an agentic vision-language and spatial grounding system for Sentinel-1 SAR and Sentinel-2 optical imagery with an NDWI flood-analysis workflow, deterministic GIS audits, and 439 passing tests.",
    tags: ["Agentic VLM", "Sentinel-1/2", "GIS Audits", "Python"],
  },
  {
    category: "Real-Time Fraud ST-GNN",
    meta: "2026",
    title: "GraphGuard AI",
    description:
      "Dynamic Spatio-Temporal Graph Neural Network (GAT + LSTM) for real-time fraud topology and anti-money laundering. Compiled to ONNX for ARM CPU inference with Memgraph and FastAPI, sustaining 50–100 TPS on a zero-cost Oracle Cloud VPS.",
    tags: ["PyTorch Geometric", "ONNX", "Memgraph", "50–100 TPS"],
  },
  {
    category: "Predictive Analytics",
    meta: "2026",
    title: "Customer Churn & Retention Pipeline",
    description:
      "End-to-end retention engine processing 5,000 customer records, 60,000+ transactions, and 1.8M+ events. Achieved 0.86 ROC-AUC using XGBoost with SHAP interpretability, K-Means segmentation, FastAPI endpoints, and a Streamlit dashboard.",
    tags: ["XGBoost", "0.86 ROC-AUC", "SHAP", "FastAPI & Streamlit"],
  },
]

// Additional projects - 3 more
export const extraProjects: Item[] = [
  {
    category: "GenAI Simulator",
    title: "MockInterviewer (InterviewCopilot)",
    description:
      "Multi-step AI mock interview simulator with STAR scorecard evaluation built for the Build with Gemini XPRIZE hackathon.",
    tags: ["Gemini API", "FastAPI", "Dockerized MySQL", "React"],
  },
  {
    category: "Freelance Platform",
    title: "CreatorHub",
    description:
      "Audited and engineered a freelance management platform with role-based workflows and edge deployment.",
    tags: ["Next.js 15", "TypeScript", "Tailwind v4", "Supabase", "Cloudflare Pages"],
  },
  {
    category: "Web Utility",
    title: "Digital Complaint Box",
    description:
      "Full-stack complaint submission and tracking portal with structured status management.",
    tags: ["Flask", "SQLite", "JavaScript"],
  },
]

export type Item = {
  category: string
  meta?: string
  title: string
  description: string
  tags: string[]
}