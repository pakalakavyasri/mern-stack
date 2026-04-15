import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

function AdminRegister() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) return setError("Please fill out all fields.");
    if (password !== confirmPassword) return setError("Passwords do not match.");

    const usersList = JSON.parse(localStorage.getItem("usersList")) || [];
    if (usersList.some(user => user.email === email)) return setError("Email already exists.");

    const newUser = {
        name,
        email,
        password,
        role: "admin",
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`
    };

    usersList.push(newUser);
    localStorage.setItem("usersList", JSON.stringify(usersList));

    setSuccess("Registration successful! Redirecting to login...");
    setTimeout(() => navigate("/admin/login"), 1500);
  };

  return (
    <div className="auth-container">
      <div className="auth-header">
        <div className="logo-container">
            <span className="logo-icon">🛡️</span>
            <span className="logo-text">Admin Portal</span>
        </div>
      </div>
      <div className="auth-box glass-card" style={{border: '1px solid rgba(239, 68, 68, 0.2)'}}>
        <div className="auth-form-container">
          <h2>Create Admin Account</h2>
          {error && <div className="error-message">{error}</div>}
          {success && <div className="error-message" style={{color: 'var(--success-color)', border: '1px solid var(--success-color)'}}>{success}</div>}
          <form className="auth-form" onSubmit={handleRegister}>
            <div className="input-group">
                <label>FULL NAME</label>
                <input type="text" placeholder="Admin User" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="input-group">
                <label>EMAIL ADDRESS</label>
                <input type="email" placeholder="admin@eduverse.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="input-group">
                <label>PASSWORD</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div className="input-group">
                <label>CONFIRM PASSWORD</label>
                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            </div>
            <button type="submit" className="submit-btn admin-btn" style={{marginTop: "1rem", background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger-color)', border: '1px solid var(--danger-color)'}}>Create Account</button>
            <p className="forgot-password" style={{textAlign: "center", marginTop: "1rem"}}>
              Already registered? <Link to="/admin/login" style={{color: 'var(--danger-color)', textDecoration: 'none', fontWeight: 'bold'}}>Sign In here</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminRegister;
