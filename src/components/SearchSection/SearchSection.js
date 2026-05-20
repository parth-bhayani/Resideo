import React, { useState } from "react";
import "./SearchSection.css";

const SearchSection = () => {
  const [open, setOpen] = useState("");

  return (
    <section className="search-section">
        <h2 className="section-title">
        Search Smarter, From <br /> Anywhere
      </h2>
      <div className="search-container">

        <div className="search-image"></div>

        <div className="search-content">
          <h3>
            Whether you’re buying, selling or renting, we can help you move forward.
          </h3>

          {/* Buy */}
          <div className="item" onClick={() => setOpen(open === "buy" ? "" : "buy")}>
            <h4>{open === "buy" ? "–" : "+"} Buy a home</h4>
            {open === "buy" && (
              <p>
                Find your place with an immersive photo experience and the most
                listings, including things you won’t find anywhere else.
              </p>
            )}
          </div>

          {/* Sell */}
          <div className="item" onClick={() => setOpen(open === "sell" ? "" : "sell")}>
            <h4>{open === "sell" ? "–" : "+"} Sell a home</h4>
            {open === "sell" && (
              <p>
                Whether you get a cash offer through Resideo or choose to sell
                traditionally, we can help you navigate a successful sale.
              </p>
            )}
          </div>

          {/* Rent */}
          <div className="item" onClick={() => setOpen(open === "rent" ? "" : "rent")}>
            <h4>{open === "rent" ? "–" : "+"} Rent a home</h4>
            {open === "rent" && (
              <p>
                We’re creating a seamless online experience – 
                from shopping on the largest rental network, to applying, to paying rent.
              </p>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default SearchSection;