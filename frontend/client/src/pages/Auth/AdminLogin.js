import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) return setError("Please enter both email and password.");

    const usersList = JSON.parse(localStorage.getItem("usersList")) || [];
    const validUser = usersList.find(user => user.email === email && user.password === password && user.role === "admin");

    if (validUser) {
        localStorage.setItem("user", JSON.stringify(validUser));
        localStorage.setItem("isLoggedIn", "true");
        window.dispatchEvent(new Event("authChange"));
        navigate("/admin/overview");
    } else {
        const wrongRoleMatch = usersList.find(user => user.email === email && user.password === password);
        if (wrongRoleMatch) setError(`Incorrect Portal: You are registered as an ${wrongRoleMatch.role}.`);
        else setError("Invalid credentials or account does not exist. Please register first.");
    }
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
          <h2>Admin Access</h2>
          <p className="sub-heading">Sign in to administration</p>
          {error && <div className="error-message">{error}</div>}
          <form className="auth-form" onSubmit={handleLogin}>
            <div className="input-group">
                <label>EMAIL ADDRESS</label>
                <input type="email" placeholder="admin@eduverse.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="input-group">
                <label>PASSWORD</label>
                <input type="password" placeholder="********" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <button type="submit" className="submit-btn admin-btn" style={{marginTop: "1.5rem", background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger-color)', border: '1px solid var(--danger-color)'}}>🛡️ Sign In as Admin</button>
            <p className="forgot-password" style={{textAlign: "center", marginTop: "1rem"}}>
              Don't have an admin account? <Link to="/admin/register" style={{color: 'var(--danger-color)', textDecoration: 'none', fontWeight: 'bold'}}>Register here</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
