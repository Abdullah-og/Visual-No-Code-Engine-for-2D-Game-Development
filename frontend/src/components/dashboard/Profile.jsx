import React, { useState, useRef, useEffect } from 'react';
import Sidebar from '../Sidebar';
import { Camera, User, Mail, Shield, CheckCircle, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


const Profile = ({ user, setUser }) => {

    const navigate = useNavigate();
  const fileInputRef = useRef(null);
  
  // ✅ ADD THIS LINE HERE
  const [isUploading, setIsUploading] = useState(false); 
  const [avatarError, setAvatarError] = useState(false);
  
  const [success, setSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setAvatarError(false);
  }, [user?.avatar]);

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  setIsUploading(true);
  
  const formData = new FormData();
  formData.append('avatar', file);
  formData.append('userId', user.id); // Send the ID so the DB knows who to update

  try {
    const response = await fetch('http://localhost:4000/users/upload-avatar', {
      method: 'POST',
      body: formData, // No headers needed for FormData
    });

    const data = await response.json();

    if (response.ok) {
      // 1. Update the app state
      const updatedUser = { ...user, avatar: data.avatarUrl };
      setUser(updatedUser);
      
      // 2. Update storage so it stays when you refresh
      try {
        const raw = localStorage.getItem('user') || sessionStorage.getItem('user');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.user) {
            parsed.user = updatedUser;
            if (localStorage.getItem('user')) localStorage.setItem('user', JSON.stringify(parsed));
            if (sessionStorage.getItem('user')) sessionStorage.setItem('user', JSON.stringify(parsed));
          } else {
            if (localStorage.getItem('user')) localStorage.setItem('user', JSON.stringify(updatedUser));
            if (sessionStorage.getItem('user')) sessionStorage.setItem('user', JSON.stringify(updatedUser));
          }
        } else {
          localStorage.setItem('user', JSON.stringify(updatedUser));
        }
      } catch (err) {
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }
      
      setSuccess(true);
    }
  } catch (err) {
    console.error("Upload failed", err);
  } finally {
    setIsUploading(false);
  }
};
  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-57px)] md:h-[calc(100vh-69px)] bg-[#0b0f19] md:overflow-hidden font-sans">
      <Sidebar user={user} />
      
      <main className="flex-1 overflow-y-auto w-full relative p-4 sm:p-8 md:p-12 pb-24 md:pb-12">
        {/* Ambient Dark Neon Background */}
        <div className="fixed inset-0 md:left-[80px] md:w-[calc(100%-80px)] z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>
          <div className="absolute top-[10%] right-[10%] w-[1000px] h-[1000px] rounded-full bg-cyan-500/20 blur-[150px] animate-slow-spin"></div>
          <div className="absolute bottom-[-10%] left-[20%] w-[800px] h-[800px] rounded-full bg-purple-500/10 blur-[120px] animate-slow-spin" style={{ animationDirection: 'reverse' }}></div>
          <div className="absolute inset-0 bg-cyan-900/5 mix-blend-screen"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10 animate-fade-in-up">
          <header className="mb-8 sm:mb-10">
            <h1 className="text-3xl sm:text-4xl font-black uppercase italic tracking-tighter text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
              User <span className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">Identity</span>
            </h1>
            <p className="text-slate-400 font-bold mt-2 uppercase text-[10px] tracking-[0.2em] sm:tracking-[0.25em]">
              Manage your engine credentials and visual presence
            </p>
          </header>

          <div className="bg-[#121622]/80 backdrop-blur-md rounded-3xl sm:rounded-[2.5rem] shadow-2xl border border-[#1e2538] overflow-hidden">
            {/* Header / Banner */}
            <div className="h-24 sm:h-32 bg-gradient-to-r from-[#080b13] via-blue-900/40 to-cyan-900/40 relative border-b border-[#1e2538]" />

            <div className="px-5 sm:px-10 pb-8 sm:pb-10">
              {/* Profile Picture Section */}
              <div className="relative -mt-12 sm:-mt-16 mb-6 sm:mb-8 inline-block">
                <div 
                  onClick={handleImageClick}
                  className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl sm:rounded-[2rem] border-4 border-[#121622] bg-[#080b13] overflow-hidden cursor-pointer group relative shadow-[0_0_30px_rgba(34,211,238,0.2)] hover:shadow-[0_0_50px_rgba(34,211,238,0.4)] transition-shadow duration-500 flex items-center justify-center"
                >
                  {user?.avatar && !avatarError ? (
                    <img 
                      src={user.avatar} 
                      alt="Profile" 
                      referrerPolicy="no-referrer"
                      crossOrigin="anonymous"
                      onError={() => setAvatarError(true)}
                      className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-tr from-cyan-600 via-blue-700 to-indigo-900 flex items-center justify-center text-white text-4xl font-black select-none">
                      {(user?.fullName || user?.email || 'U').charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-[#080b13]/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                    <Camera className="text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" size={28} />
                  </div>
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  className="hidden" 
                  accept="image/*" 
                />
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">
                    <User size={12} className="text-blue-500" /> Full Name
                  </label>
                  <input 
                    type="text" 
                    readOnly // ✅ Changed from defaultValue to readOnly
                    value={user?.fullName || "Guest User"} 
                    className="w-full px-6 py-4 bg-[#080b13] border border-[#1e2538] rounded-2xl font-bold text-white cursor-not-allowed shadow-inner opacity-80"
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">
                    <Mail size={12} className="text-pink-500" /> Email Address
                  </label>
                  <input 
                    type="email" 
                    disabled 
                    defaultValue={user?.email} 
                    className="w-full px-6 py-4 bg-[#080b13] border border-[#1e2538] rounded-2xl font-bold text-white cursor-not-allowed shadow-inner opacity-80"
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">
                    <Shield size={12} className="text-cyan-400" /> Account Role
                  </label>
                  <div className="w-full px-6 py-4 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl font-black text-cyan-400 text-xs uppercase tracking-widest shadow-[inset_0_0_15px_rgba(34,211,238,0.1)]">
                    Senior Engine Architect
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-[#1e2538] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  {isUploading && (
                    <div className="flex items-center gap-2 text-cyan-400 font-bold text-[11px] uppercase tracking-widest animate-pulse drop-shadow-[0_0_5px_currentColor]">
                      <Loader2 size={16} className="animate-spin" /> Syncing with Database...
                    </div>
                  )}
                  {success && (
                    <div className="flex items-center gap-2 text-emerald-400 font-bold text-[11px] uppercase tracking-widest animate-in fade-in slide-in-from-bottom-2 drop-shadow-[0_0_5px_currentColor]">
                      <CheckCircle size={16} /> Identity Synchronized
                    </div>
                  )}
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">
                    Identity Management
                  </p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                    To update credentials, visit <span className="text-cyan-400 font-black cursor-pointer hover:underline hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all" onClick={() => navigate('/settings')}>Account Settings</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;