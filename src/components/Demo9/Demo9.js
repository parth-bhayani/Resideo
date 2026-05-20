import React from "react";
import Demo9Hero from "./Demo9Hero";
import Demo9Search from "./Demo9Search";
import Demo9Neighborhoods from "./Demo9Neighborhoods";
import Demo9VideoBanner from "./Demo9VideoBanner";
import Demo9HowWeHelp from "./Demo9HowWeHelp";
import "./Demo9.css";

const Demo9 = ({ setPage }) => {
  return (
    <div className="demo9-page">
      <Demo9Hero setPage={setPage} />
      <Demo9Search setPage={setPage} />
      <Demo9Neighborhoods setPage={setPage} />
      <Demo9VideoBanner />
      <Demo9HowWeHelp setPage={setPage} />
    </div>
  );
};

export default Demo9;
