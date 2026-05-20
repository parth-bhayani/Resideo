import React from "react";
import "./HomeAgents.css";

const HomeAgents = () => {
    const agents = [
        {
            name: "Melvin Blackwell",
            title: "Real Estate Agent",
            phone: "(123) 456-7890",
            img: "https://pixelprime.co/themes/resideo-wp/demo-8/wp-content/uploads/2020/07/agent-1.jpg"
        },
        {
            name: "Alayna Becker",
            title: "Real Estate Agent",
            phone: "(123) 456-7890",
            img: "https://pixelprime.co/themes/resideo-wp/demo-8/wp-content/uploads/2020/07/agent-2.jpg"
        },
        {
            name: "Scott Goodwin",
            title: "Real Estate Agent",
            phone: "(123) 456-7892",
            img: "https://pixelprime.co/themes/resideo-wp/demo-8/wp-content/uploads/2020/07/agent-3.jpg"
        },
        {
            name: "Erika Tillman",
            title: "Real Estate Agent",
            phone: "(123) 456-7893",
            img: "https://pixelprime.co/themes/resideo-wp/demo-8/wp-content/uploads/2020/07/agent-4.jpg"
        }
    ];

    return (
        <section className="home-agents">
            <div className="container">
                <div className="section-header-demos">
                    <h2>Our Agents</h2>
                    <p>Our agents are here to help you.</p>
                </div>
                <div className="agents-grid">
                    {agents.map((agent, index) => (
                        <div className="agent-card" key={index}>
                            <div className="agent-image">
                                <img src={agent.img} alt={agent.name} />
                                <div className="agent-overlay">
                                    <h4>{agent.name}</h4>
                                    <p>{agent.title}</p>
                                    <p className="agent-phone">{agent.phone}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="view-all-agents">
                    <a href="#" className="view-all-link">
                        VIEW ALL AGENTS <span className="line"></span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default HomeAgents;
