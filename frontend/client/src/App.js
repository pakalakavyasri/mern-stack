import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import ProtectedRoute from "./ProtectedRoute";

// Auth Components
import Landing from "./pages/Auth/Landing";
import StudentLogin from "./pages/Auth/StudentLogin";
import StudentRegister from "./pages/Auth/StudentRegister";
import AdminLogin from "./pages/Auth/AdminLogin";
import AdminRegister from "./pages/Auth/AdminRegister";

// Layouts
import StudentLayout from "./layouts/StudentLayout";
import AdminLayout from "./layouts/AdminLayout";

// Student components
import Dashboard from "./Dashboard/Dashboard";
import CourseList from "./Courses/CourseList";
import CourseViewer from "./Courses/CourseViewer";
import Progress from "./Progress/Progress";
import Chatbot from "./Chatbot/Chatbot";
import Profile from "./pages/Profile/Profile";
import Leaderboard from "./pages/Student/Leaderboard";
import Badges from "./pages/Student/Badges";

// Admin components imported dynamically 
import Overview from "./pages/Admin/Overview";
import ManageCourses from "./pages/Admin/ManageCourses";
import ManageStudents from "./pages/Admin/ManageStudents";
import Analytics from "./pages/Admin/Analytics";
import Alerts from "./pages/Admin/Alerts";
import Settings from "./pages/Admin/Settings";
import PlaceholderAdminPage from "./pages/Admin/PlaceholderAdminPage";

function AppContent() {
  return (
    <div className="app-container">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/student/login" element={<StudentLogin />} />
          <Route path="/student/register" element={<StudentRegister />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/register" element={<AdminRegister />} />
          
          <Route path="/student" element={<ProtectedRoute><StudentLayout /></ProtectedRoute>}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="courses" element={<CourseList />} />
              <Route path="course/:courseId" element={<CourseViewer />} />
              <Route path="progress" element={<Progress />} />
              <Route path="chatbot" element={<Chatbot />} />
              <Route path="profile" element={<Profile />} />
              <Route path="leaderboard" element={<Leaderboard />} />
              <Route path="badges" element={<Badges />} />
          </Route>

          <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
              <Route path="overview" element={<Overview />} />
              <Route path="courses" element={<ManageCourses />} />
              <Route path="students" element={<ManageStudents />} />
              <Route path="leaderboard" element={<Leaderboard />} />
              <Route path="alerts" element={<Alerts />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;