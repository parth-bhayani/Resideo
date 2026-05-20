import React from "react";
import Demo12Hero from "./Demo12Hero";
import Demo12Features from "./Demo12Features";
import Demo12Exclusives from "./Demo12Exclusives";
import Demo12Neighborhoods from "./Demo12Neighborhoods";
import Demo12VideoBanner from "./Demo12VideoBanner";
import Demo12CTA from "./Demo12CTA";
import "./Demo12.css";

const Demo12 = ({ setPage }) => {
  return (
    <div className="demo12-page">
      <Demo12Hero setPage={setPage} />
      <Demo12Features />
      <Demo12Exclusives setPage={setPage} />
      <Demo12Neighborhoods setPage={setPage} />
      <Demo12VideoBanner />
      <Demo12CTA setPage={setPage} />
    </div>
  );
};

export default Demo12;
