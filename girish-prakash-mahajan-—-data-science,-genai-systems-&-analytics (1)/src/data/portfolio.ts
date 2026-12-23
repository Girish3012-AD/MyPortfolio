export interface ProfileLink {
  id: string;
  label: string;
  url: string;
  handle: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  featured: boolean;
  track: string;
  category: string;
  year?: string;
  summary: string;
  image: string;
  imageAlt: string;
  tags: string[];
  headlineMetric: string;
  headlineMetricLabel: string;
  repoUrl?: string;
  pmpa: {
    problem: string;
    method: string;
    proof: string;
    action: string;
  };
  stack: string[];
}

export interface ChartDataPoint {
  month: string;
  segment: "High-Value Annual" | "Monthly Active" | "New Onboarding" | "At-Risk Dormant";
  retentionRate: number;
  churnRate: number;
  flaggedAccounts: number;
  riskIndex: number;
}

export interface QualityCheckEntry {
  id: string;
  layer: string;
  system: string;
  checkTitle: string;
  summary: string;
  control: string;
}

export interface CodeSnippet {
  id: string;
  language: "SQL" | "Python";
  tabLabel: string;
  filename: string;
  context: string;
  code: string;
}

export const SITE_PROFILE = {
  name: "Girish Prakash Mahajan",
  shortName: "Girish Mahajan",
  tagline: "Data Analyst | SQL, Python & BI",
  eyebrow: "DATA ANALYST · DATA SCIENCE · GENAI SYSTEMS | SHIRPUR, MH · OPEN TO RELOCATE",
  headlineBefore: "I turn messy data into",
  headlineItalic: "audited actions",
  bio:
    "B.Tech CSE (Data Science) student at RCPIT Shirpur and Co-Founder at ilabs. I build end-to-end SQL, Python, and AI pipelines that solve real operational bottlenecks.",
  status: "Open to 2027 Internships & Full-Time Roles",
  role: "Co-Founder @ ilabs",
  institution: "R.C. Patel Institute of Technology, Shirpur",
  degree: "B.Tech CSE (Data Science)",
  gradYears: "2024–2028",
  location: "Shirpur, Maharashtra, India · Open to Relocate (Pune / Mumbai / Remote)",
  email: "prakashmahajan075@gmail.com",
  heroImage: "./src/assets/images/hero_studio_desk_1797834737593.jpg",
} as const;

export const PROFILE_LINKS: ProfileLink[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/girish-mahajan-1ab914301/",
    handle: "in/girish-mahajan-1ab914301",
  },
  {
    id: "github",
    label: "GitHub",
    url: "https://github.com/Girish3012-AD",
    handle: "Girish3012-AD",
  },
  {
    id: "leetcode",
    label: "LeetCode",
    url: "https://leetcode.com/u/GIRISHMAHAJAN/",
    handle: "u/GIRISHMAHAJAN",
  },
  {
    id: "devpost",
    label: "Devpost",
    url: "https://devpost.com/gpmahajan075?ref_content=user-portfolio&ref_feature=portfolio&ref_medium=global-nav",
    handle: "gpmahajan075",
  },
  {
    id: "aws",
    label: "AWS Builder",
    url: "https://builder.aws.com/community/@girish076",
    handle: "@girish076",
  },
];

export const SKILLS_GROUPS = [
  {
    title: "Analytics & BI",
    items: ["SQL", "Python", "Pandas", "Power BI / Tableau", "Streamlit"],
  },
  {
    title: "Machine Learning & AI",
    items: ["XGBoost", "SHAP", "K-Means", "PyTorch Geometric", "ONNX", "Gemini API"],
  },
  {
    title: "Backend & Data Systems",
    items: ["FastAPI", "PostgreSQL / MySQL", "Memgraph", "Docker", "Supabase"],
  },
  {
    title: "Web & Deployment",
    items: ["TypeScript", "React / Next.js", "Tailwind CSS", "Cloudflare Pages", "Oracle Cloud ARM"],
  },
] as const;

