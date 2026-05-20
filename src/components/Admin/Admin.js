import React, { useState } from "react";
import AdminDashboard from "./AdminDashboard";
import AdminProperties from "./AdminProperties";
import AdminAgents from "./AdminAgents";
import AdminBlog from "./AdminBlog";
import AdminInquiries from "./AdminInquiries";
import { login } from "../../services/api";
import "./Admin.css";

const navItems = [
  {
    section: "Main",
    items: [
      { id: "dashboard", label: "Dashboard", badge: null, icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg> },
      { id: "properties", label: "Properties", badge: "248", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/><path d="M9 21V12h6v9"/></svg> },
      { id: "agents", label: "Agents", badge: null, icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg> },
    ],
  },
  {
    section: "Content",
    items: [
      { id: "blog", label: "Blog Posts", badge: null, icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg> },
      { id: "inquiries", label: "Inquiries", badge: "5", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg> },
    ],
  },
];

const pageTitles = {
  dashboard: { title: "Dashboard", sub: "Welcome back, Admin" },
  properties: { title: "Properties", sub: "Manage all property listings" },
  agents: { title: "Agents", sub: "Manage your agent team" },
  blog: { title: "Blog", sub: "Manage blog posts and articles" },
  inquiries: { title: "Inquiries", sub: "Customer inquiries and messages" },
};

const Admin = ({ setPage }) => {
  const [activePage, setActivePage] = useState("dashboard");

  // Sirf tab auto-login karo jab stored user ka role "admin" ho
  const existingUser = JSON.parse(localStorage.getItem("user") || "{}");
  const alreadyAdmin = existingUser?.role === "admin" && !!localStorage.getItem("token");

  const [isLoggedIn, setIsLoggedIn] = useState(alreadyAdmin);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      const data = await login(loginForm.email, loginForm.password);
      if (data.user?.role !== "admin") {
        setLoginError("Access denied. Admin account required.");
        return;
      }
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("adminUser", JSON.stringify(data.user));
      setIsLoggedIn(true);
    } catch (err) {
      setLoginError(err.message === "Failed to fetch" 
        ? "Cannot connect to server. Please start the backend." 
        : err.message || "Invalid credentials.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("adminUser");
    setIsLoggedIn(false);
  };

  const adminUser = JSON.parse(localStorage.getItem("adminUser") || "{}");

  // ── Login Screen ──────────────────────────────────────────
  if (!isLoggedIn) {
    return (
      <div style={{
        minHeight: "100vh", background: "#f0f2f5",
        display: "flex", alignItems: "center", justifyContent: "center"
      }}>
        <div style={{
          background: "#fff", borderRadius: "12px", padding: "40px",
          width: "100%", maxWidth: "400px", boxShadow: "0 4px 24px rgba(0,0,0,0.1)"
        }}>
          <h2 style={{ margin: "0 0 4px", fontSize: "1.5rem", fontWeight: 700, color: "#1a1a1a" }}>
            resideo<span style={{ color: "#c8a96e" }}>.</span>
          </h2>
          <p style={{ margin: "0 0 28px", fontSize: "0.82rem", color: "#aaa" }}>Admin Panel — Sign in to continue</p>

          <form onSubmit={handleLogin}>
            <div className="admin-form-group" style={{ marginBottom: "16px" }}>
              <label>Email</label>
              <input
                type="email"
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                placeholder="admin@resideo.com"
                required
              />
            </div>
            <div className="admin-form-group" style={{ marginBottom: "20px" }}>
              <label>Password</label>
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                placeholder="••••••••"
                required
              />
            </div>
            {loginError && (
              <div style={{ background: "#fff0f0", color: "#c00", padding: "10px 14px", borderRadius: "6px", fontSize: "0.82rem", marginBottom: "16px" }}>
                {loginError}
              </div>
            )}
            <button
              type="submit"
              className="admin-btn admin-btn-primary"
              style={{ width: "100%", justifyContent: "center", padding: "12px", fontSize: "0.85rem" }}
              disabled={loginLoading}
            >
              {loginLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <button
            onClick={() => setPage && setPage("home")}
            style={{ marginTop: "16px", background: "none", border: "none", color: "#aaa", fontSize: "0.8rem", cursor: "pointer", width: "100%", textAlign: "center" }}
          >
            ← Back to website
          </button>
        </div>
      </div>
    );
  }

  const renderPage = () => {
    switch (activePage) {
      case "dashboard": return <AdminDashboard />;
      case "properties": return <AdminProperties />;
      case "agents": return <AdminAgents />;
      case "blog": return <AdminBlog />;
      case "inquiries": return <AdminInquiries />;
      default: return <AdminDashboard />;
    }
  };

  const current = pageTitles[activePage];

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">
          <h2>resideo<span>.</span></h2>
          <p>Admin Panel</p>
        </div>

        <nav className="admin-nav">
          {navItems.map((section) => (
            <div className="admin-nav-section" key={section.section}>
              <div className="admin-nav-label">{section.section}</div>
              {section.items.map((item) => (
                <div
                  key={item.id}
                  className={`admin-nav-item ${activePage === item.id ? "active" : ""}`}
                  onClick={() => setActivePage(item.id)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.badge && <span className="admin-nav-badge">{item.badge}</span>}
                </div>
              ))}
            </div>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-sidebar-user">
            <div className="admin-sidebar-avatar">{adminUser?.name?.[0]?.toUpperCase() || "A"}</div>
            <div className="admin-sidebar-user-info">
              <p>{adminUser?.name || "Admin"}</p>
              <span>{adminUser?.email || "admin@resideo.com"}</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="admin-main">
        {/* Topbar */}
        <div className="admin-topbar">
          <div className="admin-topbar-left">
            <h1>{current.title}</h1>
            <p>{current.sub}</p>
          </div>
          <div className="admin-topbar-right">
            <button className="admin-topbar-btn" title="Notifications">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
              </svg>
              <span className="admin-notif-dot" />
            </button>
            <div className="admin-topbar-avatar" title="Admin">{adminUser?.name?.[0]?.toUpperCase() || "A"}</div>
            <button className="admin-exit-btn" onClick={handleLogout}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Logout
            </button>
            <button className="admin-exit-btn" onClick={() => setPage && setPage("home")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round"/>
              </svg>
              Website
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="admin-content">
          {renderPage()}
        </div>
      </div>
    </div>
  );
};

export default Admin;
