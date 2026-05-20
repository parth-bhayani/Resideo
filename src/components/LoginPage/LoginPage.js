import React, { useState } from "react";
import "./LoginPage.css";
import { login } from "../../services/api";

const LoginPage = ({ setPage }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const data = await login(email, password);
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            // Admin ho to admin panel, warna home
            if (data.user?.role === "admin") {
                setPage("admin");
            } else {
                setPage("home");
            }
        } catch (err) {
            setError(err.message || "Login failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-form-box">
                    <div className="login-header">
                        <h1>Welcome Back</h1>
                        <p>Login to your account to continue</p>
                    </div>

                    {error && (
                        <div style={{ background: "#fff0f0", color: "#c00", padding: "10px 14px", borderRadius: "6px", marginBottom: "16px", fontSize: "0.85rem" }}>
                            {error}
                        </div>
                    )}

                    <form className="login-form" onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                placeholder="example@gmail.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-options">
                            <label className="remember-me">
                                <input type="checkbox" /> Remember me
                            </label>
                            <a href="#" className="forgot-password">Forgot Password?</a>
                        </div>

                        <button type="submit" className="login-submit-btn" disabled={loading}>
                            {loading ? "Signing in..." : "Sign In"}
                        </button>
                    </form>

                    <div className="login-footer">
                        <p>Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); setPage("register"); }}>Register Now</a></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
