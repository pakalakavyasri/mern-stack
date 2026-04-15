import React, { useState, useEffect } from 'react';
import './AdminPages.css';
import { MOCK_COURSES } from '../../data/courses';

const Overview = () => {
    const [stats, setStats] = useState({ totalStudents: 0, activeCourses: 0, completionRate: "0%" });
    const [showStudentList, setShowStudentList] = useState(false);
    const [showCourseList, setShowCourseList] = useState(false);
    
    const [studentsWithCourses, setStudentsWithCourses] = useState([]);
    const [systemCourses, setSystemCourses] = useState([]);

    useEffect(() => {
        const usersList = JSON.parse(localStorage.getItem('usersList')) || [];
        const students = usersList.filter(user => user.role === 'student');
        
        // Load the active available courses
        const activeSystemCourses = JSON.parse(localStorage.getItem('systemCourses')) || MOCK_COURSES;
        
        // Mapping enrollments directly from physical user isolation object
        const userEnrollments = JSON.parse(localStorage.getItem('userEnrollments')) || {};
        
        const mappedStudents = students.map(st => {
            const rawCourses = userEnrollments[st.email];
            const safeCourses = Array.isArray(rawCourses) ? rawCourses : [];
            const courseTitles = safeCourses.map(c => c.title);
            return {
                ...st,
                activeCourses: courseTitles.length > 0 ? courseTitles : ["No active enrollments"]
            }
        });
        
        setStudentsWithCourses(mappedStudents);
        setSystemCourses(activeSystemCourses);

        // Compute global completion rate natively by iterating over exact student instances
        const userTracking = JSON.parse(localStorage.getItem('userProgressTracker')) || {};
        let totalSystemPossiblePoints = 0;
        let totalSystemActualPoints = 0;

        students.forEach(st => {
            const rawEnrollments = userEnrollments[st.email];
            const myEnrollments = Array.isArray(rawEnrollments) ? rawEnrollments : [];
            const myTracker = userTracking[st.email] || {};
            
            myEnrollments.forEach(enrolledCourse => {
                const maxPoints = Math.max(1, parseFloat(enrolledCourse.duration));
                totalSystemPossiblePoints += maxPoints;

                if (myTracker[enrolledCourse.id] && myTracker[enrolledCourse.id].completedTopics) {
                    totalSystemActualPoints += myTracker[enrolledCourse.id].completedTopics.length;
                }
            });
        });

        let finalRate = "0%";
        if (totalSystemPossiblePoints > 0) {
            const rawRate = Math.round((totalSystemActualPoints / totalSystemPossiblePoints) * 100);
            finalRate = `${rawRate > 100 ? 100 : rawRate}%`;
        }

        setStats({
            totalStudents: students.length,
            activeCourses: activeSystemCourses.length,
            completionRate: finalRate
        });
    }, []);

    const toggleStudentList = () => {
        setShowStudentList(!showStudentList);
        setShowCourseList(false);
    };

    const toggleCourseList = () => {
        setShowCourseList(!showCourseList);
        setShowStudentList(false);
    };

    return (
        <div style={{ color: 'white' }}>
            <h2>System Overview</h2>
            <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
                <div 
                    onClick={toggleStudentList}
                    style={{ background: 'var(--bg-glass)', padding: '20px', borderRadius: '8px', flex: 1, border: '1px solid rgba(0, 240, 255, 0.2)', cursor: 'pointer', transition: 'all 0.2s ease', boxShadow: showStudentList ? '0 0 20px rgba(0, 240, 255, 0.2)' : 'none' }}
                >
                    <h3 style={{ margin: 0, color: '#f59e0b', fontSize: '2rem' }}>{stats.totalStudents}</h3>
                    <p style={{ margin: '5px 0 0 0', color: '#8b92a5' }}>Click to view total students enrolled 🔍</p>
                </div>
                
                <div 
                    onClick={toggleCourseList}
                    style={{ background: 'var(--bg-glass)', padding: '20px', borderRadius: '8px', flex: 1, border: '1px solid rgba(59, 130, 246, 0.4)', cursor: 'pointer', transition: 'all 0.2s ease', boxShadow: showCourseList ? '0 0 20px rgba(59, 130, 246, 0.3)' : 'none' }}
                >
                    <h3 style={{ margin: 0, color: '#3b82f6', fontSize: '2rem' }}>{stats.activeCourses}</h3>
                    <p style={{ margin: '5px 0 0 0', color: '#8b92a5' }}>Click to view active course catalog 📚</p>
                </div>

                <div style={{ background: 'var(--bg-glass)', padding: '20px', borderRadius: '8px', flex: 1, border: '1px solid rgba(255,255,255,0.05)' }}>
                    <h3 style={{ margin: 0, color: '#10b981', fontSize: '2rem' }}>{stats.completionRate}</h3>
                    <p style={{ margin: '5px 0 0 0', color: '#8b92a5' }}>Live Global Completion Rate 📈</p>
                </div>
            </div>

            {showStudentList && (
                <div style={{marginTop: '2rem', background: 'var(--bg-glass)', padding: '2rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', animation: 'fadeIn 0.3s ease'}}>
                    <h3 style={{color: 'var(--accent-cyan)', marginBottom: '1.5rem'}}>Student Enrollment Directory</h3>
                    {studentsWithCourses.length === 0 ? <p style={{color: 'var(--text-secondary)'}}>No users registered.</p> : (
                        <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                            {studentsWithCourses.map((st, idx) => (
                                <div key={idx} style={{display: 'flex', alignItems: 'flex-start', gap: '1.5rem', background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: '8px'}}>
                                    <img src={st.avatar} alt="avatar" style={{width: '50px', height: '50px', borderRadius: '50%', border: '2px solid var(--accent-violet)'}} />
                                    <div>
                                        <h4 style={{margin: '0 0 0.5rem 0', fontSize: '1.2rem', color: '#fff'}}>{st.name} <span style={{color: 'var(--text-secondary)', fontSize: '0.9rem', marginLeft: '10px'}}>({st.email})</span></h4>
                                        <div style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem'}}>
                                            {st.activeCourses.map((c, i) => (
                                                <span key={i} style={{background: 'rgba(0, 240, 255, 0.1)', color: 'var(--accent-cyan)', padding: '4px 10px', borderRadius: '20px', fontSize: '0.85rem', border: '1px solid var(--accent-cyan)'}}>
                                                    {c}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {showCourseList && (
                <div style={{marginTop: '2rem', background: 'var(--bg-glass)', padding: '2rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', animation: 'fadeIn 0.3s ease'}}>
                    <h3 style={{color: '#3b82f6', marginBottom: '1.5rem'}}>Available Active Courses</h3>
                    {systemCourses.length === 0 ? <p style={{color: 'var(--text-secondary)'}}>No courses loaded.</p> : (
                        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem'}}>
                            {systemCourses.map((course, idx) => (
                                <div key={idx} style={{background: 'rgba(59, 130, 246, 0.05)', padding: '1.5rem', borderRadius: '8px', border: '1px solid rgba(59, 130, 246, 0.2)'}}>
                                    <span style={{fontSize: '0.8rem', textTransform: 'uppercase', color: '#8b92a5', letterSpacing: '1px'}}>{course.category}</span>
                                    <h4 style={{margin: '0.5rem 0', fontSize: '1.1rem', color: '#fff'}}>{course.title}</h4>
                                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem'}}>
                                        <span style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>⏱ {course.duration}</span>
                                        <span style={{background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success-color)', fontSize: '0.8rem', padding: '3px 8px', borderRadius: '20px'}}>Active Format</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}
export default Overview;
