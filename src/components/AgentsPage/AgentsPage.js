import React, { useState, useEffect } from "react";
import "./AgentsPage.css";
import { useData } from "../../context/DataContext";

const AgentsPage = ({ defaultAgentId }) => {
  const { agents } = useData();
  const [selectedAgent, setSelectedAgent] = useState(null);

  useEffect(() => {
    if (defaultAgentId) {
      const agent = agents.find(a => a.id === defaultAgentId);
      if (agent) {
        setSelectedAgent(agent);
        window.scrollTo(0, 0);
      }
    } else {
      setSelectedAgent(null);
    }
  }, [defaultAgentId]);

  const handleAgentClick = (agent) => {
    setSelectedAgent(agent);
    window.scrollTo(0, 0);
  };

  const renderAgentDetail = () => {
    if (!selectedAgent) return null;

    return (
      <div className="agent-detail-container">
        <div className="agent-detail-top">
          <div className="top-left">
            <div className="name-stars">
              <h1>{selectedAgent.name}</h1>
              <div className="stars">
                {[...Array(selectedAgent.rating || 5)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
            </div>
            <p className="agent-title">{selectedAgent.title || "Real Estate Broker"}</p>
            <div className="contact-info">
              <p><span className="icon">✉</span> {selectedAgent.email || "info@resideo.com"}</p>
              <p><span className="icon">📞</span> {selectedAgent.phone}</p>
            </div>
            <button className="work-with-btn">WORK WITH {selectedAgent.name.toUpperCase()}</button>

            <section className="about-agent">
              <h2>About {selectedAgent.name}</h2>
              <p>{selectedAgent.bio || "Professional agent at Resideo."}</p>
            </section>
          </div>

          <div className="top-right">
            <div className="agent-profile-pic">
              <img src={selectedAgent.image} alt={selectedAgent.name} />
            </div>

            <div className="specialities">
              <h3>Specialities</h3>
              <p>{selectedAgent.specialties || "Residential Real Estate"}</p>
            </div>

            <div className="social-media">
              <h3>Social Media</h3>
              <div className="social-icons">
                <span className="social-icon">f</span>
                <span className="social-icon">t</span>
                <span className="social-icon">in</span>
                <span className="social-icon">p</span>
                <span className="social-icon">ig</span>
              </div>
            </div>
          </div>
        </div>

        <section className="agent-listings-section">
          <h2>Listings by {selectedAgent.name}</h2>
          <div className="listings-grid">
            {(Array.isArray(selectedAgent.listings) ? selectedAgent.listings : []).map((listing) => (
              <div key={listing.id} className="detail-property-card">
                <img src={listing.image} alt={listing.title} />
                <div className="listing-overlay">
                  <h3>{listing.title}</h3>
                  <p className="price">{listing.price}</p>
                  <p className="specs">{listing.specs}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        <button className="back-btn" onClick={() => setSelectedAgent(null)}>← Back to Agents</button>
      </div>
    );
  };

  if (selectedAgent) {
    return <div className="agents-page">{renderAgentDetail()}</div>;
  }

  return (
    <div className="agents-page">
      {/* Hero Section */}
      <section className="agents-hero" style={{ backgroundImage: "url('https://pixelprime.co/themes/resideo-wp/demo-8/wp-content/uploads/2020/07/agents-hero-2-1920x1280.jpg')" }}>
        <div className="hero-content">
          <h1>Our Agents</h1>
          <p>Pairing the industry's top technology with unsurpassed local expertise.</p>
        </div>
      </section>

      {/* Search Section */}
      <div className="search-container">
        <div className="search-box">
          <h2>Find an Agent</h2>
          <div className="input-wrapper">
            <input type="text" placeholder="Search for..." />
            <span className="search-icon">🔍</span>
          </div>
        </div>
      </div>

      {/* Agents Grid */}
      <section className="agents-grid-container">
        <div className="agents-grid">
          {agents.map((agent, index) => (
            <div key={index} className="agent-card" onClick={() => handleAgentClick(agent)}>
              <div className="agent-image-container">
                <img src={agent.image} alt={agent.name} />
              </div>
              <div className="agent-info-overlay">
                <h3>{agent.name}</h3>
                <p>
                  <span className="phone-icon">📞</span> {agent.phone}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AgentsPage;
