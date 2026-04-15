import React, { useState, useEffect } from "react";
import "./Progress.css";
import { MOCK_COURSES } from "../data/courses";
import { useNavigate } from "react-router-dom";

function Progress() {
  const [enrolled, setEnrolled] = useState([]);
  const [tracking, setTracking] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const loadState = () => {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      if (storedUser && storedUser.email) {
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

  return (
    <div className="progress-page">
      <div className="progress-header" style={{marginBottom: "2rem"}}>
        <h2>Your Progress</h2>
        <p style={{color: "var(--text-secondary)"}}>Track how far you've come.</p>
      </div>

      {enrolled.length === 0 ? (
        <div style={{textAlign: "center", padding: "4rem", background: "var(--bg-glass)", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.05)"}}>
          <p style={{color: "var(--text-secondary)", marginBottom: "2rem", fontSize: "1.1rem"}}>You haven't enrolled in any courses yet.</p>
          <button onClick={() => navigate("/student/courses")} className="btn-primary">Browse Courses</button>
        </div>
      ) : (
        <div className="progress-list">
          {enrolled.map((course) => {
            const progressPct = getCourseProgress(course.id);
            return (
              <div key={course.id} className="progress-box glass-card">
                <div className="box-header">
                  <h3>{course.title}</h3>
                  <span className="pct-text">{progressPct}%</span>
                </div>
                
                <div className="bar">
                  <div className="fill" style={{ width: `${progressPct}%`, height: "100%" }}></div>
                </div>
                
                <div className="action-row">
                  <button 
                    onClick={() => navigate(`/student/course/${course.id}`)}
                    className="action-btn"
                  >
                    {progressPct === 100 ? "Review" : "Continue"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Progress;