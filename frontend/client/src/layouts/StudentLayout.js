import React, { useMemo } from 'react';
import Navbar from '../components/Navbar/Navbar';
import { Outlet } from 'react-router-dom';
import './StudentLayout.css';

const StudentLayout = () => {
  // Generate random drifting dust particles for a subtle sci-fi effect
  const dustParticles = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDuration: `${Math.random() * 15 + 15}s`,
      animationDelay: `-${Math.random() * 10}s`,
      opacity: Math.random() * 0.4 + 0.1
    }));
  }, []);

  return (
    <div className="student-layout">
        {/* Anti-Gravity Ambient Particles and Glows */}
        <div className="particles-container">
           <div className="glow-orb orb-1"></div>
           <div className="glow-orb orb-2"></div>
           <div className="glow-orb orb-3"></div>
           
           {dustParticles.map(p => (
              <div 
                key={p.id} 
                className="dust-particle" 
                style={{
                  left: p.left,
                  top: p.top,
                  animationDuration: p.animationDuration,
                  animationDelay: p.animationDelay,
                  opacity: p.opacity
                }}
              ></div>
           ))}
        </div>

        <Navbar />
        <main className="main-content">
            <Outlet />
        </main>
    </div>
  );
};

export default StudentLayout;
