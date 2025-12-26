// src/user/UserApp.jsx
import React, { useState } from "react";
import UserDashboard from "./UserDashboard";
import UserProjects from "./UserProjects";
import UserPerformance from "./UserPerformance";
import UserReminders from "./UserReminders";
import UserWorkLogs from "./UserWorkLogs";   // ✅ real component
import Settings from "../settings";

const UserApp = ({ onLogout }) => {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const goHome = () => setCurrentPage("dashboard");

  const handleLogout = () => {
    if (onLogout) onLogout();
    else console.log("User logout clicked");
  };

  const userName = "Nikhil";
  const userUniversity = "KL University";

  return (
    <>
      {/* DASHBOARD */}
      {currentPage === "dashboard" && (
        <UserDashboard
          userName={userName}
          userUniversity={userUniversity}
          onHomeClick={goHome}
          onLogout={handleLogout}
          onSettingsClick={() => setCurrentPage("settings")}
          onProjectsClick={() => setCurrentPage("projects")}
          onPerformanceClick={() => setCurrentPage("performance")}
          onWorkLogsClick={() => setCurrentPage("worklogs")}
          onRemindersClick={() => setCurrentPage("reminders")}
        />
      )}

      {/* PROJECTS */}
      {currentPage === "projects" && (
        <UserProjects
          onHomeClick={goHome}
          onLogout={handleLogout}
          onSettingsClick={() => setCurrentPage("settings")}
        />
      )}

      {/* PERFORMANCE */}
      {currentPage === "performance" && (
        <UserPerformance
          onHomeClick={goHome}
          onLogout={handleLogout}
          onSettingsClick={() => setCurrentPage("settings")}
          userName={userName}
          userUniversity={userUniversity}
        />
      )}

      {/* WORKLOGS */}
      {currentPage === "worklogs" && (
        <UserWorkLogs
          onHomeClick={goHome}
          onLogout={handleLogout}
          onSettingsClick={() => setCurrentPage("settings")}
          userName={userName}
          userUniversity={userUniversity}
        />
      )}

      {/* REMINDERS */}
      {currentPage === "reminders" && (
        <UserReminders
          onHomeClick={goHome}
          onLogout={handleLogout}
          onSettingsClick={() => setCurrentPage("settings")}
          userName={userName}
          userUniversity={userUniversity}
        />
      )}

      {/* SETTINGS */}
      {currentPage === "settings" && (
        <Settings onHomeClick={goHome} onLogout={handleLogout} />
      )}
    </>
  );
};

export default UserApp;
