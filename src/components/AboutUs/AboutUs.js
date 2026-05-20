import React from "react";
import "./AboutUs.css";

const features = [
  {
    title: "Find Your Future Home",
    desc: "We help you find a new home by offering a smart real estate experience.",
    icon: <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  },
  {
    title: "Experienced Agents",
    desc: "Find an experienced agent who knows your market best.",
    icon: <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
  },
  {
    title: "Buy or Rent Homes",
    desc: "Millions of houses and apartments in your favourite cities.",
    icon: <svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/><circle cx="18" cy="14" r="2"/></svg>,
  },
  {
    title: "List Your Property",
    desc: "Sign up now and sell or rent your own properties with ease.",
    icon: <svg viewBox="0 0 24 24"><path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z"/><polyline points="15 13 12 10 9 13"/><line x1="12" y1="10" x2="12" y2="17"/></svg>,
  },
];

const team = [
  { id: 1, name: "Melvin Blackwell", role: "Senior Broker", phone: "(123) 456-7890", email: "melvin.blackwell@resideo.com", specialties: "House Sales and Rentals", img: "https://i.pravatar.cc/400?img=11" },
  { id: 2, name: "Alayna Becker", role: "Licensed Broker", phone: "(123) 456-7890", email: "alayna.becker@resideo.com", specialties: "House Sales and Sales", img: "https://i.pravatar.cc/400?img=47" },
  { id: 3, name: "Scott Goodwin", role: "Real Estate Agent", phone: "(123) 456-7890", email: "scott.goodwin@resideo.com", specialties: "Residential Properties", img: "https://i.pravatar.cc/400?img=52" },
  { id: 4, name: "Erika Tillman", role: "Real Estate Agent", phone: "(123) 456-7890", email: "erika.tillman@resideo.com", specialties: "Luxury Homes", img: "https://i.pravatar.cc/400?img=32" },
];

const AboutUs = ({ setPage }) => {
  return (
    <section className="about-us">

      
      <div className="about-hero">
        <div className="about-hero-content">
          <h1>About Us</h1>
          <p>A real estate company with a purpose.</p>
        </div>
      </div>

      
      <div className="about-intro">
        <div className="about-intro-text">
          <h2>We are building the first modern real estate platform.</h2>
          <p>
            With the solutions-driven mindset of a startup and the sophistication of a luxury brand,
            Resideo is the future of real estate. We pair the industry's top talent with technology
            to make the search and sell experience intelligent and seamless.
          </p>
          <p>
            Whether you're buying, selling, or renting, our team of experienced agents and
            cutting-edge tools are here to guide you every step of the way.
          </p>
        </div>
        <div className="about-intro-img">
          <img
            src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80"
            alt="Modern interior"
          />
        </div>
      </div>

      
      <div className="about-stats">
        <div className="about-stat">
          <h3>12+</h3>
          <p>Years of Experience</p>
        </div>
        <div className="about-stat">
          <h3>4,800+</h3>
          <p>Properties Sold</p>
        </div>
        <div className="about-stat">
          <h3>24</h3>
          <p>Expert Agents</p>
        </div>
        <div className="about-stat">
          <h3>98%</h3>
          <p>Client Satisfaction</p>
        </div>
      </div>

      
      <div className="about-features">
        <div className="about-features-header">
          <h2>What We Offer</h2>
          <p>Everything you need to find, buy, sell, or rent your perfect property.</p>
        </div>
        <div className="about-features-grid">
          {features.map((f) => (
            <div className="about-feature-card" key={f.title}>
              <div className="about-feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      
      <div className="about-team">
        <div className="about-team-header">
          <h2>Meet Our Team</h2>
          <p>Our experienced agents are here to guide you every step of the way.</p>
        </div>
        <div className="about-team-grid">
          {team.map((m) => (
            <div
              className="about-team-card"
              key={m.name}
              onClick={() => setPage && setPage("agents", m.id)}
              style={{ cursor: "pointer" }}
            >
              <img src={m.img} alt={m.name} />
              <div className="about-team-info">
                <h4>{m.name}</h4>
                <span className="about-team-role">{m.role}</span>
                <div className="about-team-details">
                  <p>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="14" height="14">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
                    </svg>
                    {m.phone}
                  </p>
                  <p>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="14" height="14">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                    {m.email}
                  </p>
                  <p className="about-team-specialty">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="14" height="14">
                      <circle cx="12" cy="12" r="10"/>
                      <path d="M12 8v4l3 3"/>
                    </svg>
                    {m.specialties}
                  </p>
                </div>
                <button className="about-team-btn">View Profile →</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      
      <div className="about-cta">
        <div className="about-cta-content">
          <h2>Ready to find your dream home?</h2>
          <p>
            Whether you're buying, selling or renting, we can help you move forward.
            Get in touch with our team today.
          </p>
          <button className="about-cta-btn" onClick={() => setPage && setPage("contact")}>
            Contact Us Now
          </button>
        </div>
      </div>

    </section>
  );
};

export default AboutUs;