export const FEATURED_PROJECTS: CaseStudy[] = [
  {
    id: "churn-retention",
    number: "01",
    title: "Customer Churn & Retention Pipeline",
    featured: true,
    track: "Predictive Analytics",
    category: "Predictive Analytics",
    year: "2026",
    summary:
      "Processed 1.8M+ events and 60,000+ transactions across 5,000 customers to score churn risk and explain attrition drivers via API and BI dashboard.",
    image: "./src/assets/images/churn_editorial_1797834738027.jpg",
    imageAlt: "Editorial studio photograph representing tabular analytics and retention modeling",
    tags: ["XGBoost", "SHAP", "FastAPI", "Streamlit"],
    headlineMetric: "0.86 ROC-AUC · 1.8M+ events",
    headlineMetricLabel: "Retention modeling performance",
    pmpa: {
      problem:
        "Identify churn-prone customers across multi-table behavioral histories (records, transactions, and high-volume event logs) before attrition happens.",
      method:
        "Engineered an end-to-end retention pipeline integrating XGBoost classification, SHAP factor-level interpretability, and K-Means customer segmentation served via FastAPI and a Streamlit dashboard.",
      proof:
        "Processed 5,000 customer records, 60,000+ transactions, and 1.8M+ events with a reported 0.86 ROC-AUC.",
      action:
        "Exposed scored risk predictions and interpretable drivers through API endpoints and an interactive dashboard so retention teams can prioritize at-risk segments.",
    },
    stack: ["Python", "XGBoost", "SHAP", "K-Means", "FastAPI", "Streamlit"],
  },
  {
    id: "satquery-ai",
    number: "02",
    title: "SATQuery AI",
    featured: true,
    track: "Agentic Geospatial AI",
    category: "Agentic Geospatial AI",
    year: "2026",
    summary:
      "Built an agentic vision-language and spatial grounding system for Sentinel-1/2 flood analysis with deterministic GIS audits for Smart India Hackathon.",
    image: "./src/assets/images/satquery_editorial_1797834734973.jpg",
    imageAlt: "Editorial earth observation photograph representing satellite flood analysis",
    tags: ["Agentic VLM", "Sentinel-1/2", "GIS Audits", "Python"],
    headlineMetric: "439 passing tests · SIH PS26167",
    headlineMetricLabel: "Deterministic verification suite",
    pmpa: {
      problem:
        "Natural-language queries over multi-sensor satellite imagery (SAR and optical) risk hallucinated spatial claims without deterministic geospatial verification.",
      method:
        "Built an agentic vision-language and spatial grounding pipeline spanning Sentinel-1 SAR and Sentinel-2 optical imagery with an NDWI flood-analysis workflow and deterministic GIS audits.",
      proof:
        "Delivered for Smart India Hackathon problem statement PS26167 with 439 passing automated tests.",
      action:
        "Grounded flood-analysis answers through deterministic GIS checks so analysts receive auditable outputs rather than unverified model text.",
    },
    stack: ["Python", "Agentic VLM", "Sentinel-1 SAR", "Sentinel-2 Optical", "NDWI", "GIS Audits"],
  },
  {
    id: "graphguard-ai",
    number: "03",
    title: "GraphGuard AI",
    featured: true,
    track: "Real-Time Fraud Detection",
    category: "Real-Time Fraud ST-GNN",
    year: "2026",
    summary:
      "Compiled a dynamic Spatio-Temporal GNN (GAT + LSTM) to ONNX for real-time AML and fraud topology inference on free-tier ARM compute.",
    image: "./src/assets/images/graphguard_editorial_1797834736931.jpg",
    imageAlt: "Minimalist architectural network photograph representing graph fraud detection",
    tags: ["PyTorch Geometric", "ONNX", "Memgraph", "FastAPI"],
    headlineMetric: "50–100 TPS · Zero-cost ARM VPS",
    headlineMetricLabel: "ARM CPU inference throughput",
    pmpa: {
      problem:
        "Detect evolving fraud rings and anti-money laundering topologies in real time under strict zero-cost compute constraints.",
      method:
        "Designed a dynamic Spatio-Temporal Graph Neural Network (GAT + LSTM) in PyTorch Geometric, compiled to ONNX for ARM CPU inference, integrated with Memgraph and FastAPI.",
      proof:
        "Sustained 50–100 transactions per second (TPS) on a zero-cost Oracle Cloud ARM VPS.",
      action:
        "Enabled live graph-topology inference without GPU infrastructure overhead, lowering deployment barriers for cost-sensitive monitoring teams.",
    },
    stack: ["PyTorch Geometric", "GAT + LSTM", "ONNX", "Memgraph", "FastAPI", "Oracle Cloud ARM"],
  },
  {
    id: "management-software-ssm",
    number: "04",
    title: "Management Software SSM",
    featured: true,
    track: "Commercial SaaS",
    category: "Operations Platform",
    year: "2026",
    summary:
      "Commercial operations platform unifying attendance, client deliverables, payroll, and cashflow for a Shirpur social media marketing franchise.",
    image: "./src/assets/images/venture_ssm_editorial_1797834737559.jpg",
    imageAlt: "Editorial studio ledger photograph representing business operations software",
    tags: ["Commercial SaaS", "Operations", "Payroll", "Cashflow"],
    headlineMetric: "Commercial deployment · Active client",
    headlineMetricLabel: "Purchased by Shirpur franchise",
    repoUrl: "https://github.com/ilabs4u/Management-Software-SSM",
    pmpa: {
      problem:
        "A Shirpur-based social media marketing franchise tracked employee attendance, client deliverables, payroll, and cashflow across fragmented manual workflows.",
      method:
        "Engineered a unified commercial business management platform under ilabs covering attendance, deliverables tracking, payroll, and cashflow operations.",
      proof:
        "Purchased and actively used in daily operations by the franchise.",
      action:
        "Replaced scattered spreadsheets and chat logs with a single operational source of truth for team scheduling and financial tracking.",
    },
    stack: ["Commercial SaaS", "Operations Platform", "Payroll & Cashflow"],
  },
];

