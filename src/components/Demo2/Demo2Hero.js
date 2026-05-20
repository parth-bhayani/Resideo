import React, { useState } from "react";
import "./Demo2Hero.css";

const Demo2Hero = () => {
    const slides = [
        {
            id: 1,
            title: "Colorful Little Apartment",
            specs: "1 BD | 1 BA | 500 SF",
            price: "$2,675",
            image: "https://pixelprime.co/themes/resideo-wp/demo-2/wp-content/uploads/2020/07/prop-10-19200x80.jpg",
            thumb: "https://pixelprime.co/themes/resideo-wp/demo-2/wp-content/uploads/2020/07/prop-10-160x160.jpg"
        },
        {
            id: 2,
            title: "Modern Minimalist Studio",
            specs: "1 BD | 1 BA | 450 SF",
            price: "$2,450",
            image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
            thumb: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
        },
        {
            id: 3,
            title: "Luxury Penthouse Suite",
            specs: "2 BD | 2 BA | 1200 SF",
            price: "$5,800",
            image: "	https://pixelprime.co/themes/resideo-wp/demo-2/wp-content/uploads/2020/07/prop-5-1800x80.jpg",
            thumb: "	https://pixelprime.co/themes/resideo-wp/demo-2/wp-content/uploads/2020/07/prop-5-160x160.jpg"
        },
        {
            id: 4,
            title: "Cozy Garden Loft",
            specs: "1 BD | 1 BA | 600 SF",
            price: "$2,900",
            image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
            thumb: "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
        }
    ];

    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    return (
        <section className="demo2-hero">
            <div className="hero-background">
                <img src={slides[currentSlide].image} alt={slides[currentSlide].title} />
                <div className="hero-overlay"></div>
            </div>

            <div className="hero-content">
                <div className="text-container">
                    <h1>{slides[currentSlide].title}</h1>
                    <p className="specs">{slides[currentSlide].specs}</p>

                    <div className="thumbnails">
                        {slides.map((slide, index) => (
                            <div
                                key={slide.id}
                                className={`thumb-item ${index === currentSlide ? "active" : ""}`}
                                onClick={() => setCurrentSlide(index)}
                            >
                                <img src={slide.thumb} alt={`Thumb ${index + 1}`} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="hero-footer">
                <div className="price-tag">
                    <span className="amount">{slides[currentSlide].price}</span>
                    <span className="period">/mo</span>
                </div>

                <div className="view-details">
                    <span>VIEW DETAILS</span>
                    <div className="accent-line"></div>
                </div>

                <div className="pagination">
                    <span>{String(currentSlide + 1).padStart(2, '0')}</span>
                    <span className="divider">/</span>
                    <span>{String(slides.length).padStart(2, '0')}</span>
                </div>

                <div className="nav-controls">
                    <button className="nav-btn prev" onClick={prevSlide}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="19" y1="12" x2="5" y2="12"></line>
                            <polyline points="12 19 5 12 12 5"></polyline>
                        </svg>
                    </button>
                    <button className="nav-btn next" onClick={nextSlide}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Demo2Hero;
