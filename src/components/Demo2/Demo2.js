import React from "react";
import Demo2Hero from "./Demo2Hero";
import Demo2Neighborhoods from "./Demo2Neighborhoods";
import Demo2WhyChooseUs from "./Demo2WhyChooseUs";
import Demo2Testimonials from "./Demo2Testimonials";
import Exclusives from "../Exclusives/Exclusives";
import SearchSection from "../SearchSection/SearchSection";
import HomeAgents from "../Demo1/HomeAgents";

const Demo2 = () => {
    return (
        <div className="demo2-page">
            <Demo2Hero />
            <SearchSection />
            <Demo2WhyChooseUs />
            <Demo2Neighborhoods />
            <Demo2Testimonials />
            <Exclusives />
            <HomeAgents />
        </div>
    );
};

export default Demo2;
