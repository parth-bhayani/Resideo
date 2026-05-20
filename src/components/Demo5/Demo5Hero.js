import React from "react";
import "./Demo5Hero.css";

const Demo5Hero = () => {
    const thumbnails = [
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=300&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=300&auto=format&fit=crop",
        "https://pixelprime.co/themes/resideo-wp/demo-5/wp-content/uploads/2020/07/prop-22-160x160.jpg",
        "https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=300&auto=format&fit=crop"
    ];

    return (
        <section className="demo5-hero">
            <div className="hero-main-content">
                <div className="text-overlay">
                    <h1 className="hero-title">Beautiful House in Marina</h1>
                    <p className="hero-stats">5 BD | 4 BA | 3945 SF</p>

                    <div className="hero-thumbnails">
                        {thumbnails.map((img, index) => (
                            <div key={index} className="thumb-item">
                                <img src={img} alt={`property view ${index + 1}`} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="hero-bottom-bar">
                <div className="price-tag">
                    <div className="price-content">
                        <span className="price">$5,198,000</span>
                        <div className="view-details">
                            <span>VIEW DETAILS</span>
                            <div className="line"></div>
                        </div>
                    </div>
                </div>

                <div className="slide-counter">
                    <span>04 / 04</span>
                </div>

                <div className="nav-controls">
                    <button className="nav-btn prev">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="19" y1="12" x2="5" y2="12"></line>
                            <polyline points="12 19 5 12 12 5"></polyline>
                        </svg>
                    </button>
                    <button className="nav-btn next">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Demo5Hero;
