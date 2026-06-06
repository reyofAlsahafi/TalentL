import { useState } from "react";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import HRApp from "./pages/HRApp";
import ApplicantApp from "./pages/ApplicantApp";
export default function App() {
  const [view, setView] = useState("landing");
  const [user, setUser] = useState(null);

  const handleAuth = (data) => {
    setUser(data);
    setView(data.role === "hr" ? "hr" : "user");
  };

  const handleLogout = () => {
    setUser(null);
    setView("landing");
  };

  return (
    <>
      {view === "landing" && (
        <LandingPage
          onOpenLogin={() => setView("login")}
          onOpenSignup={() => setView("login")}
        />
      )}

      {view === "login" && (
        <LoginPage
          onBack={() => setView("landing")}
          onLogin={handleAuth}
        />
      )}

      {view === "hr" && (
        <HRApp user={user} onLogout={handleLogout} />
      )}

       {view === "user" && user && (
        <ApplicantApp user={user} onLogout={handleLogout} />
      )}
    </>
  );
}