import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Hero from './components/hero/Hero';
import Features from './components/hero/Features';
import Footer from './components/hero/Footer';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/dashboard/Dashboard';
import Editor from './components/Editor';
import ForgotPassword from './components/ForgotPassword';
import Settings from './components/dashboard/Settings';
import ProjectSettings from './components/project/ProjectSettings';
import AssetLibrary from './components/AssetLibrary'; 
import GameSettings from './components/GameSettings';
import Templates from './components/Templates';
import Profile from './components/dashboard/Profile';
import Terms from "./components/hero/Terms";
import Privacy from "./components/hero/Privacy";
import ScrollToTop from './components/ScrollToTop';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

useEffect(() => {
  const getStoredUser = () => {
    const raw =
      localStorage.getItem('user') ||
      sessionStorage.getItem('user');

    if (!raw) return null;

    try {
      const parsedData = JSON.parse(raw);
      const now = Date.now();

      // Session expiry check
      if (parsedData.expiry && now > parsedData.expiry) {
        localStorage.removeItem('user');
        sessionStorage.removeItem('user');
        console.log("Session expired. Automatically logged out.");
        return null;
      }

      return parsedData.user || parsedData;
    } catch (error) {
      console.error("Error parsing stored user data", error);
      localStorage.removeItem('user');
      sessionStorage.removeItem('user');
      return null;
    }
  };

  const userData = getStoredUser();
  setUser(userData);

  setLoading(false);
}, []);

  if (loading) {
    return (
      <div className="h-screen bg-[#0a0a0b] flex items-center justify-center">
        <div className="text-blue-500 font-black text-2xl animate-pulse italic uppercase tracking-tighter">
          Visual<span className="text-white">Engine</span> Loading...
        </div>
      </div>
    );
  }

  return (
    <Router>
      <ScrollToTop />
      <div className={`min-h-screen bg-[#0a0a0b] text-white selection:bg-blue-500/30 overflow-x-hidden ${theme === 'light' ? 'light-theme' : ''}`}>
        <Navbar user={user} setUser={setUser} theme={theme} setTheme={setTheme} />

        <Routes>
          {/* 2. ROOT ROUTE REDIRECTION 
             If logged in, go to Assets. If not, show the Landing Page (Hero)
          */}
          <Route path="/" element={
            user ? <Navigate to="/dashboard" /> : (
              <>
                <Hero user={user} />
                <Features />
                <Footer />
              </>
            )
          } />

        <Route path="/terms" element={<Terms />} />
<Route path="/privacy" element={<Privacy />} />
          

          {/* Dashboard (Internal Projects) */}
          <Route 
            path="/dashboard" 
            element={user ? <Dashboard user={user} /> : <Navigate to="/login" />} 
          />
           {/* 3. ASSET LIBRARY ROUTE */}
          <Route 
            path="/assets" 
            element={user ? <AssetLibrary user={user} /> : <Navigate to="/login" />} 
          />


          <Route 
            path="/game-settings" 
            element={user ? <GameSettings user={user} /> : <Navigate to="/login" />} 
          />

          <Route 
  path="/templates" 
  element={user ? <Templates user={user} /> : <Navigate to="/login" />} 
/>

          <Route 
            path="/login" 
            element={user ? <Navigate to="/dashboard" /> : <Login setUser={setUser} />} 
          />
          
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          <Route 
            path="/project-settings/:id" 
            element={user ? <ProjectSettings user={user} /> : <Navigate to="/login" />} 
          />

          <Route 
            path="/editor/:projectId" 
            element={user ? <Editor user={user} /> : <Navigate to="/login" />} 
          />

          <Route 
            path="/settings" 
            element={<Settings user={user} setUser={setUser} />} 
          />

          <Route 
  path="/profile" 
  element={user ? <Profile user={user} setUser={setUser} /> : <Navigate to="/login" />} 
/>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;