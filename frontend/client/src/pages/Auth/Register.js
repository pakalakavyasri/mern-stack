import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

function Register() {
  const [role, setRole] = useState("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill out all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Load existing database
    const usersList = JSON.parse(localStorage.getItem("usersList")) || [];

    // Duplicate verification block
    const isDuplicate = usersList.some(user => user.email === email);
    if (isDuplicate) {
        setError("An account with this email already exists. Please login instead.");
        return;
    }

    // Assign dynamic user avatar
    const avatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`;

    // Create and save new user
    const newUser = {
        name,
        email,
        password,
        role,
        avatar
    };

    usersList.push(newUser);
    localStorage.setItem("usersList", JSON.stringify(usersList));

    setSuccess(`Registration successful! Please login as ${role}.`);
    
    // Redirect to login after 1.5 seconds
    setTimeout(() => {
        navigate("/");
    }, 1500);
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
            🎓 Register Student
          </button>
          <button 
            type="button"
            className={`tab-btn ${role === "admin" ? "active-admin" : ""}`} 
            onClick={() => setRole("admin")}
          >
            <span className="shield-icon">🛡️</span> Register Admin
          </button>
        </div>

        <div className="auth-form-container">
          <h2>Create {role === "admin" ? "Admin" : "Student"} Account</h2>
          <p className="sub-heading">We'll get you set up to start immediately.</p>

          {error && <div className="error-message">{error}</div>}
          {success && <div className="error-message" style={{background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success-color)', border: '1px solid var(--success-color)'}}>{success}</div>}

          <form className="auth-form" onSubmit={handleRegister}>
            
            <div className="input-group">
                <label>FULL NAME</label>
                <input
                type="text"
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                />
            </div>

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

            <div className="input-group">
                <label>CONFIRM PASSWORD</label>
                <input
                type="password"
                placeholder="********"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                />
            </div>

            <button type="submit" className={`submit-btn ${role === "admin" ? "admin-btn" : "student-btn"}`} style={{marginTop: "1rem"}}>
              Create Account
            </button>
            
            <p className="forgot-password" style={{textAlign: "center", marginTop: "1rem"}}>
              Already registered? <Link to="/" style={{color: '#3b82f6', textDecoration: 'none', fontWeight: 'bold'}}>Sign In here</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;