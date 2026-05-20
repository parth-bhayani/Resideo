import React, { useState, useEffect } from "react";
import "./Demo3Hero.css";

const Demo3Hero = () => {
    const slides = [
        {
            id: 1,
            title: "Search smarter, from anywhere",
            subtitle: "Power your search with our EstatePrime Real Estate platform",
            cta: "SEARCH NOW",
            color: "#8e867f",
            image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=1470&auto=format&fit=crop",
            lightText: true
        },
        {
            id: 2,
            title: "Partner with trusted talent",
            subtitle: "Our agents are here to help you find the perfect match",
            cta: "MEET OUR AGENTS",
            color: "#f3f3f3",
            image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1473&auto=format&fit=crop",
            lightText: false
        },
        {
            id: 3,
            title: "Let us guide you home",
            subtitle: "Discover the most exclusive properties in your area",
            cta: "VIEW LISTINGS",
            color: "#5d7a75",
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1470&auto=format&fit=crop",
            lightText: true
        }
    ];

    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const handleSlideChange = (index) => {
        if (isAnimating) return;
        setIsAnimating(true);
        setCurrentSlide(index);
        setTimeout(() => setIsAnimating(false), 800);
    };

    const nextSlide = () => {
        handleSlideChange((currentSlide + 1) % slides.length);
    };

    const prevSlide = () => {
        handleSlideChange((currentSlide - 1 + slides.length) % slides.length);
    };

    const slide = slides[currentSlide];

    return (
        <section className={`demo3-hero ${slide.lightText ? "light-text" : "dark-text"}`}>
            <div className="hero-split">
                {/* Left Side: Content */}
                <div 
                    className="hero-left" 
                    style={{ backgroundColor: slide.color }}
                >
                    <div className="content-inner">
                        <h1 className="hero-title">{slide.title}</h1>
                        <p className="hero-subtitle">{slide.subtitle}</p>
                        
                        <div className="hero-cta">
                            <span className="cta-text">{slide.cta}</span>
                            <div className="cta-line"></div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Image */}
                <div className="hero-right">
                    <div 
                        className="hero-image" 
                        style={{ backgroundImage: `url(${slide.image})` }}
                    ></div>
                </div>
            </div>

            {/* Navigation Overlay */}
            <div className="hero-nav-wrapper">
                <div className="hero-nav-box">
                    <div className="nav-info">
                        <span className="current-num">{String(currentSlide + 1).padStart(2, '0')}</span>
                        <span className="divider">/</span>
                        <span className="total-num">{String(slides.length).padStart(2, '0')}</span>
                    </div>
                    <div className="nav-btns">
                        <button className="nav-btn" onClick={prevSlide}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M19 12H5M5 12L12 19M5 12L12 5" />
                            </svg>
                        </button>
                        <button className="nav-btn" onClick={nextSlide}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M5 12H19M19 12L12 5M19 12L12 19" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Demo3Hero;
