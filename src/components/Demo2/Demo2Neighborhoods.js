import React from "react";
import "./Demo2Neighborhoods.css";

const Demo2Neighborhoods = () => {
    const neighborhoods = [
        {
            id: 1,
            title: "Marina District",
            city: "San Francisco",
            properties: 124,
            img: "https://pixelprime.co/themes/resideo-wp/demo-8/wp-content/uploads/2020/07/area-1-dark.jpg",
            size: "large"
        },
        {
            id: 2,
            title: "Sea Cliff",
            city: "San Francisco",
            properties: 85,
            img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
            size: "small"
        },
        {
            id: 3,
            title: "Noe Valley",
            city: "San Francisco",
            properties: 62,
            img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
            size: "small"
        },
        {
            id: 4,
            title: "Sunset District",
            city: "San Francisco",
            properties: 143,
            img: "https://images.unsplash.com/photo-1494526585095-c41746248156",
            size: "small"
        },
        {
            id: 5,
            title: "Pacific Heights",
            city: "San Francisco",
            properties: 97,
            img: "https://images.unsplash.com/photo-1494522358652-f30e61a60313",
            size: "small"
        }
    ];

    return (
        <section className="demo2-neighborhoods">
            <div className="demo2-container">
                <div className="demo2-header">
                    <span className="subtitle">Discover</span>
                    <h2>Featured Neighborhoods</h2>
                    <p>Experience the finest residential areas San Francisco has to offer.</p>
                </div>

                <div className="neighborhoods-bent-grid">
                    {neighborhoods.map((area) => (
                        <div 
                            key={area.id} 
                            className={`neighborhood-item ${area.size}`}
                            style={{ "--delay": `${area.id * 0.1}s` }}
                        >
                            <div className="image-wrapper">
                                <img src={area.img} alt={area.title} loading="lazy" />
                                <div className="overlay-gradient"></div>
                            </div>
                            <div className="content-box">
                                <div className="stats-tag">{area.properties} Properties</div>
                                <h3>{area.title}</h3>
                                <p>{area.city}</p>
                                <button className="explore-btn">
                                    Explore Area
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="5" y1="12" x2="19" y2="12"></line>
                                        <polyline points="12 5 19 12 12 19"></polyline>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Demo2Neighborhoods;
