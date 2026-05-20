import React from "react";
import "./MembershipPlans.css";

const MembershipPlans = () => {
    const plans = [
        {
            name: "PERSONAL",
            price: "Free",
            duration: "/ 1 month",
            features: ["10 Listings", "2 Featured Listings"],
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
            )
        },
        {
            name: "PROFESSIONAL",
            price: "49.99",
            duration: "/ 6 months",
            features: ["20 Listings", "5 Featured Listings"],
            popular: true,
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
            )
        },
        {
            name: "BUSINESS",
            price: "99.99",
            duration: "/ 1 year",
            features: ["30 Listings", "10 Featured Listings"],
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
            )
        }
    ];

    return (
        <section className="d4-membership">
            <div className="d4-container">
                <div className="d4-section-header">
                    <h2>Membership Plans</h2>
                    <p>Choose the plan that suits you best.</p>
                </div>
                
                <div className="d4-plans-grid">
                    {plans.map((plan, i) => (
                        <div key={i} className={`d4-plan-card ${plan.popular ? "popular" : ""}`}>
                            {plan.popular && <div className="popular-badge">MOST POPULAR</div>}
                            <div className="plan-icon">{plan.icon}</div>
                            <h3>{plan.name}</h3>
                            <div className="plan-features">
                                {plan.features.map((feature, idx) => (
                                    <p key={idx}>{feature}</p>
                                ))}
                            </div>
                            <div className="plan-price">
                                <span className="amount">{plan.price}</span>
                                <span className="duration">{plan.duration}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MembershipPlans;
