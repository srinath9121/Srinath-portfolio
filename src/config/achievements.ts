export type AchievementCategory = "certification" | "fellowship";

export type Achievement = {
  slug: string;
  title: string;
  organization: string;
  year: string;
  periodShort: string;
  periodLong: string;
  category: AchievementCategory;
  categoryLabel: string;
  metric: string;
  metricUnit: string;
  metricDescription?: string;
  summary: string;
  skills: string[];
  status?: string;
  details?: string[];
  image?: string;
  gallery?: string[];
  featured?: boolean;
};

export const achievements: Achievement[] = [
  {
    slug: "nptel-data-analytics-with-python",
    title: "Data Analytics with Python",
    organization: "NPTEL · Swayam (Ministry of Education)",
    year: "2024",
    periodShort: "NPTEL",
    periodLong: "12-Week Proctored Program",
    category: "certification",
    categoryLabel: "National Proctored Exam",
    metric: "12-Wk",
    metricUnit: "Proctored",
    metricDescription: "National Standardized Exam",
    summary:
      "Comprehensive examination covering exploratory data analysis, inferential statistics, regression models, and scientific Python computation.",
    skills: ["Python", "NumPy & Pandas", "Applied Statistics", "Hypothesis Testing", "Regression"],
    status: "Verified Credential",
    details: [
      "Completed 12-week intensive coursework and national proctored examination covering applied statistics, hypothesis testing, and quantitative computing in Python.",
      "Covered NumPy numerical operations, Pandas data wrangling, exploratory data analysis, and predictive modeling frameworks.",
      "Focused on statistical inference, regression diagnostics, and reproducible analytical workflows for structured data.",
    ],
    featured: true,
  },
  {
    slug: "nptel-introduction-to-machine-learning",
    title: "Introduction to Machine Learning",
    organization: "NPTEL · Swayam (Ministry of Education)",
    year: "2024",
    periodShort: "NPTEL",
    periodLong: "12-Week Proctored Program",
    category: "certification",
    categoryLabel: "National Proctored Exam",
    metric: "12-Wk",
    metricUnit: "Proctored",
    metricDescription: "National Standardized Exam",
    summary:
      "Foundational machine learning coursework covering loss optimization, kernel methods, bias-variance tradeoff, regularization, and ensemble algorithms.",
    skills: ["Machine Learning", "Kernel Methods", "Supervised Learning", "Optimization", "Model Evaluation"],
    status: "Verified Credential",
    details: [
      "Rigorous foundations in machine learning: supervised learning, unsupervised learning, kernel methods, regularization, and ensemble algorithms.",
      "Mathematical modeling of loss functions, maximum likelihood estimation, bias-variance tradeoff, and cross-validation protocols.",
      "Practical coursework evaluating generalization error across synthetic and benchmark classification datasets.",
    ],
    featured: true,
  },
  {
    slug: "unp-education-data-science-fellowship",
    title: "Data Science & ML Fellowship",
    organization: "UNP Education",
    year: "2025",
    periodShort: "Virtual Fellowship",
    periodLong: "June – October 2025",
    category: "fellowship",
    categoryLabel: "Industry Fellowship",
    metric: "4-Mo",
    metricUnit: "Practicum",
    metricDescription: "Applied ML Engineering",
    summary:
      "Hands-on industry training focused on real-world exploratory data analysis, data cleaning, feature engineering, and model evaluation.",
    skills: ["EDA", "Data Preprocessing", "Scikit-Learn", "Model Evaluation", "Documentation"],
    status: "Completed Fellowship",
    details: [
      "Completed structured data science internship covering real-world exploratory data analysis, data cleaning, and statistical modeling.",
      "Trained and evaluated machine learning models with focus on model metrics, feature selection, and data leakage prevention.",
      "Prepared analytical reports and collaborated on structured code documentation.",
    ],
    featured: true,
  },
];

export function getAchievement(slug: string) {
  return achievements.find((item) => item.slug === slug);
}