export const MORE_PROJECTS: CaseStudy[] = [
  {
    id: "ilabs",
    number: "05",
    title: "ilabs",
    featured: false,
    track: "Technology Studio",
    category: "Venture",
    year: "2024–Present",
    summary:
      "Co-founded studio building reliable commercial software and operational platforms for local businesses and industrial clients.",
    image: "./src/assets/images/intro_workstation_1797834738540.jpg",
    imageAlt: "Editorial workspace photograph representing the ilabs technology studio",
    tags: ["SaaS", "Operations", "Full-Stack"],
    headlineMetric: "Co-Founder",
    headlineMetricLabel: "Commercial software delivery",
    pmpa: {
      problem:
        "Local businesses and industrial clients often rely on manual spreadsheets, chat threads, and paper logs that bottleneck execution.",
      method:
        "Co-founded a technology studio focused on scoping operational bottlenecks and shipping maintainable web platforms.",
      proof:
        "Shipped commercial operations software (Management Software SSM) actively used by a paying franchise client.",
      action:
        "Translated workflow pain points directly into structured databases, role-based dashboards, and deployed software.",
    },
    stack: ["SaaS", "Operations", "Full-Stack"],
  },
  {
    id: "creatorhub",
    number: "06",
    title: "CreatorHub",
    featured: false,
    track: "Freelance Platform",
    category: "Full-Stack Build",
    year: "2026",
    summary:
      "Audited and engineered a freelance management platform with role-based workflows and edge deployment.",
    image: "./src/assets/images/broadsheet_studio_inset_1797834764312.jpg",
    imageAlt: "Minimalist studio desk photograph representing web platform engineering",
    tags: ["Next.js 15", "TypeScript", "Supabase", "Cloudflare Pages"],
    headlineMetric: "RBAC + Edge Deployment",
    headlineMetricLabel: "Multi-role workflow platform",
    pmpa: {
      problem:
        "Freelance teams require strict separation between roles and fast delivery without brittle manual handoffs.",
      method:
        "Audited and engineered role-based workflows using Next.js 15, TypeScript, Tailwind v4, and Supabase, deployed on Cloudflare Pages.",
      proof:
        "Completed full-stack architecture audit and edge deployment.",
      action:
        "Standardized role permissions and hosting for responsive multi-role operations.",
    },
    stack: ["Next.js 15", "TypeScript", "Tailwind v4", "Supabase", "Cloudflare Pages"],
  },
  {
    id: "mock-interviewer",
    number: "07",
    title: "MockInterviewer (InterviewCopilot)",
    featured: false,
    track: "GenAI Simulator",
    category: "Hackathon Build",
    year: "2026",
    summary:
      "Multi-step AI mock interview simulator with STAR scorecard evaluation built for the Build with Gemini XPRIZE hackathon.",
    image: "./src/assets/images/hero_studio_desk_1797834737593.jpg",
    imageAlt: "Editorial desk photograph representing applied GenAI product building",
    tags: ["Gemini API", "FastAPI", "Dockerized MySQL", "React"],
    headlineMetric: "STAR Scorecard",
    headlineMetricLabel: "Build with Gemini XPRIZE",
    pmpa: {
      problem:
        "Candidates practicing interviews rarely receive structured feedback tied to Situation, Task, Action, and Result.",
      method:
        "Built a multi-step simulator using Gemini API, FastAPI, Dockerized MySQL, and React to score answers against a STAR rubric.",
      proof:
        "Submitted for the Build with Gemini XPRIZE hackathon.",
      action:
        "Turned open-ended practice responses into structured, reviewable evaluation steps.",
    },
    stack: ["Gemini API", "FastAPI", "Dockerized MySQL", "React"],
  },
  {
    id: "digital-complaint-box",
    number: "08",
    title: "Digital Complaint Box",
    featured: false,
    track: "Web Application",
    category: "Full-Stack Utility",
    summary:
      "Lightweight complaint submission and tracking web application built with Flask, SQLite, and JavaScript.",
    image: "./src/assets/images/venture_ssm_editorial_1797834737559.jpg",
    imageAlt: "Studio photograph representing structured intake and tracking workflows",
    tags: ["Flask", "SQLite", "JavaScript"],
    headlineMetric: "Flask + SQLite",
    headlineMetricLabel: "Structured issue tracking",
    pmpa: {
      problem:
        "Paper or ad-hoc complaint channels make issue intake and follow-up hard to track.",
      method:
        "Built a focused digital complaint intake and persistence workflow using Flask, SQLite, and vanilla JavaScript.",
      proof:
        "End-to-end relational CRUD workflow for structured complaint logging and review.",
      action:
        "Replaced informal complaint notes with a searchable local submission log.",
    },
    stack: ["Flask", "SQLite", "JavaScript"],
  },
];

