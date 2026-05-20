import React from "react";
import "./Demo11Features.css";

const HomeIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Person */}
    <circle cx="62" cy="22" r="7" fill="#1ab5a3" />
    <rect x="55" y="32" width="14" height="20" rx="3" fill="#1ab5a3" />
    {/* Building */}
    <rect x="10" y="30" width="30" height="40" rx="2" fill="#c8e6f5" stroke="#90cce8" strokeWidth="1.5" />
    <rect x="16" y="38" width="8" height="10" rx="1" fill="#90cce8" />
    <rect x="28" y="38" width="8" height="10" rx="1" fill="#90cce8" />
    <rect x="16" y="52" width="8" height="10" rx="1" fill="#90cce8" />
    <rect x="28" y="52" width="8" height="10" rx="1" fill="#90cce8" />
    {/* Tall building */}
    <rect x="44" y="18" width="22" height="52" rx="2" fill="#1ab5a3" opacity="0.85" />
    <rect x="49" y="24" width="5" height="6" rx="1" fill="#fff" opacity="0.6" />
    <rect x="57" y="24" width="5" height="6" rx="1" fill="#fff" opacity="0.6" />
    <rect x="49" y="34" width="5" height="6" rx="1" fill="#fff" opacity="0.6" />
    <rect x="57" y="34" width="5" height="6" rx="1" fill="#fff" opacity="0.6" />
    <rect x="49" y="44" width="5" height="6" rx="1" fill="#fff" opacity="0.6" />
    <rect x="57" y="44" width="5" height="6" rx="1" fill="#fff" opacity="0.6" />
    {/* Ground */}
    <line x1="5" y1="70" x2="95" y2="70" stroke="#e0e0e0" strokeWidth="1.5" />
  </svg>
);

const AgentsIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Cards */}
    <rect x="28" y="20" width="32" height="38" rx="3" fill="#e8e8e8" stroke="#ccc" strokeWidth="1" />
    <rect x="18" y="28" width="32" height="38" rx="3" fill="#f0f0f0" stroke="#ccc" strokeWidth="1" />
    <rect x="38" y="28" width="32" height="38" rx="3" fill="#f0f0f0" stroke="#ccc" strokeWidth="1" />
    {/* Center card face */}
    <rect x="28" y="20" width="32" height="38" rx="3" fill="#fff" stroke="#ddd" strokeWidth="1.5" />
    <circle cx="44" cy="34" r="7" fill="#1ab5a3" opacity="0.8" />
    <rect x="34" y="44" width="20" height="3" rx="1.5" fill="#ccc" />
    <rect x="37" y="50" width="14" height="2.5" rx="1.25" fill="#e0e0e0" />
    {/* Person silhouette on side cards */}
    <circle cx="22" cy="40" r="5" fill="#bbb" />
    <circle cx="66" cy="40" r="5" fill="#bbb" />
  </svg>
);

const BuyRentIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* House */}
    <path d="M20 52L44 28L68 52" stroke="#1ab5a3" strokeWidth="3" strokeLinejoin="round" />
    <rect x="28" y="52" width="32" height="22" rx="1" fill="#c8f0eb" stroke="#1ab5a3" strokeWidth="1.5" />
    <rect x="38" y="60" width="12" height="14" rx="1" fill="#1ab5a3" opacity="0.7" />
    {/* Tree left */}
    <circle cx="14" cy="58" r="8" fill="#a8d8a8" />
    <rect x="12" y="64" width="4" height="10" rx="1" fill="#8bc48b" />
    {/* Tree right */}
    <circle cx="78" cy="55" r="10" fill="#a8d8a8" />
    <rect x="76" y="63" width="4" height="11" rx="1" fill="#8bc48b" />
    {/* Ground */}
    <line x1="5" y1="74" x2="95" y2="74" stroke="#e0e0e0" strokeWidth="1.5" />
  </svg>
);

const Demo11Features = () => {
  return (
    <section className="demo11-features">
      <div className="demo11-features-header">
        <h2>A real estate company with a purpose</h2>
        <p>We are building the first modern real estate platform.</p>
      </div>

      <div className="demo11-features-grid">
        <div className="demo11-feature-card">
          <div className="demo11-feature-icon">
            <HomeIcon />
          </div>
          <h3>Find your future home</h3>
          <p>Resideo can match you with your future home.</p>
        </div>

        <div className="demo11-feature-card">
          <div className="demo11-feature-icon">
            <AgentsIcon />
          </div>
          <h3>Experienced agents</h3>
          <p>Find an experienced agent who knows your market best.</p>
        </div>

        <div className="demo11-feature-card">
          <div className="demo11-feature-icon">
            <BuyRentIcon />
          </div>
          <h3>Buy or rent homes</h3>
          <p>Millions of houses and apartments in your favourite cities.</p>
        </div>
      </div>
    </section>
  );
};

export default Demo11Features;
