import React, { useState, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Demo9Hero.css";

const Demo9Hero = ({ setPage }) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const sliderRef = useRef(null);

    const slides = [
        {
            id: 1,
            title: "Hayes Valley",
            description: "Since the neighborhood's complete makeover in 1989, Hayes Valley has become a boomtown, defined by brilliant new shops, exciting eateries, and nightspots.",
            image: "https://pixelprime.co/themes/resideo-wp/demo-9/wp-content/uploads/2021/07/d9-hero-1-1920x1280.jpg",
            bgColor: "#d5bca4"
        },
        {
            id: 2,
            title: "Noe Valley",
            description: "A charming neighborhood known for its sunny weather, family-friendly atmosphere, and vibrant 24th Street shopping district.",
            image: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1920&auto=format&fit=crop",
            bgColor: "#c5a48b"
        },
        {
            id: 3,
            title: "Mission District",
            description: "The heart of San Francisco's culture, featuring incredible murals, world-class dining, and a sunny microclimate.",
            image: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?q=80&w=1920&auto=format&fit=crop",
            bgColor: "#bca48d"
        },
        {
            id: 4,
            title: "Pacific Heights",
            description: "Offering some of the best views in the city, PAC Heights is known for its grand Victorian mansions and sophisticated lifestyle.",
            image: "https://images.unsplash.com/photo-1469022563428-aa04fef9f5a2?q=80&w=1920&auto=format&fit=crop",
            bgColor: "#d2b48c"
        }
    ];

    const settings = {
        dots: false,
        infinite: true,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        fade: true,
        beforeChange: (oldIndex, newIndex) => setCurrentSlide(newIndex),
        arrows: false
    };

    return (
        <section className="demo9-hero">
            <Slider ref={sliderRef} {...settings}>
                {slides.map((slide) => (
                    <div key={slide.id} className="demo9-slide">
                        <div className="slide-layout">
                            <div className="slide-content" style={{ backgroundColor: slide.bgColor }}>
                                <div className="content-inner">
                                    <h1 className="hero-title">{slide.title}</h1>
                                    <p className="hero-desc">{slide.description}</p>
                                    <div className="hero-link" onClick={() => setPage("listings")}>
                                        VIEW PROPERTIES <span className="link-line"></span>
                                    </div>
                                </div>
                            </div>
                            <div className="slide-image-container">
                                <div
                                    className="slide-image"
                                    style={{ backgroundImage: `url(${slide.image})` }}
                                ></div>
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>

            <div className="hero-controls">
                <div className="pagination">
                    <span className="current">{String(currentSlide + 1).padStart(2, '0')}</span>
                    <span className="separator"> / </span>
                    <span className="total">{String(slides.length).padStart(2, '0')}</span>
                </div>
                <div className="nav-arrows">
                    <button className="prev-btn" onClick={() => sliderRef.current.slickPrev()}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M19 12H5M5 12L12 19M5 12L12 5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    <button className="next-btn" onClick={() => sliderRef.current.slickNext()}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M5 12H19M19 12L12 5M19 12L12 19" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Demo9Hero;
