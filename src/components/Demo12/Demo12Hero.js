import React, { useState } from "react";
import "./Demo12Hero.css";

const Demo12Hero = ({ setPage }) => {
  const [activeTab, setActiveTab] = useState("rent");
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (setPage) setPage("listings");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <section className="demo12-hero">
      <div className="demo12-hero-bg" />

      <div className="demo12-hero-content">
        <h1>When you're ready for a change</h1>
        <p>Whether you're buying, selling or renting, we can help you move forward.</p>

        <div className="demo12-search-tabs">
          <button
            className={`demo12-search-tab ${activeTab === "rent" ? "active" : ""}`}
            onClick={() => setActiveTab("rent")}
          >
            For Rent
          </button>
          <button
            className={`demo12-search-tab ${activeTab === "sale" ? "active" : ""}`}
            onClick={() => setActiveTab("sale")}
          >
            For Sale
          </button>
        </div>

        <div className="demo12-search-bar">
          <input
            type="text"
            placeholder="Enter address..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button onClick={handleSearch} aria-label="Search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Demo12Hero;