export const SYNTHETIC_CHURN_SERIES: ChartDataPoint[] = [
  { month: "Oct", segment: "High-Value Annual", retentionRate: 96.4, churnRate: 3.6, flaggedAccounts: 14, riskIndex: 22 },
  { month: "Nov", segment: "High-Value Annual", retentionRate: 95.8, churnRate: 4.2, flaggedAccounts: 17, riskIndex: 25 },
  { month: "Dec", segment: "High-Value Annual", retentionRate: 96.1, churnRate: 3.9, flaggedAccounts: 15, riskIndex: 24 },
  { month: "Jan", segment: "High-Value Annual", retentionRate: 97.0, churnRate: 3.0, flaggedAccounts: 11, riskIndex: 19 },
  { month: "Feb", segment: "High-Value Annual", retentionRate: 96.8, churnRate: 3.2, flaggedAccounts: 12, riskIndex: 21 },
  { month: "Mar", segment: "High-Value Annual", retentionRate: 97.4, churnRate: 2.6, flaggedAccounts: 9, riskIndex: 18 },
  { month: "Oct", segment: "Monthly Active", retentionRate: 88.2, churnRate: 11.8, flaggedAccounts: 62, riskIndex: 44 },
  { month: "Nov", segment: "Monthly Active", retentionRate: 87.5, churnRate: 12.5, flaggedAccounts: 68, riskIndex: 47 },
  { month: "Dec", segment: "Monthly Active", retentionRate: 86.9, churnRate: 13.1, flaggedAccounts: 74, riskIndex: 51 },
  { month: "Jan", segment: "Monthly Active", retentionRate: 88.7, churnRate: 11.3, flaggedAccounts: 59, riskIndex: 42 },
  { month: "Feb", segment: "Monthly Active", retentionRate: 89.4, churnRate: 10.6, flaggedAccounts: 55, riskIndex: 39 },
  { month: "Mar", segment: "Monthly Active", retentionRate: 90.1, churnRate: 9.9, flaggedAccounts: 51, riskIndex: 37 },
  { month: "Oct", segment: "New Onboarding", retentionRate: 79.6, churnRate: 20.4, flaggedAccounts: 95, riskIndex: 63 },
  { month: "Nov", segment: "New Onboarding", retentionRate: 80.2, churnRate: 19.8, flaggedAccounts: 91, riskIndex: 60 },
  { month: "Dec", segment: "New Onboarding", retentionRate: 78.4, churnRate: 21.6, flaggedAccounts: 104, riskIndex: 66 },
  { month: "Jan", segment: "New Onboarding", retentionRate: 81.5, churnRate: 18.5, flaggedAccounts: 84, riskIndex: 57 },
  { month: "Feb", segment: "New Onboarding", retentionRate: 82.9, churnRate: 17.1, flaggedAccounts: 78, riskIndex: 53 },
  { month: "Mar", segment: "New Onboarding", retentionRate: 83.6, churnRate: 16.4, flaggedAccounts: 72, riskIndex: 50 },
  { month: "Oct", segment: "At-Risk Dormant", retentionRate: 64.5, churnRate: 35.5, flaggedAccounts: 148, riskIndex: 82 },
  { month: "Nov", segment: "At-Risk Dormant", retentionRate: 63.1, churnRate: 36.9, flaggedAccounts: 156, riskIndex: 85 },
  { month: "Dec", segment: "At-Risk Dormant", retentionRate: 61.8, churnRate: 38.2, flaggedAccounts: 164, riskIndex: 88 },
  { month: "Jan", segment: "At-Risk Dormant", retentionRate: 65.2, churnRate: 34.8, flaggedAccounts: 141, riskIndex: 79 },
  { month: "Feb", segment: "At-Risk Dormant", retentionRate: 66.9, churnRate: 33.1, flaggedAccounts: 132, riskIndex: 75 },
  { month: "Mar", segment: "At-Risk Dormant", retentionRate: 68.0, churnRate: 32.0, flaggedAccounts: 126, riskIndex: 72 },
];

