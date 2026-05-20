import React from "react";
import "./Demo11InfoSections.css";

const Demo11InfoSections = ({ setPage }) => {
  return (
    <div className="demo11-info-sections">

      {/* Row 1 — image left, text right */}
      <div className="demo11-info-row">
        <div className="demo11-info-img">
          <img
            src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop"
            alt="Resideo Concierge"
          />
        </div>
        <div className="demo11-info-text">
          <h2>Resideo concierge</h2>
          <p>
            Concierge helps you sell your home faster and for more money by
            covering the cost of home improvement services — no upfront fees or
            interest charged.
          </p>
          <button className="demo11-info-link" onClick={() => setPage && setPage("about")}>
            Learn More <span className="link-line" />
          </button>
        </div>
      </div>

      {/* Row 2 — text left, image right */}
      <div className="demo11-info-row reverse">
        <div className="demo11-info-img">
          <img
            src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop"
            alt="Tech company"
          />
        </div>
        <div className="demo11-info-text">
          <h2>A tech company reinventing the space</h2>
          <p>
            To lead the industry requires the smartest tools built by the
            brightest minds across engineering, design, and strategy.
          </p>
          <button className="demo11-info-link" onClick={() => setPage && setPage("about")}>
            Learn More <span className="link-line" />
          </button>
        </div>
      </div>

      {/* CTA bottom */}
      <div className="demo11-cta-bottom">
        <h2>A real estate company with a purpose.</h2>
        <p>
          Resideo is building the first modern real estate platform, pairing the
          industry's top talent with technology to make the search and sell
          experience intelligent and seamless.
        </p>
        <button className="demo11-cta-bottom-link" onClick={() => setPage && setPage("contact")}>
          Contact Us Now <span className="link-line" />
        </button>
      </div>

    </div>
  );
};

export default Demo11InfoSections;
