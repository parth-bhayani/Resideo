import React from "react";
import "./Demo12Features.css";

const HomeIcon = () => (
  <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Person */}
    <circle cx="52" cy="18" r="5" fill="#e8365d" />
    <rect x="47" y="25" width="10" height="14" rx="2" fill="#e8365d" />
    {/* Building */}
    <rect x="8" y="28" width="26" height="30" rx="2" fill="#f5c0cc" stroke="#e8365d" strokeWidth="1.2" />
    <rect x="13" y="34" width="6" height="7" rx="1" fill="#e8365d" opacity="0.6" />
    <rect x="22" y="34" width="6" height="7" rx="1" fill="#e8365d" opacity="0.6" />
    <rect x="13" y="44" width="6" height="7" rx="1" fill="#e8365d" opacity="0.6" />
    <rect x="22" y="44" width="6" height="7" rx="1" fill="#e8365d" opacity="0.6" />
    {/* Tall building */}
    <rect x="36" y="16" width="16" height="42" rx="2" fill="#e8365d" opacity="0.85" />
    <rect x="39" y="21" width="4" height="5" rx="1" fill="#fff" opacity="0.5" />
    <rect x="45" y="21" width="4" height="5" rx="1" fill="#fff" opacity="0.5" />
    <rect x="39" y="30" width="4" height="5" rx="1" fill="#fff" opacity="0.5" />
    <rect x="45" y="30" width="4" height="5" rx="1" fill="#fff" opacity="0.5" />
    <rect x="39" y="39" width="4" height="5" rx="1" fill="#fff" opacity="0.5" />
    <rect x="45" y="39" width="4" height="5" rx="1" fill="#fff" opacity="0.5" />
  </svg>
);

const AgentsIcon = () => (
  <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Left card */}
    <rect x="8" y="22" width="24" height="28" rx="2" fill="#f0f0f0" stroke="#ddd" strokeWidth="1" />
    <circle cx="20" cy="32" r="5" fill="#ccc" />
    <rect x="13" y="40" width="14" height="2.5" rx="1.25" fill="#ddd" />
    {/* Right card */}
    <rect x="38" y="22" width="24" height="28" rx="2" fill="#f0f0f0" stroke="#ddd" strokeWidth="1" />
    <circle cx="50" cy="32" r="5" fill="#ccc" />
    <rect x="43" y="40" width="14" height="2.5" rx="1.25" fill="#ddd" />
    {/* Center card (front) */}
    <rect x="22" y="16" width="26" height="34" rx="2" fill="#fff" stroke="#e8365d" strokeWidth="1.5" />
    <circle cx="35" cy="27" r="6" fill="#e8365d" opacity="0.8" />
    <rect x="27" y="36" width="16" height="2.5" rx="1.25" fill="#e8365d" opacity="0.5" />
    <rect x="29" y="41" width="12" height="2" rx="1" fill="#eee" />
  </svg>
);

const ListIcon = () => (
  <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* House */}
    <path d="M14 40L34 20L54 40" stroke="#e8365d" strokeWidth="2.5" strokeLinejoin="round" />
    <rect x="20" y="40" width="28" height="18" rx="1" fill="#f5c0cc" stroke="#e8365d" strokeWidth="1.5" />
    <rect x="29" y="48" width="10" height="10" rx="1" fill="#e8365d" opacity="0.7" />
    {/* Tree */}
    <circle cx="10" cy="46" r="7" fill="#f5c0cc" />
    <rect x="8" y="51" width="4" height="7" rx="1" fill="#e8365d" opacity="0.5" />
    {/* Balloon / dot */}
    <circle cx="56" cy="30" r="5" fill="#e8365d" />
    <line x1="56" y1="35" x2="56" y2="42" stroke="#e8365d" strokeWidth="1.5" />
  </svg>
);

const Demo12Features = () => {
  return (
    <section className="demo12-features">
      <div className="demo12-features-header">
        <h2>Build your modern real estate platform.</h2>
      </div>

      <div className="demo12-features-grid">
        <div className="demo12-feature-card">
          <div className="demo12-feature-icon">
            <HomeIcon />
          </div>
          <h3>Find your future home</h3>
          <p>We help you find a new home by offering a smart real estate experience</p>
        </div>

        <div className="demo12-feature-card">
          <div className="demo12-feature-icon">
            <AgentsIcon />
          </div>
          <h3>Experienced agents</h3>
          <p>Find an experienced agent who knows your market best</p>
        </div>

        <div className="demo12-feature-card">
          <div className="demo12-feature-icon">
            <ListIcon />
          </div>
          <h3>List your own property</h3>
          <p>Sign up now and sell or rent your own properties</p>
        </div>
      </div>
    </section>
  );
};

export default Demo12Features;
