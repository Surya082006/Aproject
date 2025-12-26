import React, { useState } from "react";
import SignIn from "./auth/SignIn";
import SignUp from "./auth/SignUp";

import UserApp from "./user/UserApp";       // <-- your user dashboard
import AdminApp from "./admin/AdminApp";   // <-- your admin dashboard

function App() {
  const [screen, setScreen] = useState("signin"); // signin | signup | dashboard
  const [currentUser, setCurrentUser] = useState(null);

  // When login/signup is successful → set user and open dashboard
  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setScreen("dashboard");
  };

  // Logout (from user/admin dashboards)
  const handleLogout = () => {
    setCurrentUser(null);
    setScreen("signin");
  };

  // ------------------------- AUTH SCREENS -------------------------
  if (screen === "signin") {
    return (
      <SignIn
        onGoToSignup={() => setScreen("signup")}
        onSuccess={handleLoginSuccess}
      />
    );
  }

  if (screen === "signup") {
    return (
      <SignUp
        onGoToSignin={() => setScreen("signin")}
        onSuccess={handleLoginSuccess} // optional: auto-login after signup
      />
    );
  }

  // ------------------------- DASHBOARD ROUTING -------------------------
  if (screen === "dashboard" && currentUser) {
    if (currentUser.role === "admin") {
      return <AdminApp user={currentUser} onLogout={handleLogout} />;
    } else {
      return <UserApp user={currentUser} onLogout={handleLogout} />;
    }
  }

  // Fallback
  return <h2>Loading...</h2>;
}

export default App;
