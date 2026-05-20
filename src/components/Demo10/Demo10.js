import React from "react";
import Demo10CTABanner from "./Demo10CTABanner";
import Demo10Search from "./Demo10Search";
import Demo10Neighborhoods from "./Demo10Neighborhoods";
import Demo10Testimonials from "./Demo10Testimonials";
import Demo10HowWeHelp from "./Demo10HowWeHelp";
import "./Demo10.css";

const Demo10 = ({ setPage }) => {
  return (
    <div className="demo10-page">
      <Demo10CTABanner setPage={setPage} />
      <Demo10Search setPage={setPage} />
      <Demo10Neighborhoods setPage={setPage} />
      <Demo10Testimonials />
      <Demo10HowWeHelp setPage={setPage} />
    </div>
  );
};

export default Demo10;
