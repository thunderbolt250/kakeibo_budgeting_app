import { useEffect, useState } from "react";

const categories = [
  {
    name: "Needs",
    description: "Essentials like rent, groceries, and utilities.",
    examples: ["Rent", "Groceries", "Utilities"],
  },
  {
    name: "Wants",
    description: "Nice-to-haves like dining out, travel, and hobbies.",
    examples: ["Restaurants", "Trips", "Entertainment"],
  },
  {
    name: "Culture",
    description: "Books, art, and learning experiences that inspire you.",
    examples: ["Books", "Museum", "Courses"],
  },
  {
    name: "Unexpected",
    description: "Buffers for surprises or irregular expenses.",
    examples: ["Medical", "Repairs", "Gifts"],
  },
];

const summaryCards = [
  {
    label: "Monthly Income",
    value: "$4,800",
    trend: "+$300",
  },
  {
    label: "Planned Savings",
    value: "$960",
    trend: "20%",
  },
  {
    label: "Left to Allocate",
    value: "$1,420",
    trend: "Stable",
  },
];

const storageKey = "kakeibo-theme";

const getInitialTheme = () => {
  if (typeof window === "undefined") {
    return "light";
  }

  const storedTheme = window.localStorage.getItem(storageKey);
  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

function SummaryCard({ label, value, trend }) {
  return (
    <div className="summary">
      <p className="summary-label">{label}</p>
      <p className="summary-value">{value}</p>
      <p className="summary-trend">{trend}</p>
    </div>
  );
}

function CategoryCard({ name, description, examples }) {
  return (
    <article className="card">
      <div>
        <h3>{name}</h3>
        <p>{description}</p>
      </div>
      <ul>
        {examples.map((example) => (
          <li key={example}>{example}</li>
        ))}
      </ul>
    </article>
  );
}

function SectionHeader({ title, description }) {
  return (
    <div className="section-header">
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const isDark = theme === "dark";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(storageKey, theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };

  return (
    <div className="app">
      <header className="hero">
        <div>
          <div className="hero-top">
            <p className="eyebrow">Kakeibo Budgeting</p>
            <button
              className="ghost theme-toggle"
              type="button"
              onClick={handleToggleTheme}
              aria-pressed={isDark}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            >
              {isDark ? (
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <circle cx="12" cy="12" r="4.5" />
                  <path d="M12 2.5v3.1M12 18.4v3.1M21.5 12h-3.1M5.6 12H2.5M18.6 5.4l-2.2 2.2M7.6 16.4l-2.2 2.2M18.6 18.6l-2.2-2.2M7.6 7.6L5.4 5.4" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M20.7 15.2a8.4 8.4 0 0 1-10.9-10.9 8.6 8.6 0 1 0 10.9 10.9Z" />
                </svg>
              )}
            </button>
          </div>
          <h1>Build a mindful budget with your money journal.</h1>
          <p className="lead">
            Track spending with intention, reflect on your habits, and plan for the
            future with a calm, organized dashboard.
          </p>
          <div className="cta-row">
            <button className="primary">Start this month</button>
            <button className="ghost">Review last month</button>
          </div>
        </div>
        <div className="hero-card">
          <div className="hero-card-header">
            <span>June Overview</span>
            <span className="pill">Updated today</span>
          </div>
          <div className="hero-card-body">
            {summaryCards.map((card) => (
              <SummaryCard key={card.label} {...card} />
            ))}
          </div>
          <div className="hero-card-footer">
            <p>Next reflection prompt</p>
            <strong>"What made me feel calm about money this week?"</strong>
          </div>
        </div>
      </header>

      <section className="section">
        <SectionHeader
          title="Budget by intention"
          description="Kakeibo helps you allocate funds across four mindful categories. Adjust the sliders each month to balance essentials, joy, and growth."
        />
        <div className="grid">
          {categories.map((category) => (
            <CategoryCard key={category.name} {...category} />
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeader
          title="Weekly reflections"
          description="Keep a short journal after each week. Record how you felt about spending and set a simple intention for the week ahead."
        />
        <div className="reflection">
          <div>
            <h3>Reflection checklist</h3>
            <ol>
              <li>What did I spend on essentials?</li>
              <li>Where did I treat myself?</li>
              <li>What can I adjust next week?</li>
            </ol>
          </div>
          <div className="reflection-note">
            <p className="note-title">Insight of the week</p>
            <p>
              "I cooked at home three extra nights and saved $72, which I can move
              into my travel fund."
            </p>
            <button className="ghost">Log a reflection</button>
          </div>
        </div>
      </section>
    </div>
  );
}
