import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

function StudentLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) return setError("Please enter both email and password.");

    const usersList = JSON.parse(localStorage.getItem("usersList")) || [];
    const validUser = usersList.find(user => user.email === email && user.password === password && user.role === "student");

    if (validUser) {
        localStorage.setItem("user", JSON.stringify(validUser));
        localStorage.setItem("isLoggedIn", "true");
        window.dispatchEvent(new Event("authChange"));
        navigate("/student/dashboard");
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
            <span className="logo-icon">🎓</span>
            <span className="logo-text">Student Portal</span>
        </div>
      </div>
      <div className="auth-box glass-card">
        <div className="auth-form-container">
          <h2>Student Access</h2>
          <p className="sub-heading">Sign in to your learning dashboard</p>
          {error && <div className="error-message">{error}</div>}
          <form className="auth-form" onSubmit={handleLogin}>
            <div className="input-group">
                <label>EMAIL ADDRESS</label>
                <input type="email" placeholder="student@eduverse.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="input-group">
                <label>PASSWORD</label>
                <input type="password" placeholder="********" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <button type="submit" className="submit-btn student-btn" style={{marginTop: "1.5rem"}}>🎓 Sign In</button>
            <p className="forgot-password" style={{textAlign: "center", marginTop: "1rem"}}>
              Don't have an account? <Link to="/student/register" style={{color: '#3b82f6', textDecoration: 'none', fontWeight: 'bold'}}>Register here</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default StudentLogin;
