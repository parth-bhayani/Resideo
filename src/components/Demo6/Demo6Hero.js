import React, { useState, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Demo6Hero.css";

const Demo6Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(1);
    const sliderRef = useRef(null);

    const slides = [
        {
            id: 1,
            title: "Partner with trusted talent",
            subtitle: "Navigate the world of real estate with an expert you can trust",
            cta: "MEET OUR AGENTS",
            image: "	https://pixelprime.co/themes/resideo-wp/demo-6/wp-content/uploads/2020/07/hero-dark-7-1920x1280.jpg",
            bgColor: "#725e4f"
        },
        {
            id: 2,
            title: "Search smarter, from anywhere",
            subtitle: "Power your search with our EstatePrime Real Estate platform",
            cta: "SEARCH NOW",
            image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1920&auto=format&fit=crop",
            bgColor: "#a38b7a"
        },
        {
            id: 3,
            title: "Find your dream home today",
            subtitle: "Discover exclusive properties in the most sought-after locations",
            cta: "VIEW LISTINGS",
            image: "https://pixelprime.co/themes/resideo-wp/demo-6/wp-content/uploads/2020/07/hero-dark-9-1920x1280.jpg",
            bgColor: "#5e4d42"
        }
    ];

    const settings = {
        dots: false,
        infinite: true,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        fade: true,
        arrows: false,
        beforeChange: (oldIndex, newIndex) => setCurrentSlide(newIndex + 1),
    };

    return (
        <section className="demo6-hero-slider">
            <Slider ref={sliderRef} {...settings}>
                {slides.map((slide) => (
                    <div key={slide.id} className="hero-slide">
                        <div className="slide-content-wrapper">
                            <div className="hero-left" style={{ backgroundColor: slide.bgColor }}>
                                <div className="hero-content">
                                    <h1 className="hero-title">{slide.title}</h1>
                                    <p className="hero-subtitle">{slide.subtitle}</p>

                                    <div className="hero-cta">
                                        <span className="cta-text">{slide.cta}</span>
                                        <div className="cta-line"></div>
                                    </div>
                                </div>
                            </div>

                            <div className="hero-right">
                                <div
                                    className="slide-image"
                                    style={{ backgroundImage: `url(${slide.image})` }}
                                ></div>
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>

            <div className="slider-controls-container">
                <div className="slide-counter">
                    {String(currentSlide).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                </div>
                <div className="nav-buttons">
                    <button className="nav-btn" onClick={() => sliderRef.current.slickPrev()}>
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                            <line x1="20" y1="12" x2="4" y2="12"></line>
                            <polyline points="10 18 4 12 10 6"></polyline>
                        </svg>
                    </button>
                    <button className="nav-btn" onClick={() => sliderRef.current.slickNext()}>
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                            <line x1="4" y1="12" x2="20" y2="12"></line>
                            <polyline points="14 6 20 12 14 18"></polyline>
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Demo6Hero;
