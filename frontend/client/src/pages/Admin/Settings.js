import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminPages.css';

const Settings = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        if(window.confirm('Terminate admin session?')) {
            localStorage.removeItem('user');
            localStorage.removeItem('token');
            localStorage.removeItem('isLoggedIn');
            window.dispatchEvent(new Event('authChange'));
            navigate('/');
        }
    };

    return (
        <div className="admin-page">
            <div className="page-header">
                <h2>Administration Settings</h2>
                <p style={{color: 'var(--text-secondary)'}}>System parameters and security.</p>
            </div>

            <div style={{display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1fr)', gap: '2rem'}}>
                <div style={{background: 'var(--bg-glass)', padding: '2rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)'}}>
                    <h3 style={{color: 'var(--accent-cyan)', marginBottom: '1rem'}}>Security & Authentication</h3>
                    <p style={{color: 'var(--text-secondary)', marginBottom: '2rem'}}>End your current cryptographic session and disconnect from the administration network.</p>
                    
                    <button onClick={handleLogout} style={{
                        width: '100%',
                        background: 'var(--danger-color)', 
                        color: '#000', 
                        border: 'none',
                        padding: '1rem', 
                        borderRadius: '8px', 
                        cursor: 'pointer', 
                        fontWeight: 'bold', 
                        fontSize: '1.1rem',
                        boxShadow: '0 0 15px rgba(239, 68, 68, 0.4)'
                    }}>
                        🚪 Terminate Admin Session (Log Out)
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Settings;
