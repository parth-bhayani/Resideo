import React from "react";
import "./Demo4Hero.css";

const Demo4Hero = () => {
    return (
        <section className="demo4-hero">
            <div className="hero-content">
                <h1 className="hero-title">Find your future home</h1>
                
                <div className="search-container">
                    <div className="search-bar">
                        <div className="search-item select-wrapper">
                            <select defaultValue="rent">
                                <option value="rent">For Rent</option>
                                <option value="sale">For Sale</option>
                            </select>
                        </div>
                        
                        <div className="search-item input-wrapper">
                            <input type="text" placeholder="Enter address..." />
                        </div>
                        
                        <button className="search-btn">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Demo4Hero;
