import React from "react";
import "./Testimonials.css";

const Testimonials = () => {
    const testimonials = [
        {
            name: "Derek Cotner",
            location: "Houston, TX",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
            quote: "While Resideo functions like a traditional broker, the company's promise is using technology to reduce the time and friction of buying and selling house or apartment."
        },
        {
            name: "Rebecca Eason",
            location: "Washington, MD",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop",
            quote: "And it's no wonder Resideo has shaken things up: As anyone who's ever tried to rent or buy property in Washington knows, the experience is loaded with pain points."
        },
        {
            name: "Kenneth Spiers",
            location: "Cleveland, OH",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop",
            quote: "While Resideo functions like a traditional broker, the company's promise is using technology to reduce the time and friction of buying and selling house or apartment."
        }
    ];

    return (
        <section className="d5-testimonials">
            <div className="d5-test-bg">
                <div className="d5-test-overlay"></div>
                
                <div className="d5-test-container">
                    <div className="d5-test-header">
                        <h2>Customer Testimonials</h2>
                        <p>What our customers say about us.</p>
                        <div className="contact-link">
                            <span>CONTACT US</span>
                            <div className="line"></div>
                        </div>
                    </div>

                    <div className="d5-test-grid">
                        {testimonials.map((t, i) => (
                            <div key={i} className="d5-test-card">
                                <div className="profile-wrapper">
                                    <img src={t.image} alt={t.name} />
                                </div>
                                <div className="profile-info">
                                    <h3>{t.name}</h3>
                                    <p>{t.location}</p>
                                </div>
                                <div className="quote">
                                    <p>"{t.quote}"</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="d5-test-nav">
                        <button className="nav-btn prev">
                            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <line x1="19" y1="12" x2="5" y2="12"></line>
                                <polyline points="12 19 5 12 12 5"></polyline>
                            </svg>
                        </button>
                        <button className="nav-btn next">
                            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
