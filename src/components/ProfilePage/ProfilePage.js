import React, { useState, useEffect } from "react";
import "./ProfilePage.css";

const ProfilePage = ({ setPage }) => {
  const stored = localStorage.getItem("user");
  const user = stored ? JSON.parse(stored) : null;

  const [name, setName] = useState(user?.name || "");
  const [email] = useState(user?.email || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) setPage("login");
  }, []);

  if (!user) return null;

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    // Update name in localStorage
    const updated = { ...user, name };
    localStorage.setItem("user", JSON.stringify(updated));
    setSuccess("Profile updated successfully.");
    setError("");
    setTimeout(() => setSuccess(""), 3000);
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!currentPassword || !newPassword) {
      setError("Please fill all password fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }
    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    // TODO: connect to backend password change API
    setSuccess("Password changed successfully.");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setTimeout(() => setSuccess(""), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setPage("home");
  };

  return (
    <div className="profile-page">
      <div className="profile-container">

        {/* Header */}
        <div className="profile-header">
          <div className="profile-avatar-big">
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <div className="profile-header-info">
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <span className={`profile-role-badge ${user.role === "admin" ? "admin" : ""}`}>
              {user.role === "admin" ? "Administrator" : "Member"}
            </span>
          </div>
        </div>

        {success && <div className="profile-success">{success}</div>}
        {error && <div className="profile-error">{error}</div>}

        {/* Edit Profile */}
        <div className="profile-card">
          <h3>Edit Profile</h3>
          <form onSubmit={handleUpdateProfile}>
            <div className="profile-form-grid">
              <div className="profile-form-group">
                <label>Full Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
              </div>
              <div className="profile-form-group">
                <label>Email Address</label>
                <input value={email} disabled />
              </div>
            </div>
            <div className="profile-actions">
              <button type="submit" className="profile-btn profile-btn-primary">Save Changes</button>
            </div>
          </form>
        </div>

        {/* Change Password */}
        <div className="profile-card">
          <h3>Change Password</h3>
          <form onSubmit={handleChangePassword}>
            <div className="profile-form-grid">
              <div className="profile-form-group full">
                <label>Current Password</label>
                <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} placeholder="••••••••" />
              </div>
              <div className="profile-form-group">
                <label>New Password</label>
                <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="••••••••" />
              </div>
              <div className="profile-form-group">
                <label>Confirm New Password</label>
                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="••••••••" />
              </div>
            </div>
            <div className="profile-actions">
              <button type="submit" className="profile-btn profile-btn-primary">Update Password</button>
            </div>
          </form>
        </div>

        {/* Admin shortcut */}
        {user.role === "admin" && (
          <div className="profile-card">
            <h3>Admin Access</h3>
            <div className="profile-admin-link" onClick={() => setPage("admin")}>
              <span>Go to Admin Panel</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        )}

        {/* Logout */}
        <div className="profile-card">
          <h3>Account</h3>
          <div className="profile-actions">
            <button className="profile-btn profile-btn-danger" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;
