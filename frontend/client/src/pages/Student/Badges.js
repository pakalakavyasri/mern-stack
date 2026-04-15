import React from 'react';
import './Badges.css';

const MOCK_BADGES = [
  { id: 1, title: "Speed Demon", desc: "Finished 3 modules in one hour", icon: "🚀", unlocked: true },
  { id: 2, title: "Early Bird", desc: "Completed a lesson before 7 AM", icon: "🌅", unlocked: true },
  { id: 3, title: "Perfect Score", desc: "Got 100% on any module quiz", icon: "💯", unlocked: true },
  { id: 4, title: "Scholar", desc: "Logged in for 7 days straight", icon: "🎓", unlocked: true },
  { id: 5, title: "Night Owl", desc: "Studied after midnight", icon: "🦉", unlocked: false },
  { id: 6, title: "Code Ninja", desc: "Completed all coding challenges", icon: "🥷", unlocked: false },
  { id: 7, title: "Social Butterfly", desc: "Helped 5 people in the forum", icon: "🦋", unlocked: false },
  { id: 8, title: "Mastermind", desc: "Finish the entire React Masterclass", icon: "🧠", unlocked: false },
];

const Badges = () => {
  const unlockedCount = MOCK_BADGES.filter(b => b.unlocked).length;

  return (
    <div className="badges-page">
      <div className="badges-header">
        <h2>Your Badges & Achievements 🎖️</h2>
        <p>You have unlocked {unlockedCount} out of {MOCK_BADGES.length} total badges.</p>
        
        <div className="collection-progress">
           <div className="collection-fill" style={{width: `${(unlockedCount/MOCK_BADGES.length)*100}%`}}></div>
        </div>
      </div>

      <div className="badges-grid">
        {MOCK_BADGES.map(badge => (
           <div key={badge.id} className={`badge-card glass-card ${badge.unlocked ? 'unlocked' : 'locked'}`}>
              <div className="badge-icon-wrapper">
                 <div className="badge-icon">{badge.icon}</div>
              </div>
              <h4>{badge.title}</h4>
              <p>{badge.desc}</p>
              {badge.unlocked && <div className="unlocked-stamp">Unlocked</div>}
           </div>
        ))}
      </div>
    </div>
  );
};

export default Badges;
