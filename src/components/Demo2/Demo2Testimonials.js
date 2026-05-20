import React from "react";
import "./Demo2Testimonials.css";

const Demo2Testimonials = () => {
    const testimonials = [
        {
            name: "Susanne Weil",
            location: "Cambridge, MA",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
            quote: "And it's no wonder Resideo has shaken things up: As anyone who's ever tried to rent or buy property in Cambridge knows, the experience is loaded with pain points."
        },
        {
            name: "Kenneth Spiers",
            location: "Cleveland, OH",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
            quote: "While Resideo functions like a traditional broker, the company's promise is using technology to reduce the time and friction of buying and selling house or apartment."
        },
        {
            name: "Rebecca Eason",
            location: "Washington, MD",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
            quote: "And it's no wonder Resideo has shaken things up: As anyone who's ever tried to rent or buy property in Washington knows, the experience is loaded with pain points."
        }
    ];

    return (
        <section className="demo2-testimonials">
            <div className="demo2-testimonials-container">
                <div className="testimonials-left">
                    <h2>Customer <br /> Testimonials</h2>
                    <p className="subtitle">What our customers say about us.</p>
                    <a href="#contact" className="contact-link">
                        CONTACT US <span className="accent-line"></span>
                    </a>
                </div>

                <div className="testimonials-right">
                    <div className="testimonials-cards">
                        {testimonials.map((t, i) => (
                            <div key={i} className="testimonial-card">
                                <div className="card-profile">
                                    <img src={t.image} alt={t.name} />
                                </div>
                                <div className="card-info">
                                    <h3>{t.name}</h3>
                                    <p className="location">{t.location}</p>
                                </div>
                                <p className="quote">{t.quote}</p>
                            </div>
                        ))}
                    </div>

                    <div className="testimonials-nav">
                        <button className="nav-btn prev">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="19" y1="12" x2="5" y2="12"></line>
                                <polyline points="12 19 5 12 12 5"></polyline>
                            </svg>
                        </button>
                        <button className="nav-btn next">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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

export default Demo2Testimonials;
