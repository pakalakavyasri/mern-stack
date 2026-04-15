import React, { useState, useEffect } from 'react';
import './AdminPages.css';
import { MOCK_COURSES } from '../../data/courses';

const Analytics = () => {
    const [performanceData, setPerformanceData] = useState([]);

    useEffect(() => {
        const usersList = JSON.parse(localStorage.getItem('usersList')) || [];
        const students = usersList.filter(u => u.role === 'student');
        
        // We will mock calculating average completion rate per subject based on local users. 
        const trackingDict = JSON.parse(localStorage.getItem('userProgressTracker')) || {};
        const enrollmentsDict = JSON.parse(localStorage.getItem('userEnrollments')) || {};
        const activeSystemCourses = JSON.parse(localStorage.getItem('systemCourses')) || MOCK_COURSES;

        const data = activeSystemCourses.map(course => {
            let enrolledCount = 0;
            let sumProgress = 0;

            students.forEach(st => {
                const rawCourses = enrollmentsDict[st.email];
                const myCourses = Array.isArray(rawCourses) ? rawCourses : [];
                if (myCourses.find(c => c && c.id === course.id)) {
                    enrolledCount++;
                    const stTrack = trackingDict[st.email] || {};
                    if(stTrack[course.id] && stTrack[course.id].completedTopics) {
                        sumProgress += Math.round((stTrack[course.id].completedTopics.length / Math.max(1, parseFloat(course.duration))) * 100);
                    }
                }
            });

            return {
                ...course,
                enrolled: enrolledCount,
                avgCompletion: enrolledCount === 0 ? 0 : Math.round(sumProgress / enrolledCount)
            };
        });

        setPerformanceData(data);
    }, []);

    return (
        <div className="admin-page">
            <div className="page-header">
                <h2>Student Subject Analytics</h2>
                <p style={{color: 'var(--text-secondary)'}}>Review performance trends across the catalog</p>
            </div>

            <div style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                {performanceData.map(course => (
                    <div key={course.id} style={{background: 'var(--bg-glass)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)'}}>
                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
                            <h3 style={{margin: 0, color: 'var(--accent-cyan)'}}>{course.title}</h3>
                            <span style={{color: 'var(--text-secondary)'}}>{course.enrolled} Students Enrolled</span>
                        </div>
                        
                        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem'}}>
                            <span>Average Completion Rate</span>
                            <span style={{fontWeight: 'bold', color: course.avgCompletion > 50 ? 'var(--success-color)' : 'var(--danger-color)'}}>{course.avgCompletion}%</span>
                        </div>
                        <div style={{width: '100%', height: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '5px', overflow: 'hidden'}}>
                            <div style={{
                                width: `${course.avgCompletion}%`, 
                                height: '100%', 
                                background: course.avgCompletion > 50 ? 'var(--success-color)' : 'var(--danger-color)',
                                boxShadow: `0 0 10px ${course.avgCompletion > 50 ? 'var(--success-color)' : 'var(--danger-color)'}`
                            }}></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Analytics;
