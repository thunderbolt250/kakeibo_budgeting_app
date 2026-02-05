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

export default function App() {
  return (
    <div className="app">
      <header className="hero">
        <div>
          <p className="eyebrow">Kakeibo Budgeting</p>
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
              <div className="summary" key={card.label}>
                <p className="summary-label">{card.label}</p>
                <p className="summary-value">{card.value}</p>
                <p className="summary-trend">{card.trend}</p>
              </div>
            ))}
          </div>
          <div className="hero-card-footer">
            <p>Next reflection prompt</p>
            <strong>"What made me feel calm about money this week?"</strong>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="section-header">
          <h2>Budget by intention</h2>
          <p>
            Kakeibo helps you allocate funds across four mindful categories. Adjust
            the sliders each month to balance essentials, joy, and growth.
          </p>
        </div>
        <div className="grid">
          {categories.map((category) => (
            <article className="card" key={category.name}>
              <div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>
              <ul>
                {category.examples.map((example) => (
                  <li key={example}>{example}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Weekly reflections</h2>
          <p>
            Keep a short journal after each week. Record how you felt about spending
            and set a simple intention for the week ahead.
          </p>
        </div>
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
