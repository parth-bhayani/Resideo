import React, { useState, useEffect } from "react";
import "./Navbar.css";

const Navbar = ({ setPage, activePage, OpenLogin }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const stored = localStorage.getItem("user");
        if (stored) setUser(JSON.parse(stored));
    }, [activePage]); // activePage change hone pe re-check karo

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        setPage("home");
    };

    return (
        <header className="navbar">
            <div className="navbar-container">
                <div className="logo" onClick={() => setPage("home")} style={{ cursor: "pointer" }}>resideo.</div>

                <nav className="nav-links">
                    <a href="#" onClick={(e) => { e.preventDefault(); setPage("home"); }} className={activePage === "home" ? "active" : ""}>Home</a>
                    <a href="#" onClick={(e) => { e.preventDefault(); setPage("about"); }} className={activePage === "about" ? "active" : ""}>ABOUT US</a>

                    <div className="nav-dropdown">
                        <a href="#" onClick={(e) => { e.preventDefault(); setPage("listings"); }} className={activePage === "listings" ? "active" : ""}>LISTINGS</a>
                        <div className="dropdown-menu">
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("listings"); }}>All Properties</a>
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("listings"); }}>For Sale</a>
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("listings"); }}>For Rent</a>
                        </div>
                    </div>

                    <a href="#" onClick={(e) => { e.preventDefault(); setPage("exclusives"); }} className={activePage === "exclusives" ? "active" : ""}>EXCLUSIVES</a>

                    <div className="nav-dropdown">
                        <a href="#" onClick={(e) => { e.preventDefault(); setPage("agents"); }} className={activePage === "agents" ? "active" : ""}>AGENTS</a>
                        <div className="dropdown-menu">
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("agents"); }}>Agents List</a>
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("agents", 1); }}>Melvin Blackwell</a>
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("agents", 2); }}>Alayna Becker</a>
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("agents", 3); }}>Scott Goodwin</a>
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("agents", 4); }}>Erika Tillman</a>
                        </div>
                    </div>

                    <a href="#" onClick={(e) => { e.preventDefault(); setPage("blog"); }} className={activePage === "blog" ? "active" : ""}>BLOG</a>

                    <div className="nav-dropdown">
                        <a href="#" onClick={(e) => { e.preventDefault(); setPage("demo6"); }} className={activePage.startsWith("demo") ? "active" : ""}>DEMOS</a>
                        <div className="dropdown-menu">
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("demo1"); }}>Demo 1</a>
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("demo2"); }}>Demo 2</a>
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("demo3"); }}>Demo 3</a>
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("demo4"); }}>Demo 4</a>
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("demo5"); }}>Demo 5</a>
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("demo6"); }}>Demo 6</a>
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("home"); }}>Demo 7</a>
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("demo8"); }}>Demo 8 – <span className="new-badge">New</span></a>
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("demo9"); }}>Demo 9 – <span className="new-badge">New</span></a>
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("demo10"); }}>Demo 10 – <span className="new-badge">New</span></a>
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("demo11"); }}>Demo 11 – <span className="new-badge">New</span></a>
                            <a href="#" onClick={(e) => { e.preventDefault(); setPage("demo12"); }}>Demo 12 – <span className="new-badge">New</span></a>
                        </div>
                    </div>

                    <a href="#" onClick={(e) => { e.preventDefault(); setPage("contact"); }} className={activePage === "contact" ? "active" : ""}>CONTACT US</a>
                </nav>

                {/* User area */}
                {user ? (
                    <div className="nav-user-area">
                        <div className="nav-user-info" onClick={() => setPage("profile")}>
                            <div className="nav-avatar">{user.name?.charAt(0).toUpperCase()}</div>
                            <span className="nav-user-name">{user.name}</span>
                            {user.role === "admin" && <span className="nav-admin-badge">Admin</span>}
                        </div>
                        <button className="nav-logout-btn" onClick={handleLogout} title="Logout">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </button>
                    </div>
                ) : (
                    <div className="profile-icon" onClick={() => setPage("login")}>
                        <span>👤</span>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Navbar;