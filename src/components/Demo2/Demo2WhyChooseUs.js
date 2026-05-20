import React from "react";
import "./Demo2WhyChooseUs.css";

const Demo2WhyChooseUs = () => {
    const features = [
        {
            title: "Find your future home",
            desc: "We help you find a new home by offering a smart real estate experience",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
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
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
            )
        },
        {
            title: "Buy or rent homes",
            desc: "Millions of houses and apartments in your favourite cities",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="5" width="20" height="14" rx="2"></rect>
                    <line x1="2" y1="10" x2="22" y2="10"></line>
                    <circle cx="18" cy="14" r="2"></circle>
                </svg>
            )
        },
        {
            title: "List your own property",
            desc: "Sign up now and sell or rent your own properties",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
                    <polyline points="15 13 12 10 9 13"></polyline>
                    <line x1="12" y1="10" x2="12" y2="17"></line>
                </svg>
            )
        }
    ];

    return (
        <section className="demo2-why-choose-us">
            <div className="demo2-wcu-container">
                <header className="wcu-header">
                    <h2>Why Choose Us</h2>
                    <p>We offer perfect real estate services.</p>
                </header>

                <div className="wcu-content">
                    <div className="wcu-image">
                        <img 
                            src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                            alt="Desk Setup" 
                        />
                    </div>
                    
                    <div className="wcu-features">
                        {features.map((feature, index) => (
                            <div key={index} className="wcu-feature-item">
                                <div className="wcu-icon-box">
                                    {feature.icon}
                                </div>
                                <div className="wcu-text">
                                    <h3>{feature.title}</h3>
                                    <p>{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Demo2WhyChooseUs;
