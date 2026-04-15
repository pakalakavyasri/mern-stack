import React, { useState, useEffect } from "react";
import "./Profile.css";

function Profile() {
  const [user, setUser] = useState({ name: "Loading...", email: "Loading..." });
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  useEffect(() => {
    try {
        const storedUser = JSON.parse(localStorage.getItem("user") || "null");
        if (storedUser) {
          setUser(storedUser);
          
          const rawStorage = localStorage.getItem("userEnrollments");
          const userStorage = rawStorage ? JSON.parse(rawStorage) : {};
          
          const myEnrolled = userStorage[storedUser.email];
          if (Array.isArray(myEnrolled)) {
              setEnrolledCourses(myEnrolled);
          }
        }
    } catch (err) {
        console.error("Profile Data Error:", err);
    }
  }, []);

  return (
    <div className="profile-page" style={{ padding: '2rem', color: '#fff', minHeight: '100vh', background: 'var(--bg-dark)' }}>
        <h2 style={{ color: 'var(--accent-cyan)', marginBottom: '2rem', fontSize: '2rem', textShadow: '0 0 10px rgba(0,240,255,0.3)' }}>User Profile</h2>
        
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Account Details Box */}
            <div className="glass-card" style={{ background: 'var(--bg-glass)', padding: '2rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
                <h3 style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '1.5rem', color: '#fff' }}>Account Details</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Display Name</span>
                        <strong style={{ fontSize: '1.2rem', color: 'var(--accent-cyan)' }}>{user.name || "Student"}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Email Address</span>
                        <strong style={{ fontSize: '1.2rem' }}>{user.email || "No Email Found"}</strong>
                    </div>
                </div>
            </div>

            {/* Courses Enrolled Box */}
            <div className="glass-card" style={{ background: 'var(--bg-glass)', padding: '2rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
                <h3 style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '1.5rem', color: '#fff' }}>Enrolled Courses</h3>
                
                {enrolledCourses.length > 0 ? (
                    <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {enrolledCourses.map((course, idx) => {
                            if (!course) return null;
                            return (
                                <li key={idx} style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.2s', cursor: 'default' }}>
                                    <div>
                                        <h4 style={{ margin: '0 0 5px 0', color: '#fff', fontSize: '1.1rem' }}>{course.title || "Untitled Course"}</h4>
                                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{course.category || "General"}</span>
                                    </div>
                                    <div style={{ background: 'rgba(138,43,226,0.15)', color: 'var(--accent-violet)', padding: '5px 12px', borderRadius: '20px', fontSize: '0.8rem', border: '1px solid var(--accent-violet)' }}>
                                        Active
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                ) : (
                    <div style={{ padding: '2rem', textAlign: 'center', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>You currently have no active course registrations.</p>
                    </div>
                )}
            </div>

        </div>
    </div>
  );
}

export default Profile;
