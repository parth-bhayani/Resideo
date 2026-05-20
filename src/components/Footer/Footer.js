import React from "react";
import "./Footer.css";

const Footer = ({ setPage }) => {
    return (
        <footer className="footer" id="footer">
            <div className="footer-container">
                {/* Brand Column */}
                <div className="footer-brand">
                    <h2 className="footer-logo">resideo.</h2>
                    <div className="brand-info">
                        <p>90 Fifth Avenue, 3rd Floor</p>
                        <p>San Francisco, CA 1980</p>
                        <p>(123) 456-7890</p>
                    </div>

                    {/* Social Icons - Moved here to match image */}
                    <div className="footer-social">
                        <a href="#" aria-label="Instagram" className="social-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="18" height="18">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                                <circle cx="12" cy="12" r="4"/>
                                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                            </svg>
                        </a>
                        <a href="#" aria-label="Facebook" className="social-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                            </svg>
                        </a>
                        <a href="#" aria-label="Twitter" className="social-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                                <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0022.43.36a9 9 0 01-2.88 1.1A4.52 4.52 0 0016.11 0c-2.5 0-4.52 2.02-4.52 4.52 0 .35.04.7.11 1.03C7.69 5.37 4.07 3.58 1.64.9a4.52 4.52 0 00-.61 2.27c0 1.57.8 2.95 2.01 3.76a4.5 4.5 0 01-2.05-.57v.06c0 2.19 1.56 4.02 3.63 4.43a4.55 4.55 0 01-2.04.08 4.52 4.52 0 004.22 3.14A9.07 9.07 0 010 19.54a12.8 12.8 0 006.92 2.03c8.3 0 12.85-6.88 12.85-12.85 0-.2 0-.39-.01-.58A9.17 9.17 0 0023 3z"/>
                            </svg>
                        </a>
                    </div>
                    
                    {/* Copyright - Moved here as well */}
                    <div className="footer-bottom">
                        <p>&copy; 2020 Resideo.</p>
                    </div>
                </div>

                {/* Company Column */}
                <div className="footer-column">
                    <h3 className="footer-heading">Company</h3>
                    <ul className="footer-links">
                        <li><a href="#">Agents</a></li>
                        <li><a href="#">Property Search</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Contact Us</a></li>
                    </ul>
                </div>

                {/* Services Column */}
                <div className="footer-column">
                    <h3 className="footer-heading">Services</h3>
                    <ul className="footer-links">
                        <li><a href="#">Buy Properties</a></li>
                        <li><a href="#">Sell Properties</a></li>
                        <li><a href="#">Rent Properties</a></li>
                    </ul>
                </div>

                {/* Explore Column */}
                <div className="footer-column">
                    <h3 className="footer-heading">Explore</h3>
                    <ul className="footer-links">
                        <li><a href="#">Homes for Rent</a></li>
                        <li><a href="#">Apartments for Rent</a></li>
                        <li><a href="#">Homes for Sale</a></li>
                        <li><a href="#">Apartments for Sale</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