export const CHART_SEGMENTS = [
  "All Segments",
  "High-Value Annual",
  "Monthly Active",
  "New Onboarding",
  "At-Risk Dormant",
] as const;

export const QUALITY_CHECKS: QualityCheckEntry[] = [
  {
    id: "dq-churn-volume",
    layer: "Data Quality",
    system: "Customer Churn Pipeline",
    checkTitle: "Grain Reconciliation & Duplicate Checks",
    summary: "Aggregates 60,000+ transactions and 1.8M+ events down to customer_id + snapshot_date keys across 5,000 customer records.",
    control: "Prevents join fan-out, orphan events, and negative settled totals prior to model training.",
  },
  {
    id: "mi-churn-leakage",
    layer: "Model Integrity",
    system: "Customer Churn Pipeline",
    checkTitle: "Temporal Split & Feature Leakage Guard",
    summary: "Separates historical feature windows from future churn label windows before fitting XGBoost (0.86 ROC-AUC).",
    control: "Validates top SHAP drivers to catch post-churn proxies before serving predictions via FastAPI.",
  },
  {
    id: "gis-satquery",
    layer: "Geospatial QA",
    system: "SATQuery AI",
    checkTitle: "Deterministic GIS Verification (439 Tests)",
    summary: "Checks CRS alignment, valid pixel ratios, and NDWI thresholds on Sentinel-1/2 imagery before synthesizing natural-language answers.",
    control: "Automated suite prevents hallucinated spatial claims in flood-analysis responses.",
  },
  {
    id: "edge-graphguard",
    layer: "Serving Reliability",
    system: "GraphGuard AI",
    checkTitle: "ONNX Export & ARM Throughput",
    summary: "Compiles PyTorch Geometric ST-GNN (GAT + LSTM) to ONNX for CPU inference alongside Memgraph and FastAPI.",
    control: "Sustains 50–100 TPS on a zero-cost Oracle Cloud ARM VPS without GPU overhead.",
  },
];

