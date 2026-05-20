import React from "react";
import { useData } from "../../context/DataContext";

const AdminDashboard = () => {
  const { properties, agents, blogPosts, inquiries } = useData();

  const soldCount = properties.filter((p) => p.status === "sold").length;
  const newInquiries = inquiries.filter((i) => i.status === "new").length;
  const recentListings = [...properties].slice(-5).reverse();
  const recentActivities = [
    { color: "gold", text: `${properties.length} properties currently listed`, time: "Live" },
    { color: "blue", text: `${agents.filter(a => a.status === "active").length} active agents on the platform`, time: "Live" },
    { color: "green", text: `${soldCount} properties marked as sold`, time: "Live" },
    { color: "red", text: `${newInquiries} new unread inquiries`, time: "Live" },
    { color: "gold", text: `${blogPosts.filter(p => p.status === "published").length} blog posts published`, time: "Live" },
    { color: "blue", text: `${blogPosts.filter(p => p.status === "draft").length} blog posts in draft`, time: "Live" },
  ];
  return (
    <div>
      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-icon gold">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
              <path d="M9 21V12h6v9" />
            </svg>
          </div>
          <div className="admin-stat-info">
            <p>Total Properties</p>
            <h3>{properties.length}</h3>
            <div className="stat-change up">↑ Live count</div>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon blue">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
          </div>
          <div className="admin-stat-info">
            <p>Active Agents</p>
            <h3>{agents.filter(a => a.status === "active").length}</h3>
            <div className="stat-change up">↑ Live count</div>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon green">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <div className="admin-stat-info">
            <p>Properties Sold</p>
            <h3>{soldCount}</h3>
            <div className="stat-change up">↑ Live count</div>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon red">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
          </div>
          <div className="admin-stat-info">
            <p>New Inquiries</p>
            <h3>{newInquiries}</h3>
            <div className="stat-change down">↓ Unread</div>
          </div>
        </div>
      </div>

      {/* Two column */}
      <div className="admin-two-col">
        {/* Recent Listings */}
        <div className="admin-card">
          <div className="admin-card-header">
            <h3>Recent Listings</h3>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Price</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentListings.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="prop-title-cell">
                        <img className="admin-table-img" src={p.image || "https://via.placeholder.com/48x36"} alt={p.title} />
                        <strong>{p.title}</strong>
                      </div>
                    </td>
                    <td>{p.price}</td>
                    <td>
                      <span className={`badge badge-${p.status}`}>{p.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="admin-card">
          <div className="admin-card-header">
            <h3>Live Overview</h3>
          </div>
          <div className="admin-activity-list">
            {recentActivities.map((a, i) => (
              <div className="admin-activity-item" key={i}>
                <div className={`admin-activity-dot ${a.color}`} />
                <div className="admin-activity-text">
                  <p>{a.text}</p>
                  <span>{a.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="admin-card">
        <div className="admin-card-header">
          <h3>Overview</h3>
        </div>
        <div className="admin-quick-stats">
          <div className="admin-quick-stat">
            <h4>{properties.filter(p => p.type === "sale").length}</h4>
            <p>For Sale</p>
          </div>
          <div className="admin-quick-stat">
            <h4>{properties.filter(p => p.type === "rent").length}</h4>
            <p>For Rent</p>
          </div>
          <div className="admin-quick-stat">
            <h4>{blogPosts.filter(p => p.status === "published").length}</h4>
            <p>Published Posts</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;