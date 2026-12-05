import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { User, Settings, LogOut, ChevronDown, Home, Sun, Moon } from 'lucide-react';

const Navbar = ({ user, setUser, theme = 'dark', setTheme }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthPage = ['/login', '/register'].includes(location.pathname);

  useEffect(() => {
    setAvatarError(false);
  }, [user?.avatar]);

  const handleAvatarError = () => {
    setAvatarError(true);
    if (user?.avatar && user.avatar.includes('/uploads/avatars/')) {
      const cleanedUser = { ...user, avatar: null };
      if (setUser) setUser(cleanedUser);
      try {
        [localStorage, sessionStorage].forEach((storage) => {
          const raw = storage.getItem('user');
          if (!raw) return;
          const parsed = JSON.parse(raw);
          if (parsed && parsed.user) {
            parsed.user = { ...parsed.user, avatar: null };
            storage.setItem('user', JSON.stringify(parsed));
          } else {
            storage.setItem('user', JSON.stringify(cleanedUser));
          }
        });
      } catch (e) {}
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    [localStorage, sessionStorage].forEach((storage) => {
      storage.removeItem('user');
      storage.removeItem('token');
    });
    setUser(null);
    setShowDropdown(false);
    navigate('/login');
  };

  return (
    <nav className="relative flex items-center justify-between px-4 sm:px-6 md:px-12 py-2.5 sm:py-3 bg-gradient-to-r from-[#111422] to-[#080b13] border-b border-[#1e2538] sticky top-0 z-50 shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
      
      {/* Texture Overlay to match Sidebar */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none mix-blend-screen"></div>
      
      {/* Logo Section */}
      <Link to="/" className="relative z-10 flex items-center gap-2 min-w-0">
        <div className="w-9 h-9 sm:w-11 sm:h-11 shrink-0">
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <defs>
              <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#9333EA" />
              </linearGradient>
              <linearGradient id="logoAccent" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#60A5FA" />
                <stop offset="100%" stopColor="#C084FC" />
              </linearGradient>
              <radialGradient id="logoGlow">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="45" fill="url(#logoGlow)" />
            <rect x="20" y="35" width="60" height="35" rx="8" fill="url(#logoGradient)" />
            <ellipse cx="23" cy="70" rx="8" ry="6" fill="url(#logoGradient)" />
            <ellipse cx="77" cy="70" rx="8" ry="6" fill="url(#logoGradient)" />
            <rect x="30" y="48" width="4" height="12" rx="1" fill="#0F172A" />
            <rect x="27" y="51" width="10" height="4" rx="1" fill="#0F172A" />
            <circle cx="64" cy="50" r="3.5" fill="#0F172A" />
            <circle cx="72" cy="50" r="3.5" fill="#0F172A" />
            <circle cx="68" cy="44" r="3.5" fill="#0F172A" />
            <circle cx="68" cy="56" r="3.5" fill="#0F172A" />
            <path
              d="M 48 42 L 52 50 L 49 50 L 51 58 L 47 50 L 50 50 Z"
              fill="url(#logoAccent)"
            />
            <rect x="43" y="30" width="4" height="4" rx="1" fill="url(#logoAccent)" opacity="0.9" />
            <rect x="48" y="30" width="4" height="4" rx="1" fill="url(#logoAccent)" opacity="0.9" />
            <rect x="53" y="30" width="4" height="4" rx="1" fill="url(#logoAccent)" opacity="0.9" />
            <circle cx="35" cy="42" r="1.5" fill="url(#logoAccent)" opacity="0.7" />
            <circle cx="65" cy="42" r="1.5" fill="url(#logoAccent)" opacity="0.7" />
          </svg>
        </div>
        <span className="font-black text-white text-lg sm:text-2xl tracking-tight drop-shadow-[0_2px_10px_rgba(255,255,255,0.1)] truncate">Visual Engine</span>
      </Link>

      {/* Right Section */}
      <div className="relative z-10 flex items-center gap-2 sm:gap-4 shrink-0">
        
        {/* Theme Toggle Button */}
        {setTheme && (
          <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#151a23] border border-[#1e2538] hover:border-cyan-500/50 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-colors preserve-colors shadow-inner"
            title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        )}

        {user ? (
          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-2 bg-[#151a23] p-1 pr-3 rounded-full border border-[#1e2538] hover:border-cyan-500/30 transition-all active:scale-95 shadow-inner cursor-pointer"
            >
              {user.avatar && !avatarError ? (
                <img 
                  src={user.avatar} 
                  alt="Profile" 
                  referrerPolicy="no-referrer"
                  crossOrigin="anonymous"
                  onError={handleAvatarError}
                  className="w-7 h-7 rounded-full border-2 border-cyan-500/50 shadow-sm object-cover shrink-0"
                />
              ) : (
                <div className="w-7 h-7 rounded-full border-2 border-cyan-500/50 bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white text-[11px] font-black shadow-sm shrink-0 uppercase select-none">
                  {(user.fullName || user.email || 'U').charAt(0).toUpperCase()}
                </div>
              )}
              <span className="text-[10px] font-black uppercase tracking-widest text-cyan-400 hidden sm:block">
                {user.fullName ? user.fullName.split(' ')[0] : user.email.split('@')[0]}
              </span>
              <ChevronDown size={14} className={`text-slate-500 transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
            </button>

            {showDropdown && (
              <div className="absolute right-0 mt-3 w-52 bg-[#111422] border border-[#1e2538] rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl animate-in fade-in zoom-in duration-200">
                <div className="px-4 py-3 border-b border-white/5 bg-[#151a23]/50">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Account</p>
                  <p className="text-xs font-bold text-white truncate">{user.email}</p>
                </div>

                <div className="p-1">
                  <Link 
                    to="/settings" 
                    onClick={() => setShowDropdown(false)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-slate-300 hover:bg-cyan-500/10 hover:text-cyan-400 transition-all group"
                  >
                    <Settings size={16} className="group-hover:rotate-45 transition-transform" />
                    <span className="text-xs font-bold uppercase tracking-wider">Manage Account</span>
                  </Link>
                  
                  <Link 
                    to="/profile" 
                    onClick={() => setShowDropdown(false)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-slate-300 hover:bg-white/5 transition-all"
                  >
                    <User size={16} />
                    <span className="text-xs font-bold uppercase tracking-wider">My Profile</span>
                  </Link>

                  <div className="h-px bg-white/5 my-1 mx-2" />

                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-500 transition-all"
                  >
                    <LogOut size={16} />
                    <span className="text-xs font-bold uppercase tracking-wider">Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2 sm:gap-3">
            <Link to="/login" className="text-[11px] sm:text-[12px] font-bold uppercase text-cyan-400 hover:text-cyan-300 transition-colors tracking-widest px-1.5 py-1">
              LOGIN
            </Link>
            <Link to="/register" className="bg-gradient-to-r from-cyan-400 to-blue-600 px-3 py-1.5 sm:px-4 sm:py-2 rounded-md text-[10px] sm:text-[12px] font-bold uppercase text-white shadow-[0_0_15px_rgba(34,211,238,0.2)] hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transform transition-all active:scale-95 whitespace-nowrap">
              GET STARTED
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;