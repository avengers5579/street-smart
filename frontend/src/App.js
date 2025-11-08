import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import "@/App.css";
import LoginPage from "@/pages/LoginPage";
import HomePage from "@/pages/HomePage";
import ChatbotPage from "@/pages/ChatbotPage";
import FineChecker from "@/pages/FineChecker";
import ComplaintGenerator from "@/pages/ComplaintGenerator";
import GlossaryPage from "@/pages/GlossaryPage";
import AboutPage from "@/pages/AboutPage";
import SettingsPage from "@/pages/SettingsPage";
import Navbar from "@/components/Navbar";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in (from localStorage)
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="text-teal-400 text-xl animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="App">
      <BrowserRouter>
        {user && <Navbar onLogout={handleLogout} />}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
        />
        <Routes>
          <Route
            path="/login"
            element={!user ? <LoginPage onLogin={handleLogin} /> : <Navigate to="/home" />}
          />
          <Route
            path="/home"
            element={user ? <HomePage user={user} /> : <Navigate to="/login" />}
          />
          <Route
            path="/chatbot"
            element={user ? <ChatbotPage user={user} /> : <Navigate to="/login" />}
          />
          <Route
            path="/fine-checker"
            element={user ? <FineChecker user={user} /> : <Navigate to="/login" />}
          />
          <Route
            path="/complaint"
            element={user ? <ComplaintGenerator user={user} /> : <Navigate to="/login" />}
          />
          <Route
            path="/glossary"
            element={user ? <GlossaryPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/about"
            element={user ? <AboutPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/settings"
            element={user ? <SettingsPage user={user} onLogout={handleLogout} /> : <Navigate to="/login" />}
          />
          <Route path="/" element={<Navigate to={user ? "/home" : "/login"} />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;