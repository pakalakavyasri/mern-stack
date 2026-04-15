import React, { useState } from 'react';
import './AdminPages.css';

const Alerts = () => {
    const [message, setMessage] = useState('');
    const [history, setHistory] = useState(() => JSON.parse(localStorage.getItem('notifications')) || []);

    const sendAlert = (e) => {
        e.preventDefault();
        if(!message.trim()) return;

        const newAlert = {
            id: Date.now(),
            msg: `🚨 ADMIN ALERT: ${message.trim()}`
        };

        const updatedHistory = [newAlert, ...history];
        localStorage.setItem('notifications', JSON.stringify(updatedHistory));
        setHistory(updatedHistory);
        setMessage('');

        // Trigger dynamic event listener on student end to pick it up live
        window.dispatchEvent(new Event("updateNotifications"));
        
        alert("Alert broadcasted to all students!");
    };

    const deleteAlert = (id) => {
        const updated = history.filter(alert => alert.id !== id);
        setHistory(updated);
        localStorage.setItem('notifications', JSON.stringify(updated));
        window.dispatchEvent(new Event("updateNotifications"));
    };

    return (
        <div className="admin-page">
            <div className="page-header">
                <h2>Broadcast Alerts</h2>
                <p style={{color: 'var(--text-secondary)'}}>Send notifications instantly to student dashboards</p>
            </div>

            <div style={{background: 'var(--bg-glass)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '2rem', borderRadius: '12px', marginBottom: '2rem'}}>
                <form onSubmit={sendAlert} style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                    <label style={{color: '#fff', fontWeight: 'bold'}}>Alert Message Payload:</label>
                    <textarea 
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type urgent announcement here..."
                        style={{
                            width: '100%', height: '120px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--accent-cyan)', 
                            color: '#fff', padding: '1rem', borderRadius: '8px', outline: 'none', resize: 'vertical'
                        }}
                    />
                    <button type="submit" style={{
                        background: 'rgba(239, 68, 68, 0.15)', color: 'var(--danger-color)', border: '1px solid var(--danger-color)',
                        padding: '1rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem',
                        alignSelf: 'flex-start', transition: 'all 0.2s ease'
                    }}>
                        📡 Broadcast System-Wide
                    </button>
                </form>
            </div>

            <h3>Alert Audit History</h3>
            <div style={{display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem'}}>
                {history.length === 0 ? <p style={{color: 'var(--text-secondary)'}}>No alerts distributed.</p> : history.map(alert => (
                    <div key={alert.id} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '8px'}}>
                        <span style={{color: '#fff'}}>{alert.msg}</span>
                        <button onClick={() => deleteAlert(alert.id)} style={{background: 'transparent', border: '1px solid var(--text-secondary)', color: 'var(--text-secondary)', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer'}}>Revoke</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Alerts;
