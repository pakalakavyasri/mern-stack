import React, { useState, useEffect } from 'react';
import './AdminPages.css';
import { MOCK_COURSES } from '../../data/courses';

const ManageCourses = () => {
    const [courses, setCourses] = useState([]);
    const [enrolledStudents, setEnrolledStudents] = useState([]);
    const [globalEnrolledCourseIds, setGlobalEnrolledCourseIds] = useState([]);

    useEffect(() => {
        // Load the system's courses from localStorage, fallback to MOCK
        let savedCourses = JSON.parse(localStorage.getItem('systemCourses')) || MOCK_COURSES;
        
        // Auto-merge any new mock courses that are not in systemCourses
        const savedIds = savedCourses.map(c => c.id);
        const newMocks = MOCK_COURSES.filter(c => !savedIds.includes(c.id));
        if (newMocks.length > 0) {
            savedCourses = [...savedCourses, ...newMocks];
            localStorage.setItem('systemCourses', JSON.stringify(savedCourses));
        }
        
        setCourses(savedCourses);

        // Load the local database context
        const usersList = JSON.parse(localStorage.getItem('usersList')) || [];
        const students = usersList.filter(user => user.role === 'student');
        setEnrolledStudents(students);

        // Local dictionary mapping
        const userEnrollments = JSON.parse(localStorage.getItem('userEnrollments')) || {};
        
        // Convert dictionary into array of IDs for quick lookups
        const allEnrolledIds = [];
        Object.values(userEnrollments).forEach(courseList => {
            if (Array.isArray(courseList)) {
                courseList.forEach(c => {
                    if (c && c.id) allEnrolledIds.push(c.id);
                });
            }
        });
        setGlobalEnrolledCourseIds([...new Set(allEnrolledIds)]);
    }, []);

    const deleteCourse = (id) => {
        if(window.confirm('Are you sure you want to delete this course from the catalog?')) {
            const updatedCourses = courses.filter(course => course.id !== id);
            setCourses(updatedCourses);
            localStorage.setItem('systemCourses', JSON.stringify(updatedCourses));
        }
    };

    return (
        <div className="admin-page">
            <div className="page-header">
                <h2>Manage Course Catalog</h2>
                <button className="add-btn" style={{background: 'var(--accent-cyan)', color: '#000', fontWeight: 'bold'}}>+ Add New Course</button>
            </div>
            
            {courses.length === 0 ? <p style={{color: 'var(--text-secondary)'}}>No courses available in catalog.</p> : (
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Course Title</th>
                            <th>Category</th>
                            <th>Duration</th>
                            <th>Enrolled Students</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {courses.map(course => {
                            const isEnrolled = globalEnrolledCourseIds.includes(course.id);
                            
                            // Get precise list of students who enrolled in this exact course
                            const userEnrollments = JSON.parse(localStorage.getItem('userEnrollments')) || {};
                            const preciseStudents = enrolledStudents.filter(student => {
                                const stCourses = userEnrollments[student.email];
                                const safeCourses = Array.isArray(stCourses) ? stCourses : [];
                                return safeCourses.some(c => c && c.id === course.id);
                            });
                            
                            return (
                                <tr key={course.id}>
                                    <td style={{fontWeight: '600', color: 'var(--accent-cyan)'}}>{course.title}</td>
                                    <td>{course.category}</td>
                                    <td>{course.duration}</td>
                                    <td>
                                        {isEnrolled && preciseStudents.length > 0 ? (
                                            <div style={{display: 'flex', flexDirection: 'column', gap: '5px'}}>
                                                {preciseStudents.map((student, idx) => (
                                                    <span key={idx} className="status-badge" style={{background: 'rgba(138, 43, 226, 0.15)', color: 'var(--accent-violet)', padding: '4px 8px', borderRadius: '4px', border: '1px solid var(--accent-violet)', fontSize: '0.8rem'}}>
                                                        🎓 {student.name}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <span style={{color: 'var(--text-secondary)', fontStyle: 'italic', fontSize: '0.9rem'}}>No enrollments yet</span>
                                        )}
                                    </td>
                                    <td>
                                        <button className="action-btn edit" style={{marginRight: '10px'}}>Edit</button>
                                        <button className="action-btn delete" onClick={() => deleteCourse(course.id)} style={{background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger-color)', border: '1px solid var(--danger-color)'}}>Delete</button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default ManageCourses;