export const CODE_SNIPPETS: CodeSnippet[] = [
  {
    id: "sql-cohort-churn",
    language: "SQL",
    tabLabel: "Cohort Churn SQL",
    filename: "cohort_churn_retention.sql",
    context: "Illustrative SQL pattern for monthly customer retention & churn aggregation.",
    code: `-- Illustrative leakage-safe retention aggregation
WITH monthly_activity AS (
  SELECT
    customer_id,
    DATE_TRUNC('month', event_ts)::date AS activity_month,
    COUNT(*)                            AS event_count,
    COUNT(DISTINCT event_type)          AS distinct_actions
  FROM analytics.events
  WHERE event_ts >= DATE '2025-10-01'
    AND event_ts <  DATE '2026-04-01'
  GROUP BY 1, 2
),
cohort_base AS (
  SELECT
    c.customer_id,
    c.segment_name,
    a.activity_month,
    a.event_count,
    COALESCE(t.txn_amount_sum, 0) AS monthly_spend,
    LEAD(a.activity_month) OVER (
      PARTITION BY c.customer_id
      ORDER BY a.activity_month
    ) AS next_active_month
  FROM analytics.customers c
  INNER JOIN monthly_activity a
    ON a.customer_id = c.customer_id
  LEFT JOIN (
    SELECT
      customer_id,
      DATE_TRUNC('month', txn_ts)::date AS txn_month,
      SUM(amount) AS txn_amount_sum
    FROM analytics.transactions
    WHERE status = 'settled'
    GROUP BY 1, 2
  ) t
    ON t.customer_id = c.customer_id
   AND t.txn_month = a.activity_month
)
SELECT
  activity_month,
  segment_name,
  COUNT(*) AS active_customers,
  ROUND(
    100.0 * AVG(CASE WHEN next_active_month IS NULL THEN 1.0 ELSE 0.0 END),
    2
  ) AS observed_churn_pct,
  PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY monthly_spend) AS median_spend
FROM cohort_base
GROUP BY 1, 2
ORDER BY 1, 2;`,
  },
  {
    id: "sql-dq-checks",
    language: "SQL",
    tabLabel: "Data Quality SQL",
    filename: "data_quality_assertions.sql",
    context: "SQL gate verifying duplicate keys, orphan events, negative amounts, and timestamps.",
    code: `-- Pre-modeling data quality assertions
SELECT
  'duplicate_transaction_ids' AS check_name,
  COUNT(*) - COUNT(DISTINCT transaction_id) AS violation_count
FROM analytics.transactions
UNION ALL
SELECT
  'orphan_events_without_customer' AS check_name,
  COUNT(*) AS violation_count
FROM analytics.events e
LEFT JOIN analytics.customers c
  ON c.customer_id = e.customer_id
WHERE c.customer_id IS NULL
UNION ALL
SELECT
  'negative_settled_amounts' AS check_name,
  COUNT(*) AS violation_count
FROM analytics.transactions
WHERE status = 'settled'
  AND amount < 0
UNION ALL
SELECT
  'future_event_timestamps' AS check_name,
  COUNT(*) AS violation_count
FROM analytics.events
WHERE event_ts > CURRENT_TIMESTAMP;`,
  },
  {
    id: "py-xgb-shap",
    language: "Python",
    tabLabel: "XGBoost + SHAP",
    filename: "churn_pipeline.py",
    context: "Illustrative Python training pattern combining temporal split, XGBoost, and SHAP.",
    code: `# Illustrative retention modeling pipeline
from dataclasses import dataclass
import pandas as pd
import shap
from sklearn.metrics import roc_auc_score
from xgboost import XGBClassifier

@dataclass
class EvaluationSummary:
    train_rows: int
    val_rows: int
    roc_auc: float
    top_drivers: list[str]

def train_and_evaluate(df: pd.DataFrame, cutoff: pd.Timestamp, features: list[str]) -> EvaluationSummary:
    train = df[df["snapshot_date"] < cutoff].copy()
    valid = df[df["snapshot_date"] >= cutoff].copy()

    model = XGBClassifier(
        n_estimators=250,
        max_depth=4,
        learning_rate=0.05,
        subsample=0.85,
        colsample_bytree=0.8,
        eval_metric="auc",
        random_state=42,
    )
    model.fit(train[features], train["churn_30d"])

    preds = model.predict_proba(valid[features])[:, 1]
    auc = float(roc_auc_score(valid["churn_30d"], preds))

    explainer = shap.TreeExplainer(model)
    shap_vals = explainer.shap_values(valid[features])
    mean_abs = pd.Series(abs(shap_vals).mean(axis=0), index=features)
    top_drivers = mean_abs.sort_values(ascending=False).head(5).index.tolist()

    return EvaluationSummary(
        train_rows=len(train),
        val_rows=len(valid),
        roc_auc=round(auc, 4),
        top_drivers=top_drivers,
    )`,
  },
  {
    id: "py-gis-audit",
    language: "Python",
    tabLabel: "GIS Check",
    filename: "ndwi_spatial_check.py",
    context: "Deterministic NDWI flood-mask check before vision-language synthesis.",
    code: `# Deterministic NDWI sanity check
import numpy as np

def audit_ndwi_scene(green_band: np.ndarray, nir_band: np.ndarray, pixel_area_m2: float) -> dict:
    if green_band.shape != nir_band.shape:
        raise ValueError("Band shapes must match after CRS/grid alignment.")

    denom = green_band.astype("float64") + nir_band.astype("float64")
    valid_mask = np.isfinite(denom) & (denom > 0)
    ndwi = np.full(denom.shape, np.nan, dtype="float64")
    ndwi[valid_mask] = (green_band[valid_mask] - nir_band[valid_mask]) / denom[valid_mask]

    water_mask = valid_mask & (ndwi > 0.2)
    valid_ratio = float(valid_mask.mean())

    return {
        "valid_pixel_ratio": round(valid_ratio, 4),
        "water_pixels": int(water_mask.sum()),
        "estimated_water_km2": round((water_mask.sum() * pixel_area_m2) / 1e6, 3),
        "passed": bool(valid_ratio >= 0.70),
    }`,
  },
];

export const ASK_SUGGESTED_QUESTIONS = [
  "What's his strongest SQL/Python project?",
  "How did he deploy GraphGuard AI at zero cost?",
  "Is he open to relocating for 2027 roles?",
];

export function isSafeHttpOrMailtoUrl(url: string | undefined): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" || parsed.protocol === "mailto:";
  } catch {
    return false;
  }
}
