import React from "react";
import "./MembershipPlans.css";

const MembershipPlans = () => {
    const plans = [
        {
            name: "PERSONAL",
            listingCount: "1 Listing",
            duration: "30 days of listing",
            price: "Free",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                </svg>
            )
        },
        {
            name: "PROFESSIONAL",
            listingCount: "10 Listings",
            duration: "90 days of listings",
            price: "$49.99 / mo",
            popular: true,
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                </svg>
            )
        },
        {
            name: "BUSINESS",
            listingCount: "50 Listings",
            duration: "180 days of listings",
            price: "$99.99 / mo",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"></path>
                    <path d="M9 21v-4a1 1 0 011-1h4a1 1 0 011 1v4"></path>
                </svg>
            )
        }
    ];

    return (
        <section className="membership-plans">
            <div className="container">
                <div className="section-header-demos">
                    <h2>Membership Plans</h2>
                    <p>Showcase your properties with our plans.</p>
                </div>
                <div className="plans-grid">
                    {plans.map((plan, index) => (
                        <div className={`plan-card ${plan.popular ? 'popular' : ''}`} key={index}>
                            {plan.popular && <span className="popular-badge">POPULAR</span>}
                            <div className="plan-icon">{plan.icon}</div>
                            <h3>{plan.name}</h3>
                            <div className="plan-details">
                                <p>{plan.listingCount}</p>
                                <p>{plan.duration}</p>
                            </div>
                            <div className="plan-price">
                                <h2>{plan.price}</h2>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MembershipPlans;
