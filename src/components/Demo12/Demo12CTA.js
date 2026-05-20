import React from "react";
import "./Demo12CTA.css";

const Demo12CTA = ({ setPage }) => {
  return (
    <section className="demo12-cta">
      <h2>A real estate company with a purpose.</h2>
      <p>
        Resideo is building the first modern real estate platform, pairing the
        industry's top talent with technology to make the search and sell experience
        intelligent and seamless.
      </p>
      <button className="demo12-cta-link" onClick={() => setPage && setPage("contact")}>
        Contact Us Now <span className="cta-line" />
      </button>
    </section>
  );
};

export default Demo12CTA;
