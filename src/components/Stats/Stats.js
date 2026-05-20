import React from "react";
import "./Stats.css";

const Stats = () => {
    return(
        <section className="stats">
            <div className="stats-container">
                <h2>Real Estate by the Numbers</h2>
                <p className="subtitle">In 2020, things look like this:</p>

                <div className="stats-grid">
                    <div className="stat-box">
                        <h1>195k</h1>
                        <h4>Property value</h4>
                        <p>Median US property value in $</p>
                    </div>

                    <div className="stat-box">
                        <h1>3000+</h1>
                        <h4>Property taxes</h4>
                        <p>Average property taxes in $</p>
                    </div>

                    <div className="stat-box">
                        <h1>63%</h1>
                        <h4>Average property taxes in $</h4>
                        <p>Percentage of home ownership vs. renting</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Stats;