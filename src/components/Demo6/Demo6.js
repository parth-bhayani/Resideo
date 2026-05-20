import React from "react";
import Demo6Hero from "./Demo6Hero";
import Exclusives from "../Exclusives/Exclusives";
import Neighborhoods from "../Neighborhoods/Neighborhoods";
import Stats from "../Stats/Stats";
import SearchSection from "../SearchSection/SearchSection";
import WhyChooseUs from "./WhyChooseUs";
import SearchCTA from "./SearchCTA";
import "./Demo6.css";

const Demo6 = ({ setPage }) => {
    return (
        <div className="demo6-container">
            <Demo6Hero />
            <SearchSection />
            <Exclusives />
            <SearchCTA />
            <WhyChooseUs />
            <Stats />
            <Neighborhoods />
        </div>
    );
};

export default Demo6;
