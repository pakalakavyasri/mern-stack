import React, { useState, useEffect } from 'react';
import './AdminPages.css';

const ManageStudents = () => {
    const [students, setStudents] = useState([]);

    const fetchStudents = () => {
        const usersList = JSON.parse(localStorage.getItem('usersList')) || [];
        const studentUsers = usersList.filter(user => user.role === 'student');
        setStudents(studentUsers);
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    const deleteStudent = (email) => {
        if(window.confirm('Are you sure you want to remove this student?')) {
            let usersList = JSON.parse(localStorage.getItem('usersList')) || [];
            usersList = usersList.filter(user => !(user.email === email && user.role === 'student'));
            localStorage.setItem('usersList', JSON.stringify(usersList));
            fetchStudents();
        }
    };

    return (
        <div className="admin-page">
            <div className="page-header">
                <h2>Manage Registered Students</h2>
            </div>
            {students.length === 0 ? <p style={{color: 'var(--text-secondary)'}}>No students have registered yet.</p> : (
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Student Name</th>
                            <th>Email Address</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((student, idx) => (
                            <tr key={idx}>
                                <td style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                                    <img src={student.avatar} alt="avatar" style={{width: '30px', height: '30px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)'}}/>
                                    {student.name}
                                </td>
                                <td>{student.email}</td>
                                <td>
                                    <span className="status-badge active" style={{background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success-color)', padding: '4px 8px', borderRadius: '4px'}}>Active</span>
                                </td>
                                <td>
                                    <button className="action-btn delete" onClick={() => deleteStudent(student.email)} style={{background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger-color)', border: '1px solid var(--danger-color)', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer'}}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default ManageStudents;
