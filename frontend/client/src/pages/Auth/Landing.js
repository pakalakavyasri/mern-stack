import React from "react";
import { Link } from "react-router-dom";
import "./Auth.css";

function Landing() {
  return (
    <div className="auth-container">
      <div className="auth-header">
        <div className="logo-container">
            <span className="logo-icon">🎓</span>
            <span className="logo-text">EduVerse</span>
        </div>
        <p className="subtitle">Select your portal to continue</p>
      </div>

      <div className="auth-box glass-card" style={{display: "flex", flexDirection: "column", gap: "2rem", padding: "3rem 2rem"}}>
        <Link to="/student/login" className="submit-btn student-btn" style={{textDecoration: 'none', textAlign: 'center', padding: '1.2rem', fontSize: '1.2rem'}}>
          🎓 Student Portal
        </Link>
        <Link to="/admin/login" className="submit-btn admin-btn" style={{textDecoration: 'none', textAlign: 'center', padding: '1.2rem', fontSize: '1.2rem', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger-color)', border: '1px solid var(--danger-color)'}}>
          🛡️ Admin Portal
        </Link>
      </div>
    </div>
  );
}

export default Landing;
