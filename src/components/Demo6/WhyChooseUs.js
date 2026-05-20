import React from "react";
import "./WhyChooseUs.css";

const WhyChooseUs = () => {
    const features = [
        {
            id: 1,
            icon: "🏠", // Placeholder for icon
            title: "Find your future home",
            description: "We help you find a new home by offering a smart real estate experience"
        },
        {
            id: 2,
            icon: "🤝", // Placeholder for icon
            title: "Experienced agents",
            description: "Find an experienced agent who knows your market best"
        },
        {
            id: 3,
            icon: "💼", // Placeholder for icon
            title: "Buy or rent homes",
            description: "Millions of houses and apartments in your favourite cities"
        }
    ];

    return (
        <section className="demo6-why-choose-us">
            <div className="wcu-left">
                <div className="wcu-left-image">
                    <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop" alt="office" />
                    <div className="wcu-left-overlay"></div>
                </div>
                <div className="wcu-left-content">
                    <h2 className="wcu-title">Why Choose Us</h2>
                    <p className="wcu-subtitle">We offer perfect real estate services.</p>
                    <div className="wcu-contact">
                        <span className="contact-text">CONTACT US</span>
                        <div className="contact-line"></div>
                    </div>
                </div>
            </div>

            <div className="wcu-right">
                <div className="wcu-cards">
                    {features.map((item) => (
                        <div key={item.id} className="wcu-card">
                            <div className="wcu-card-icon">
                                {item.id === 1 && (
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1">
                                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                                        <polyline points="9 22 9 12 15 12 15 22"></polyline>
                                    </svg>
                                )}
                                {item.id === 2 && (
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1">
                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="9" cy="7" r="4"></circle>
                                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                    </svg>
                                )}
                                {item.id === 3 && (
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1">
                                        <rect x="2" y="5" width="20" height="14" rx="2"></rect>
                                        <line x1="2" y1="10" x2="22" y2="10"></line>
                                    </svg>
                                )}
                            </div>
                            <h3 className="wcu-card-title">{item.title}</h3>
                            <p className="wcu-card-desc">{item.description}</p>
                        </div>
                    ))}
                </div>
                <div className="wcu-nav">
                    <button className="wcu-nav-btn">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <line x1="19" y1="12" x2="5" y2="12"></line>
                            <polyline points="12 19 5 12 12 5"></polyline>
                        </svg>
                    </button>
                    <button className="wcu-nav-btn">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
