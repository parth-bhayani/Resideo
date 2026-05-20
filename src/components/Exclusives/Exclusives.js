import React, { useState, useRef } from "react";
import "./Exclusives.css";

const ExclusiveCard = ({ item }) => {
    const [hovered, setHovered] = useState(false);
    return (
        <div
            className="exc-card"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <img src={item.img} alt={item.title} />
            <div className="exc-overlay" style={{ opacity: hovered ? 1 : 0 }}>
                <h3 className="exc-price">{item.price}</h3>
                <p className="exc-details">{item.details}</p>
                <h4 className="exc-title">{item.title}</h4>
            </div>
        </div>
    );
};

const data = [
    { title: "Awesome Interior Apartment",    price: "$1,240,000",  details: "4 BD | 2 BA | 2600 SF", img: "https://pixelprime.co/themes/resideo-wp/demo-8/wp-content/uploads/2020/07/prop-18-1920x1280.jpg" },
    { title: "Colorful Little Apartment",     price: "$2,675 /mo",  details: "1 BD | 1 BA | 500 SF",  img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80" },
    { title: "Remarkable Home on a Budget",   price: "$4,500 /mo",  details: "2 BD | 6 BA | 2000 SF", img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=600&q=80" },
    { title: "Wonderful View House",          price: "$3,495,000",  details: "5 BD | 4 BA | 4816 SF", img: "https://pixelprime.co/themes/resideo-wp/demo-8/wp-content/uploads/2020/07/prop-20-1920x1280.jpg" },
    { title: "Luxury Mansion",                price: "$5,430,000",  details: "7 BD | 5 BA | 6200 SF", img: "https://pixelprime.co/themes/resideo-wp/demo-8/wp-content/uploads/2020/07/prop-21-1920x1280.jpg" },
    { title: "Modern Residence",              price: "$7,995 /mo",  details: "3 BD | 3 BA | 3100 SF", img: "https://pixelprime.co/themes/resideo-wp/demo-8/wp-content/uploads/2020/07/prop-22-1920x1280.jpg" },
];

const Exclusives = () => {
    const trackRef = useRef(null);
    const [current, setCurrent] = useState(0);
    const visible = 4;
    const max = data.length - visible;

    const next = () => setCurrent(c => Math.min(c + 1, max));
    const prev = () => setCurrent(c => Math.max(c - 1, 0));

    return (
        <section className="exclusives">
            <div className="section-header">
                <h2>Resideo Exclusives</h2>
                <p>Be the first to browse exclusive listings before they hit the market.</p>
            </div>

            <div className="exc-slider-wrap">
                <div
                    className="exc-track"
                    ref={trackRef}
                    style={{ transform: `translateX(calc(-${current} * (100% / ${visible}) - ${current} * 16px))` }}
                >
                    {data.map((item, i) => (
                        <div className="exc-slide" key={i}>
                            <ExclusiveCard item={item} />
                        </div>
                    ))}
                </div>

                {current < max && (
                    <button className="exc-arrow exc-next" onClick={next} aria-label="Next">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </button>
                )}
                {current > 0 && (
                    <button className="exc-arrow exc-prev" onClick={prev} aria-label="Prev">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                            <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </button>
                )}
            </div>

            <a href="#" className="view-all-link">
                VIEW ALL EXCLUSIVES <span className="line"></span>
            </a>
        </section>
    );
};

export default Exclusives;
