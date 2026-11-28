/* All site content lives here. Edit this file to change what the portfolio shows.
   Dates use "YYYY-MM". end: null means the role is current. */

const profile = {
  name: "Ziyan Rilwan",
  role: "Data Analyst",
  standfirst:
    "Data analyst and software engineer. I build the dashboards, pipelines and SQL that operations teams use to make decisions, and I document the numbers so they can be trusted.",
  resumeLink: "./Ziyan-Rilwan.pdf", // Set to "" to hide the link
  email: "ziyanrilwan@gmail.com",
  phone: "+971 50 648 0018",
  links: [
    {label: "LinkedIn", url: "https://linkedin.com/in/ziyan-rilwan"},
    {label: "GitHub", url: "https://github.com/ziyanoffl"}
  ]
};

// "years" is calculated from the earliest role start date.
const highlights = [
  {
    kind: "years",
    label: "years in data roles",
    note: "Counted from September 2023, across TecHome Technologies and Emerson."
  },
  {
    value: 30,
    suffix: "%",
    label: "less manual work in data ingestion",
    note: "From automating ingestion and transformation with PowerApps, SharePoint and Python at Emerson."
  },
  {
    value: 1,
    suffix: "st",
    label: "Class Honours, BSc Software Engineering",
    note: "Solent University, 2024. Equivalent to a 3.7 to 4.0 GPA."
  }
];

const letter = [
  "I work where operations meet data. At Emerson I build and maintain the Power BI dashboards that track operational KPIs, along with the PowerApps, SharePoint and Python pipelines that feed them.",
  "Before that I spent eighteen months at TecHome Technologies designing Power BI reporting for sales, marketing and operations, writing the SQL behind it and reconciling the figures that reached the executive team.",
  "My training is in software engineering, with a first-class BSc from Solent University and a postgraduate diploma in data science from Manipal. It shows in how I work: tested queries, documented metric definitions, and reports that answer a clear question."
];

const experience = [
  {
    role: "IT Analyst",
    company: "Emerson",
    short: "Emerson",
    start: "2026-03",
    end: null,
    summary:
      "Full-time IT Analyst, continuing the BI dashboard and data automation work started during the internship.",
    points: []
  },
  {
    role: "IT Analyst Intern",
    company: "Emerson",
    short: "Emerson",
    start: "2025-07",
    end: "2026-03",
    summary:
      "Built and maintained interactive Power BI dashboards for operational KPIs.",
    points: [
      "Automated data ingestion and transformation pipelines using PowerApps, SharePoint and Python scripts, reducing manual work by 30%.",
      "Partnered with data engineers to design secure, scalable data sources and optimise SQL queries for performance.",
      "Documented data flows and metric definitions so KPIs were tracked consistently across departments."
    ]
  },
  {
    role: "Data Analyst",
    company: "TecHome Technologies Pvt Ltd. (CONTEXT)",
    short: "TecHome",
    start: "2023-09",
    end: "2025-03",
    summary:
      "Designed and deployed Power BI dashboards tracking sales, marketing and operational metrics.",
    points: [
      "Developed and maintained complex SQL (joins, CTEs, window functions) for data validation and reporting.",
      "Ran data quality checks and reconciliation to keep executive dashboards accurate.",
      "Worked with leadership to define measurable KPIs and automate recurring reporting."
    ]
  }
];

// Use start/end for known months, or year for a completion year only.
const education = [
  {
    title: "Postgraduate Diploma in Data Science",
    school: "Manipal Academy of Higher Education (MAHE)",
    short: "MAHE",
    logo: require("./assets/images/manipal.png"),
    start: "2025-03",
    end: "2026-01",
    note: "Advanced machine learning, NLP, deep learning and applied data science projects."
  },
  {
    title: "BSc (Hons) Software Engineering",
    school: "Solent University",
    short: "Solent",
    logo: require("./assets/images/solent_uni.png"),
    year: 2024,
    note: "First Class Honours. Machine learning, data science, DevOps, an industrial consulting project and a dissertation."
  }
];

const capabilities = {
  // Self-assessed, shown as Fig. 2
  proficiency: [
    {name: "SQL and data analysis", value: 90},
    {name: "Business intelligence: Power BI", value: 85},
    {name: "Python and statistics", value: 75}
  ],
  instruments: [
    {
      group: "Analysis",
      items: [
        "SQL: joins, CTEs, window functions",
        "Python: Pandas, NumPy, Matplotlib",
        "Excel"
      ]
    },
    {group: "Reporting", items: ["Power BI"]},
    {
      group: "Automation",
      items: ["PowerApps", "SharePoint", "Python scripting"]
    },
    {
      group: "Engineering",
      items: ["JavaScript, React, Node.js", "HTML and CSS", "Docker, AWS, Git"]
    }
  ]
};

// AI and machine learning projects; the "Projects" chapter appears when this is non-empty.
// { name, year, summary, context, tags: [], url }
// Source: LinkedIn projects and the matching GitHub repositories.
const projects = [
  {
    name: "HDFS-TierMerge",
    year: "Nov 2025 – Jan 2026",
    context: "PG Diploma final project, MAHE",
    summary:
      "A machine learning framework for Hadoop's small-files problem. It predicts how files will be accessed, batches related small files together and places each batch on a suitable storage tier (NVMe, SSD or HDD). In simulation on 10,000 IoT-style files, it cut HDFS namespace entries by 99.94%.",
    tags: ["Python", "scikit-learn", "XGBoost", "HDFS"],
    url: "https://github.com/ziyanoffl/HDFS-TierMerge"
  },
  {
    name: "AI-powered ERP system",
    year: "Nov 2023 – Jan 2024",
    context: "Solent University",
    summary:
      "An ERP web app with built-in analysis: it uses the OpenAI API to answer questions about the business data it holds.",
    tags: ["Python", "Django", "OpenAI API"],
    url: "https://github.com/ziyanoffl/ERPsystem"
  },
  {
    name: "Heart disease prediction model",
    year: "Aug 2023",
    summary:
      "Predicts heart disease from health indicators with 77% accuracy, including the preprocessing, exploratory analysis and visualisations behind it.",
    tags: ["Python", "Machine learning", "Jupyter"],
    url: "https://github.com/ziyanoffl/Heart_Disease_Prediction"
  },
  {
    name: "Stock price prediction app",
    year: "Aug 2023",
    context: "Solent University",
    summary:
      "A Django app built around a fine-tuned machine learning model that predicts stock prices, with an interactive interface and thorough error handling.",
    tags: ["Python", "Django", "Machine learning"],
    url: "https://github.com/ziyanoffl/stock_project"
  }
];

const correspondence = {
  lead: "For roles, projects or a conversation about data, write to me."
};

export {
  profile,
  highlights,
  letter,
  experience,
  education,
  capabilities,
  projects,
  correspondence
};
