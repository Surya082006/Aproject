import React, { useState } from "react";
import AdminDashboard from "./AdminDashboard";
import AdminPerformance from "./AdminPerformance";
import AdminWorkLogs from "./AdminWorkLogs";
import AdminProjects from "./AdminProjects";
import Settings from "../settings"; // shared settings

const AdminApp = ({ onLogout }) => {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const goHome = () => setCurrentPage("dashboard");

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      console.log("Admin logout clicked");
    }
  };

  return (
    <>
      {/* DASHBOARD */}
      {currentPage === "dashboard" && (
        <AdminDashboard
          onPerformanceClick={() => setCurrentPage("performance")}
          onSettingsClick={() => setCurrentPage("settings")}
          onWorkLogsClick={() => setCurrentPage("worklogs")}
          onProjectsClick={() => setCurrentPage("projects")}
          onHomeClick={goHome}
          onLogout={handleLogout}
          userName="Mentor"
          userUniversity="KL University"
        />
      )}

      {/* PERFORMANCE */}
      {currentPage === "performance" && (
        <AdminPerformance
          onHomeClick={goHome}
          onLogout={handleLogout}
          onSettingsClick={() => setCurrentPage("settings")}
        />
      )}

      {/* WORK LOGS */}
      {currentPage === "worklogs" && (
        <AdminWorkLogs
          onHomeClick={goHome}
          onLogout={handleLogout}
          onSettingsClick={() => setCurrentPage("settings")}
        />
      )}

      {/* PROJECTS */}
      {currentPage === "projects" && (
        <AdminProjects
          onHomeClick={goHome}
          onLogout={handleLogout}
          onSettingsClick={() => setCurrentPage("settings")}
        />
      )}

      {/* SHARED SETTINGS */}
      {currentPage === "settings" && (
        <Settings
          onHomeClick={goHome}
          onLogout={handleLogout}
        />
      )}
    </>
  );
};

export default AdminApp;
