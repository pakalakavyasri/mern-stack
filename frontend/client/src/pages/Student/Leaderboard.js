import React, { useState, useEffect } from 'react';
import './Leaderboard.css';

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) setCurrentUser(JSON.parse(userStr));

    const computeLeaders = () => {
      const usersList = JSON.parse(localStorage.getItem('usersList')) || [];
      const students = usersList.filter(u => u.role === 'student');

      const progressTracker = JSON.parse(localStorage.getItem('userProgressTracker')) || {};

      const computedLeaders = students.map(student => {
        // Calculate XP from their physical isolation layer. 50 XP per completed topic
        let xp = 0;
        const myTrack = progressTracker[student.email] || {};
        
        Object.keys(myTrack).forEach(courseId => {
            xp += (myTrack[courseId].completedTopics?.length || 0) * 50;
        });

        const allScores = JSON.parse(localStorage.getItem('userQuizScores')) || {};
        const myScores = allScores[student.email] || {};
        Object.keys(myScores).forEach(courseId => {
            xp += (myScores[courseId] || 0) * 10; // For instance, 10 XP per percentage point
        });

        return {
          ...student,
          points: xp
        };
      }).sort((a, b) => b.points - a.points).map((l, idx) => ({...l, rank: idx + 1}));

      setLeaders(computedLeaders);
    };

    computeLeaders();
    window.addEventListener('progressUpdate', computeLeaders);
    return () => window.removeEventListener('progressUpdate', computeLeaders);
  }, []);

  return (
    <div className="leaderboard-page">
      <div className="leaderboard-header">
        <h2>Global Real-Time Leaderboard 🏆</h2>
        <p>Ranking live performance via completed subject thresholds!</p>
      </div>

      <div className="top-three-podium">
        {leaders.slice(0, 3).map((leader) => (
          <div key={leader.email} className={`podium-spot rank-${leader.rank}`}>
            <div className="avatar-wrapper">
              <img src={leader.avatar} alt={leader.name} />
              <div className="rank-badge">{leader.rank}</div>
            </div>
            <h4>{leader.name}</h4>
            <p className="points">{leader.points} pts</p>
          </div>
        ))}
      </div>

      <div className="leaderboard-list glass-card">
        {leaders.map((leader) => {
           const isMe = currentUser && currentUser.email === leader.email;
           return (
             <div key={leader.email} className={`leader-row ${isMe ? 'is-me' : ''}`}>
                <div className="leader-rank">#{leader.rank}</div>
                <div className="leader-avatar">
                   <img src={leader.avatar} alt={leader.name} />
                </div>
                <div className="leader-name">{leader.name} {isMe && "(You)"}</div>
                <div className="leader-points-badge">{leader.points} XP</div>
             </div>
           );
        })}
      </div>
    </div>
  );
};

export default Leaderboard;
