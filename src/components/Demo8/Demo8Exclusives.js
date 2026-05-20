import React from "react";
import "./Demo8Exclusives.css";

const listings = [
  {
    id: 1,
    name: "Awesome Interior Apartment",
    price: "$1,240,000",
    meta: "4 BD  |  2 BA  |  2000 SF",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Colorful Little Apartment",
    price: "$2,675 /mo",
    meta: "1 BD  |  1 BA  |  500 SF",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Remarkable Home on a Budget",
    price: "$4,500 /mo",
    meta: "2 BD  |  6 BA  |  2000 SF",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Wonderful View House",
    price: "$3,495,000",
    meta: "5 BD  |  4 BA  |  4816 SF",
    image: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Luxury Mansion",
    price: "$5,430,000",
    meta: "4 BD  |  5 BA  |  5200 SF",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Modern Residence",
    price: "$7,995 /mo",
    meta: "4 BD  |  2 BA  |  2240 SF",
    image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=800&auto=format&fit=crop",
  },
];

const Demo8Exclusives = ({ setPage }) => {
  return (
    <section className="demo8-exclusives">
      <div className="demo8-exclusives-header">
        <div>
          <h2>Resideo Exclusives</h2>
          <p>Be the first to browse exclusive listings before they hit the market.</p>
        </div>
        <button className="demo8-view-all" onClick={() => setPage && setPage("exclusives")}>
          View all exclusives <span className="vline" />
        </button>
      </div>

      <div className="demo8-exclusives-grid">
        {listings.map((item) => (
          <div
            className="demo8-exclusive-card"
            key={item.id}
            onClick={() => setPage && setPage("listings")}
          >
            <img src={item.image} alt={item.name} />
            <div className="demo8-exclusive-overlay" />
            <div className="demo8-exclusive-info">
              <div className="prop-name">{item.name}</div>
              <div className="prop-price">{item.price}</div>
              <div className="prop-meta">{item.meta}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Demo8Exclusives;
