import React, { useState } from "react";
import "./Demo9Neighborhoods.css";

const neighborhoods = [
  {
    id: 1,
    name: "Mission District",
    city: "San Francisco",
    image: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Noe Valley",
    city: "San Francisco",
    image: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Marina District",
    city: "San Francisco",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Hayes Valley",
    city: "San Francisco",
    image: "https://images.unsplash.com/photo-1469022563428-aa04fef9f5a2?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Pacific Heights",
    city: "San Francisco",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=800&auto=format&fit=crop",
  },
];

const VISIBLE = 3;

const Demo9Neighborhoods = ({ setPage }) => {
  const [startIndex, setStartIndex] = useState(0);

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % neighborhoods.length);
  };

  const visible = [];
  for (let i = 0; i < VISIBLE; i++) {
    visible.push(neighborhoods[(startIndex + i) % neighborhoods.length]);
  }

  return (
    <section className="demo9-neighborhoods">
      <div className="demo9-neighborhoods-header">
        <h2>Explore Neighborhoods</h2>
        <p>The neighborhoods best suited to your lifestyle.</p>
      </div>

      <div className="demo9-neighborhoods-slider-wrapper">
        <div className="demo9-neighborhoods-grid">
          {visible.map((n) => (
            <div className="demo9-neighborhood-card" key={n.id} onClick={() => setPage && setPage("listings")}>
              <div className="demo9-neighborhood-img-wrap">
                <img src={n.image} alt={n.name} />
              </div>
              <div className="demo9-neighborhood-info">
                <h3>{n.name}</h3>
                <span>{n.city}</span>
              </div>
            </div>
          ))}
        </div>

        <button className="demo9-neighborhoods-next" onClick={handleNext} aria-label="Next neighborhoods">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className="demo9-neighborhoods-footer">
        <button className="demo9-view-properties" onClick={() => setPage && setPage("listings")}>
          View Properties <span className="vp-line"></span>
        </button>
      </div>
    </section>
  );
};

export default Demo9Neighborhoods;
