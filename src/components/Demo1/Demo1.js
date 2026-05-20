import React from "react";
import Demo1Hero from "./Demo1Hero";
import Exclusives from "../Exclusives/Exclusives";
import WhyChooseUs from "./WhyChooseUs";
import Neighborhoods from "../Neighborhoods/Neighborhoods";
import SearchSection from "../SearchSection/SearchSection";
import HomeAgents from "./HomeAgents";
import MembershipPlans from "./MembershipPlans";

const Demo1 = () => {
    return (
        <div className="demo1-page">
            <Demo1Hero />
            <Exclusives /> 
            <WhyChooseUs />
            <Neighborhoods />
            <SearchSection />
            <HomeAgents />
            <MembershipPlans />
        </div>
    );
};

export default Demo1;
