import React from "react";
import Demo3Hero from "./Demo3Hero";
import "./Demo3.css";

const Demo3 = () => {
    return (
        <div className="demo3-page">
            <Demo3Hero />
            
            {/* Recommended Properties Section */}
            <section className="demo3-section properties">
                <div className="container">
                    <h2 className="section-title">Recommended For You</h2>
                    <p className="section-subtitle">Discover the best properties hand-picked by our experts.</p>
                    
                    <div className="properties-grid">
                        <PropertyCard 
                            image="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop"
                            price="$3,500,000"
                            title="Luxury Villa in Hills"
                            details="4 BD | 5 BA | 4,200 SF"
                        />
                        <PropertyCard 
                            image="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=2070&auto=format&fit=crop"
                            price="$1,200,000"
                            title="Modern City Loft"
                            details="2 BD | 2 BA | 1,500 SF"
                        />
                        <PropertyCard 
                            image="https://images.unsplash.com/photo-1600585154526-990dcea4db0d?q=80&w=2070&auto=format&fit=crop"
                            price="$2,100,000"
                            title="Contemporary Family Home"
                            details="3 BD | 3 BA | 2,800 SF"
                        />
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="demo3-section services">
                <div className="container">
                    <div className="services-grid">
                        <div className="service-item">
                            <div className="icon">🏡</div>
                            <h3>Wide Range of Properties</h3>
                            <p>We offer a diverse portfolio of properties to suit every lifestyle and budget.</p>
                        </div>
                        <div className="service-item">
                            <div className="icon">🤝</div>
                            <h3>Trusted by Thousands</h3>
                            <p>Join our growing community of satisfied homeowners and investors.</p>
                        </div>
                        <div className="service-item">
                            <div className="icon">📍</div>
                            <h3>Prime Locations</h3>
                            <p>Find your dream home in the most sought-after neighborhoods.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Promo Section */}
            <section className="demo3-promo">
                <div className="promo-bg">
                    <div className="promo-overlay"></div>
                    <div className="promo-content">
                        <h2>Search Smarter, From Anywhere</h2>
                        <p>Our mobile-friendly platform ensures you never miss an opportunity.</p>
                        <button className="promo-btn">DOWNLOAD APP</button>
                    </div>
                </div>
            </section>
        </div>
    );
};

const PropertyCard = ({ image, price, title, details }) => (
    <div className="property-card">
        <div className="card-image" style={{ backgroundImage: `url(${image})` }}>
            <div className="card-price">{price}</div>
        </div>
        <div className="card-info">
            <h3>{title}</h3>
            <p>{details}</p>
            <div className="card-footer">
                <span>View Details</span>
                <span className="arrow">→</span>
            </div>
        </div>
    </div>
);

export default Demo3;
