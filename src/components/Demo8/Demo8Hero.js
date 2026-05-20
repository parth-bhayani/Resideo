import React, { useState } from "react";
import "./Demo8Hero.css";

const Demo8Hero = ({ setPage }) => {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (setPage) setPage("listings");
  };

  return (
    <section className="demo8-hero">
      <div className="demo8-hero-bg" />
      <div className="demo8-hero-content">
        <h1>When you're ready for a change</h1>
        <p>Whether you're buying, selling or renting, we can help you move forward.</p>
        <div className="demo8-hero-search">
          <input
            type="text"
            placeholder="Enter city, neighborhood or address..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button onClick={handleSearch}>Search</button>
        </div>
      </div>
    </section>
  );
};

export default Demo8Hero;
