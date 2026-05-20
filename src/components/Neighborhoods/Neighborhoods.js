import React from "react";
import "./Neighborhoods.css";

const Neighborhoods = () => {
    const data = [
        {
            title: "Marina District",
            city: "San Francisco",
            img: "https://pixelprime.co/themes/resideo-wp/demo-8/wp-content/uploads/2020/07/area-1-dark.jpg",
        },
        {
            title: "Sea Cliff",
            city: "San Francisco",
            img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        },
        {
            title: "Noe Valley",
            city: "San Francisco",
            img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        },
        {
            title: "Sunset District",
            city: "San Francisco",
            img: "https://images.unsplash.com/photo-1494526585095-c41746248156",
        },
        {
            title: "Pacific Heights",
            city: "San Francisco",
            img: "https://images.unsplash.com/photo-1494522358652-f30e61a60313",
        },
        {
            title: "Mission District",
            city: "San Francisco",
            img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df",
        },
    ];

    return (
        <section className="neighborhoods">
            <div className="container">
                <header className="neighborhoods-header">
                    <h2>Explore Our Neighborhoods</h2>
                    <p>Browse our comprehensive neighborhoods listings.</p>
                </header>

                <div className="neighborhoods-grid">
                    {data.map((item, index) => (
                        <div className="neighborhood-card" key={index}>
                            <div className="card-image">
                                <img src={item.img} alt={item.title} />
                            </div>
                            <div className="card-overlay">
                                <h3>{item.title}</h3>
                                <p>{item.city}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <a href="#explore" className="explore-neighborhoods-link">
                    EXPLORE NEIGHBORHOODS
                    <span className="accent-line"></span>
                </a>
            </div>
        </section>
    );
};

export default Neighborhoods;
