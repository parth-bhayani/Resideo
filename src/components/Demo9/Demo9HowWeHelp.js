import React, { useState } from "react";
import "./Demo9HowWeHelp.css";

const tabs = [
  {
    id: "buy",
    label: "Buy a home",
    cardText:
      "With over 1 million+ homes for sale available on the website, Resideo can match you with a house you will want to call home.",
  },
  {
    id: "rent",
    label: "Rent a home",
    cardText:
      "Browse thousands of rental listings across top neighborhoods. Find the perfect place to rent that fits your lifestyle and budget.",
  },
  {
    id: "neighborhoods",
    label: "See neighborhoods",
    cardText:
      "Explore the best neighborhoods in your city. Get insights on schools, amenities, and community vibes before you decide.",
  },
  {
    id: "agents",
    label: "Experienced agents",
    cardText:
      "Our experienced agents are here to guide you every step of the way — from your first search to closing day.",
  },
];

const Demo9HowWeHelp = ({ setPage }) => {
  const [activeTab, setActiveTab] = useState("buy");

  const current = tabs.find((t) => t.id === activeTab);

  return (
    <section className="demo9-how-we-help">
      {/* Left */}
      <div className="demo9-hwh-left">
        <img
          className="demo9-hwh-main-img"
          src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=800&auto=format&fit=crop"
          alt="Property"
        />
        <div className="demo9-hwh-card">
          <div className="demo9-hwh-card-icon">
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M8 28L32 8l24 20v28H40V40H24v16H8V28z" strokeLinejoin="round" />
              <circle cx="44" cy="20" r="6" />
              <path d="M44 26v6M41 29h6" />
            </svg>
          </div>
          <p>{current.cardText}</p>
          <button
            className="demo9-hwh-card-arrow"
            onClick={() => setPage && setPage("listings")}
            aria-label="View listings"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Right */}
      <div className="demo9-hwh-right">
        <h2>See how Resideo can help</h2>
        <p>
          With the solutions-driven mindset of a startup and the sophistication
          of a luxury brand, Resideo is the future of real estate.
        </p>

        <div className="demo9-hwh-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`demo9-hwh-tab ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="demo9-hwh-tab-dash" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Demo9HowWeHelp;
