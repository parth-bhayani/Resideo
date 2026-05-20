import React, { useState } from "react";
import "./RegisterPage.css";
import { register } from "../../services/api";

const RegisterPage = ({ setPage }) => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        setLoading(true);
        try {
            await register(`${firstName} ${lastName}`, email, password);
            setPage("login");
        } catch (err) {
            setError(err.message || "Registration failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">
            <div className="register-container">
                <div className="register-header">
                    <h1>Create Account</h1>
                    <p>Join resideo and find your dream home</p>
                </div>

                {error && (
                    <div style={{ background: "#fff0f0", color: "#c00", padding: "10px 14px", borderRadius: "6px", marginBottom: "16px", fontSize: "0.85rem" }}>
                        {error}
                    </div>
                )}

                <form className="register-form" onSubmit={handleSubmit}>
                    <div className="register-row">
                        <div className="input-group">
                            <label htmlFor="firstName">First Name</label>
                            <input type="text" id="firstName" placeholder="First" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
                        </div>
                        <div className="input-group">
                            <label htmlFor="lastName">Last Name</label>
                            <input type="text" id="lastName" placeholder="Last" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
                        </div>
                    </div>

                    <div className="input-group">
                        <label htmlFor="regEmail">Email Address</label>
                        <input type="email" id="regEmail" placeholder="example@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>

                    <div className="input-group">
                        <label htmlFor="regPassword">Password</label>
                        <input type="password" id="regPassword" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>

                    <div className="input-group">
                        <label htmlFor="regConfirmPassword">Confirm Password</label>
                        <input type="password" id="regConfirmPassword" placeholder="••••••••" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
                    </div>

                    <label className="terms-check">
                        <input type="checkbox" required /> I agree to the <a href="#">Terms & Conditions</a> and <a href="#">Privacy Policy</a>
                    </label>

                    <button type="submit" className="register-submit-btn" disabled={loading}>
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>
                </form>

                <div className="register-footer">
                    <p>Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); setPage("login"); }}>Sign In</a></p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
