import React from "react";
import "./WhyChooseUs.css";

const WhyChooseUs = () => {
    const services = [
        {
            title: "Find your future home",
            desc: "We help you find a new home by offering a smart real estate experience",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    <polyline points="9 22 9 12 15 12 15 22"></polyline>
                    <circle cx="12" cy="12" r="3"></circle>
                </svg>
            )
        },
        {
            title: "Experienced agents",
            desc: "Find an experienced agent who knows your market best",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <polyline points="16 11 18 13 22 9"></polyline>
                </svg>
            )
        },
        {
            title: "Buy or rent homes",
            desc: "Millions of houses and apartments in your favourite cities",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
            )
        },
        {
            title: "List your own property",
            desc: "Sign up now and sell or rent your own properties",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path>
                    <path d="M12 12v9"></path>
                    <path d="m8 17 4 4 4-4"></path>
                </svg>
            )
        }
    ];

    return (
        <section className="d5-why-choose-us">
            <div className="d5-split d5-left">
                <div className="d5-left-content">
                    <h2>Why Choose Us</h2>
                    <p>We offer perfect real estate services.</p>
                </div>
            </div>
            <div className="d5-split d5-right">
                <div className="d5-services-list">
                    {services.map((s, i) => (
                        <div key={i} className="d5-service-item">
                            <div className="d5-icon">{s.icon}</div>
                            <div className="d5-text">
                                <h3>{s.title}</h3>
                                <p>{s.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="d5-overlapping-image">
                <img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1000&auto=format&fit=crop" alt="couple in kitchen" />
            </div>
        </section>
    );
};

export default WhyChooseUs;
