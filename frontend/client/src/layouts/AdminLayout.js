import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import './AdminLayout.css';

const AdminLayout = () => {
    const navigate = useNavigate();
    
    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        localStorage.removeItem('isLoggedIn');
        window.dispatchEvent(new Event('authChange'));
        navigate('/');
    };

    return (
        <div className="admin-layout">
            <header className="admin-horizontal-nav">
                <div className="admin-brand">
                    <span className="logo-icon">🎓</span> EduVerse
                </div>
                
                <div className="nav-links">
                    <NavLink to="/admin/overview" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
                        <span className="icon">📊</span> Overview
                    </NavLink>
                    <NavLink to="/admin/courses" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
                        <span className="icon">📚</span> Courses
                    </NavLink>
                    <NavLink to="/admin/students" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
                        <span className="icon">👥</span> Students
                    </NavLink>
                    <NavLink to="/admin/leaderboard" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
                        <span className="icon">🏆</span> Leaderboard
                    </NavLink>
                    <NavLink to="/admin/alerts" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
                        <span className="icon">🔔</span> Alerts
                    </NavLink>
                    <NavLink to="/admin/analytics" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
                        <span className="icon">📈</span> Analytics
                    </NavLink>
                    <NavLink to="/admin/settings" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
                        <span className="icon">⚙️</span> Settings
                    </NavLink>
                </div>
                
                <div className="nav-actions">
                    <div className="topbar-search">
                        <input type="text" placeholder="Search..." />
                    </div>
                    <div className="admin-avatar">A</div>
                    <button onClick={handleLogout} className="logout-btn">
                        <span className="icon">🚪</span> Logout
                    </button>
                </div>
            </header>
            <main className="admin-content">
                <div className="admin-page-content">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
