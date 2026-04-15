import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

function Login() {
  const [role, setRole] = useState("student"); // 'student' or 'admin'
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    // Fetch the local mock database of users
    const usersList = JSON.parse(localStorage.getItem("usersList")) || [];

    // Search for a matching user credential set
    const validUser = usersList.find(user => 
        user.email === email && 
        user.password === password && 
        user.role === role
    );

    if (validUser) {
        localStorage.setItem("user", JSON.stringify(validUser));
        localStorage.setItem("isLoggedIn", "true");
        window.dispatchEvent(new Event("authChange"));
        
        if (role === "admin") {
           navigate("/admin/overview");
        } else {
           navigate("/student/dashboard");
        }
    } else {
        // Did they use the wrong role?
        const wrongRoleMatch = usersList.find(user => user.email === email && user.password === password);
        if (wrongRoleMatch) {
            setError(`Incorrect Role: Please login as ${wrongRoleMatch.role}.`);
        } else {
            setError("Invalid credentials or account does not exist. Please register first.");
        }
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-header">
        <div className="logo-container">
            <span className="logo-icon">🎓</span>
            <span className="logo-text">EduVerse</span>
        </div>
        <p className="subtitle">Course Enrollment & Progress Tracking System</p>
      </div>

      <div className="auth-box glass-card">
        <div className="auth-tabs">
          <button 
            type="button"
            className={`tab-btn ${role === "student" ? "active" : ""}`} 
            onClick={() => setRole("student")}
          >
            🎓 Student Login
          </button>
          <button 
            type="button"
            className={`tab-btn ${role === "admin" ? "active-admin" : ""}`} 
            onClick={() => setRole("admin")}
          >
            <span className="shield-icon">🛡️</span> Admin Login
          </button>
        </div>

        <div className="auth-form-container">
          <h2>{role === "admin" ? "Admin Access" : "Student Access"}</h2>
          <p className="sub-heading">Sign in to the {role === "admin" ? "administration" : "student"} panel</p>

          {error && <div className="error-message">{error}</div>}

          <form className="auth-form" onSubmit={handleLogin}>
            <div className="input-group">
                <label>EMAIL ADDRESS</label>
                <input
                type="email"
                placeholder={role === "admin" ? "admin@eduverse.com" : "student@gmail.com"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div className="input-group">
                <label>PASSWORD</label>
                <input
                type="password"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            <button type="submit" className={`submit-btn ${role === "admin" ? "admin-btn" : "student-btn"}`} style={{marginTop: "1.5rem"}}>
              {role === "admin" ? "🛡️ Sign In as Admin" : "🎓 Sign In as Student"}
            </button>
            
            <p className="forgot-password" style={{textAlign: "center", marginTop: "1rem"}}>
              Don't have an account? <Link to="/register" style={{color: '#3b82f6', textDecoration: 'none', fontWeight: 'bold'}}>Register here</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;