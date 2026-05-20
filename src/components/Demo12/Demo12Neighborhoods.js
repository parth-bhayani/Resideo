import React, { useState } from "react";
import "./Demo12Neighborhoods.css";

const neighborhoods = [
  {
    id: 1,
    name: "Marina District",
    city: "San Francisco",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Sea Cliff",
    city: "San Francisco",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Noe Valley",
    city: "San Francisco",
    image: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=800&auto=format&fit=crop",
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

const Demo12Neighborhoods = ({ setPage }) => {
  const [startIndex, setStartIndex] = useState(0);

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % neighborhoods.length);
  };

  const visible = [];
  for (let i = 0; i < VISIBLE; i++) {
    visible.push(neighborhoods[(startIndex + i) % neighborhoods.length]);
  }

  return (
    <section className="demo12-neighborhoods">
      <div className="demo12-neighborhoods-header">
        <h2>Explore Our Neighborhoods</h2>
        <p>Browse our comprehensive neighborhood listings.</p>
      </div>

      <div className="demo12-neighborhoods-slider-wrapper">
        <div className="demo12-neighborhoods-grid">
          {visible.map((n) => (
            <div
              className="demo12-neighborhood-card"
              key={n.id}
              onClick={() => setPage && setPage("listings")}
            >
              <div className="demo12-neighborhood-img-wrap">
                <img src={n.image} alt={n.name} />
              </div>
              <div className="demo12-neighborhood-info">
                <h3>{n.name}</h3>
                <span>{n.city}</span>
              </div>
            </div>
          ))}
        </div>

        <button
          className="demo12-neighborhoods-next"
          onClick={handleNext}
          aria-label="Next neighborhoods"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Demo12Neighborhoods;
