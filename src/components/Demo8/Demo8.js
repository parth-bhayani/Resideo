import React from "react";
import Demo8Hero from "./Demo8Hero";
import Demo8Exclusives from "./Demo8Exclusives";
import Demo8Stats from "./Demo8Stats";
import Demo8Features from "./Demo8Features";
import "./Demo8.css";

const Demo8 = ({ setPage }) => {
  return (
    <div className="demo8-page">
      <Demo8Hero setPage={setPage} />
      <Demo8Exclusives setPage={setPage} />
      <Demo8Stats />
      <Demo8Features />
    </div>
  );
};

export default Demo8;
