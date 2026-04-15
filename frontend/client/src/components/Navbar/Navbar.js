import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaHome, FaBook, FaChartLine, FaRobot, FaBell, FaSignOutAlt, FaUser, FaTrophy, FaMedal } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [user, setUser] = useState(null);
  
  const navigate = useNavigate();

  useEffect(() => {
    const defaultNotifs = [
      { id: 1, msg: "Complete React Basics! Only a little amount of time left." },
      { id: 2, msg: "New courses have been added to the catalog!" }
    ];

    const loadData = () => {
      const storedNotifs = JSON.parse(localStorage.getItem("notifications")) || defaultNotifs;
      setNotifications(storedNotifs);
      if (!localStorage.getItem("notifications")) {
        localStorage.setItem("notifications", JSON.stringify(defaultNotifs));
      }
      
      const storedUser = JSON.parse(localStorage.getItem("user"));
      setUser(storedUser);
    };

    loadData();

    const intervalId = setInterval(loadData, 5000);

    window.addEventListener("updateNotifications", loadData);
    window.addEventListener("authChange", loadData);
    window.addEventListener("storage", loadData);
    return () => {
      clearInterval(intervalId);
      window.removeEventListener("updateNotifications", loadData);
      window.removeEventListener("authChange", loadData);
      window.removeEventListener("storage", loadData);
    };
  }, []);

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
    setShowProfileMenu(false);
  };
  
  const toggleProfile = () => {
    setShowProfileMenu(!showProfileMenu);
    setShowNotifications(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h2 className="logo">EduTrack <span className="dot">.</span></h2>

        <div className="nav-links">
          <NavLink to="/student/dashboard" className="nav-item" activeclassname="active">
            <FaHome /> <span>Dashboard</span>
          </NavLink>

          <NavLink to="/student/courses" className="nav-item" activeclassname="active">
            <FaBook /> <span>Courses</span>
          </NavLink>

          <NavLink to="/student/progress" className="nav-item" activeclassname="active">
            <FaChartLine /> <span>Progress</span>
          </NavLink>

          <NavLink to="/student/chatbot" className="nav-item" activeclassname="active">
            <FaRobot /> <span>Chatbot</span>
          </NavLink>

          <NavLink to="/student/leaderboard" className="nav-item" activeclassname="active">
            <FaTrophy /> <span>Leaderboard</span>
          </NavLink>

          <NavLink to="/student/badges" className="nav-item" activeclassname="active">
            <FaMedal /> <span>Badges</span>
          </NavLink>
        </div>

        <div className="nav-actions">
          <div className="notification-wrapper">
            <button className="icon-btn" onClick={toggleNotifications}>
              <FaBell />
              {notifications.length > 0 && <span className="badge">{notifications.length}</span>}
            </button>
            
            {showNotifications && (
              <div className="notifications-dropdown glass-card">
                <h3>Notifications</h3>
                {notifications.length === 0 ? (
                  <p className="no-notif">No new notifications</p>
                ) : (
                  <ul>
                    {notifications.map((notif) => (
                      <li key={notif.id} className="notif-item">
                        <div className="notif-dot"></div>
                        <p>{notif.msg}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
          
          <div className="profile-wrapper">
            <div className="user-avatar" onClick={toggleProfile}>
              <img src={user?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=kavya"} alt="User Avatar" />
            </div>
            
            {showProfileMenu && user && (
              <div className="profile-dropdown glass-card">
                <div className="profile-header">
                  <h4>{user.name}</h4>
                  <p>{user.email}</p>
                </div>
                <div className="profile-actions">
                  <button onClick={() => { navigate("/student/profile"); setShowProfileMenu(false); }} className="dropdown-action-btn" style={{marginBottom: '0.5rem'}}>
                    <FaUser /> My Profile
                  </button>
                  <button onClick={handleLogout} className="logout-btn">
                    <FaSignOutAlt /> Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;