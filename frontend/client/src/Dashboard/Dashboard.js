import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import { FaBookOpen, FaTrophy, FaFire, FaClock } from "react-icons/fa";
import { MOCK_COURSES } from "../data/courses"; 

function Dashboard() {
  const [enrolled, setEnrolled] = useState([]);
  const [tracking, setTracking] = useState({});
  const [user, setUser] = useState({ name: "Student" });
  const [filter, setFilter] = useState("all"); // "all", "completed", "in-progress"
  const navigate = useNavigate();

  useEffect(() => {
    const loadState = () => {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      if (storedUser && storedUser.email) {
          setUser(storedUser);
          
          const allEnrollments = JSON.parse(localStorage.getItem("userEnrollments")) || {};
          const rawEnrolled = allEnrollments[storedUser.email];
          setEnrolled(Array.isArray(rawEnrolled) ? rawEnrolled : []);
          
          const allProgress = JSON.parse(localStorage.getItem("userProgressTracker")) || {};
          setTracking(allProgress[storedUser.email] || {});
      }
    };

    loadState();
    window.addEventListener("progressUpdate", loadState);
    return () => window.removeEventListener("progressUpdate", loadState);
  }, []);

  const getCourseProgress = (courseId) => {
    const courseTracking = tracking[courseId] || { completedLessons: [], completedTopics: [] };
    const originalCourse = MOCK_COURSES.find(c => c.id === courseId);
    
    if (!originalCourse) return 0;
    
    let totalTopics = 0;
    let finishedTopics = 0;
    let totalLessonsWithoutTopics = 0;
    let finishedLessonsWithoutTopics = 0;

    originalCourse.lessons.forEach(l => {
       if (l.topics && l.topics.length > 0) {
          totalTopics += l.topics.length;
          finishedTopics += l.topics.filter(t => (courseTracking.completedTopics || []).includes(t.id)).length;
       } else {
          totalLessonsWithoutTopics++;
          if ((courseTracking.completedLessons || []).includes(l.id)) {
              finishedLessonsWithoutTopics++;
          }
       }
    });

    const overallTotal = totalTopics + totalLessonsWithoutTopics;
    const overallFinished = finishedTopics + finishedLessonsWithoutTopics;
    return overallTotal === 0 ? 0 : Math.floor((overallFinished / overallTotal) * 100);
  };

  const completedCoursesCount = enrolled.filter(c => getCourseProgress(c.id) === 100).length;

  const filteredEnrolled = enrolled.filter(course => {
    const progress = getCourseProgress(course.id);
    if (filter === "completed") return progress === 100;
    if (filter === "in-progress") return progress < 100;
    return true; // "all"
  });

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h2>Welcome back, <span className="highlight">{user.name}!</span> 👋</h2>
        <p>Here's what's happening with your learning progress today.</p>
      </div>

      <div className="stats-grid">
        <div className={`stat-card glass-card ${filter === "all" ? "active-filter" : ""}`} onClick={() => setFilter("all")} style={{cursor: "pointer", border: filter === "all" ? "1px solid var(--accent-color)" : ""}}>
          <div className="stat-icon" style={{ background: "rgba(59, 130, 246, 0.2)", color: "#3b82f6" }}>
            <FaBookOpen />
          </div>
          <div className="stat-info">
            <h3>{enrolled.length}</h3>
            <p>Enrolled Courses</p>
          </div>
        </div>

        <div className={`stat-card glass-card ${filter === "completed" ? "active-filter" : ""}`} onClick={() => setFilter("completed")} style={{cursor: "pointer", border: filter === "completed" ? "1px solid var(--success-color)" : ""}}>
          <div className="stat-icon" style={{ background: "rgba(16, 185, 129, 0.2)", color: "#10b981" }}>
            <FaTrophy />
          </div>
          <div className="stat-info">
            <h3>{completedCoursesCount}</h3>
            <p>Courses Completed</p>
          </div>
        </div>

        <div className="stat-card glass-card">
          <div className="stat-icon" style={{ background: "rgba(245, 158, 11, 0.2)", color: "#f59e0b" }}>
            <FaFire />
          </div>
          <div className="stat-info">
            <h3>{enrolled.length > 0 ? "5" : "0"}</h3>
            <p>Day Streak</p>
          </div>
        </div>

        <div className="stat-card glass-card" onClick={() => setFilter("in-progress")} style={{cursor: "pointer", border: filter === "in-progress" ? "1px solid var(--accent-color)" : ""}}>
          <div className="stat-icon" style={{ background: "rgba(139, 92, 246, 0.2)", color: "#8b5cf6" }}>
            <FaClock />
          </div>
          <div className="stat-info">
            <h3>{enrolled.length * 2}h</h3>
            <p>In-Progress Courses</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="recent-courses glass-card">
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "1rem"}}>
            <h3 style={{margin: 0, border: "none", padding: 0}}>Your {filter === "completed" ? "Completed" : filter === "in-progress" ? "In-Progress" : "Recent"} Courses</h3>
            {filter !== "all" && <button onClick={() => setFilter("all")} style={{background: "transparent", color: "var(--text-secondary)", border: "none", cursor: "pointer", fontSize: "0.9rem"}}>Clear Filter ✕</button>}
          </div>
          
          {filteredEnrolled.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">📚</span>
              <p>No courses found in this category.</p>
              {filter !== "all" ? (
                 <button onClick={() => setFilter("all")} className="btn-primary">View All Courses</button>
              ) : (
                 <button onClick={() => navigate("/courses")} className="btn-primary">Browse Courses</button>
              )}
            </div>
          ) : (
            <ul className="enrolled-list">
              {filteredEnrolled.map((course) => {
                const progressPct = getCourseProgress(course.id);
                return (
                  <li key={course.id} className="enrolled-item">
                    <div className="enrolled-details">
                      <h4>{course.title}</h4>
                      <span className="course-cat">{course.category} {course.duration && `• ${course.duration}`}</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${progressPct}%` }}></div>
                    </div>
                    <span className="progress-text" style={{fontSize: '0.8rem', color: 'var(--text-secondary)', marginLeft:'-1rem'}}>{progressPct}%</span>
                    <button className="continue-btn" onClick={() => navigate(`/course/${course.id}`)}>
                      {progressPct === 100 ? "Review" : "Continue"}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;