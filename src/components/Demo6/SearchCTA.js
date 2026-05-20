import React from "react";
import "./SearchCTA.css";

const SearchCTA = () => {
    return (
        <section className="demo6-search-cta">
            <div className="search-cta-container">
                <div className="search-cta-box">
                    <h2 className="search-cta-title">Search Smarter, <br /> From Anywhere</h2>
                    <p className="search-cta-desc">
                        Power your search with our Resideo real estate platform, <br />
                        for timely listings and a seamless experience.
                    </p>
                    <div className="search-cta-link">
                        <span className="link-text">SEARCH NOW</span>
                        <div className="link-line"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SearchCTA;
