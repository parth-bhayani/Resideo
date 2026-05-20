import React from "react";
import "./Demo1Hero.css";

const Demo1Hero = () => {
  return (
    <section className="demo1-hero">
      <div className="hero-content">
        <h1>Find your future home</h1>
        
        <div className="search-bar">
          <div className="search-input">
            <input type="text" placeholder="I'm looking for..." />
          </div>
          <div className="search-input">
             <input type="text" placeholder="In..." />
          </div>
          <button className="search-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="11" cy="11" r="8" stroke="white" strokeWidth="2"/>
              <path d="M21 21L16.65 16.65" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Demo1Hero;
