import React from "react";
import "./Hero.css";

const Hero = ({ setPage }) => {
    return(
        <section className="hero">
            <div className="hero-overlay">
                <div className="hero-left">
                    <h1>
                        When you're <br /> ready for a <br /> change
                    </h1>
                    <p>
                        Whether you're buying, selling or renting, we can help you move forward.
                    </p>

                    <button className="explore-btn" onClick={() => setPage("demo3")}>EXPLORE DEMO 3 -</button>
                </div>

                <div className="hero-form">
                    <h2>Say hello</h2>
                    <p>Tell us how we can guide you.</p>

                    <div className="form-row">
                        <input type="text" placeholder="Your name" />
                        <input type="text" placeholder="Your number" />
                    </div>

                    <input type="email" placeholder="Your email" />
                    <textarea placeholder="Type your message.."></textarea>

                    <button className="send-btn">SEND MESSAGE</button>
                </div>
            </div>
        </section>
    );
};

export default Hero;