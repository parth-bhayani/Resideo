import React from "react";
import Demo11Hero from "./Demo11Hero";
import Demo11Features from "./Demo11Features";
import Demo11VideoBanner from "./Demo11VideoBanner";
import Demo11InfoSections from "./Demo11InfoSections";
import "./Demo11.css";

const Demo11 = ({ setPage }) => {
  return (
    <div className="demo11-page">
      <Demo11Hero setPage={setPage} />
      <Demo11Features />
      <Demo11VideoBanner />
      <Demo11InfoSections setPage={setPage} />
    </div>
  );
};

export default Demo11;
