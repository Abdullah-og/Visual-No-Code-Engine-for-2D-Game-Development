import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Home, Eye, EyeOff } from 'lucide-react';

const Login = ({ setUser }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  // State for Remember Me toggle
  const [rememberMe, setRememberMe] = useState(false);

 const saveUserWithExpiry = (userData) => {
  const now = new Date();

  // 24 hours if checked, else 1 hour
  const timeToLive = rememberMe ? 86400000 : 3600000;

  const sessionData = {
    user: userData,
    expiry: now.getTime() + timeToLive,
  };

  // 🔥 FIX: use correct storage based on Remember Me
  const storage = rememberMe ? localStorage : sessionStorage;

  storage.setItem('user', JSON.stringify(sessionData));
};

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) return alert("Fill in all fields!");
    setLoading(true);
    try {
      const res = await fetch('http://localhost:4000/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      
      setUser(data.user);
      // Updated: Store with expiry logic
      saveUserWithExpiry(data.user);
      
      navigate('/dashboard');
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.open('http://localhost:4000/auth/google?prompt=select_account', '_blank', 'width=500,height=600');
    const handler = (e) => {
      if (e.origin !== 'http://localhost:4000') return;
      window.removeEventListener('message', handler);
      const { user, error } = e.data || {};
      if (user) {
        setUser(user); 
        saveUserWithExpiry(user);
        navigate('/dashboard');
      } else if (error) {
        alert('Google Login Error: ' + error);
      }
    };
    window.addEventListener('message', handler);
  };

  const handleDiscordLogin = () => {
    window.open('http://localhost:4000/auth/discord', '_blank', 'width=500,height=600');
    const handler = (e) => {
      if (e.origin !== 'http://localhost:4000') return;
      window.removeEventListener('message', handler);
      const { user, error } = e.data || {};
      if (user) {
        setUser(user); 
        saveUserWithExpiry(user);
        navigate('/dashboard');
      } else if (error) {
        alert('Discord Login Error: ' + error);
      }
    };
    window.addEventListener('message', handler);
  };

  const handleGitHubLogin = () => {
    window.open('http://localhost:4000/auth/github?prompt=login', '_blank', 'width=500,height=600');
    const handler = (e) => {
      if (e.origin !== 'http://localhost:4000') return;
      window.removeEventListener('message', handler);
      const { user, error } = e.data || {};
      if (user) {
        setUser(user); 
        saveUserWithExpiry(user);
        navigate('/dashboard');
      } else if (error) {
        alert('GitHub Login Error: ' + error);
      }
    };
    window.addEventListener('message', handler);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#0b0f19] flex flex-col items-center justify-center p-4 py-8 relative overflow-hidden font-sans">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-[80%] -translate-y-1/2 w-[500px] h-[500px] bg-cyan-400/30 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-[20%] -translate-y-1/2 w-[500px] h-[500px] bg-pink-500/30 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Main Login Card */}
      <div className="relative z-10 w-full max-w-[400px] bg-[#11141e] border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl transition-all duration-300">
        
        <h1 className="text-white text-3xl leading-tight font-black tracking-tight mb-1">Welcome Back</h1>
        <p className="text-slate-400 text-xs mb-6">Sign in to access your workstation</p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1.5">Email Address</label>
            <div className="relative flex items-center bg-[#151a23] border border-slate-700/50 rounded-lg focus-within:border-cyan-500/50 transition-all">
              <Mail className="w-4 h-4 text-slate-500 absolute left-4 pointer-events-none" />
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" className="w-full bg-transparent text-white text-sm px-4 py-3 pl-11 outline-none placeholder:text-slate-600" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1.5">Password</label>
            <div className="relative flex items-center bg-[#151a23] border border-slate-700/50 rounded-lg focus-within:border-cyan-500/50 transition-all">
              <Lock className="w-4 h-4 text-slate-500 absolute left-4 pointer-events-none" />
              <input 
                type={showPassword ? "text" : "password"} 
                required 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                placeholder="••••••••" 
                className="w-full bg-transparent text-white text-sm px-4 py-3 pl-11 pr-11 outline-none placeholder:text-slate-600" 
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 text-slate-500 hover:text-cyan-400 transition-colors focus:outline-none cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer group">
              <div className={`w-3.5 h-3.5 rounded border transition-colors flex items-center justify-center ${rememberMe ? 'bg-cyan-500 border-cyan-500' : 'border-slate-700 bg-[#151a23]'}`}>
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                />
                {rememberMe && <div className="w-1.5 h-1.5 bg-white rounded-sm"></div>}
              </div>
              <span className="text-slate-400 text-[11px]">Remember me</span>
            </label>
            <button type="button" onClick={() => navigate('/forgot-password')} className="text-cyan-400 font-bold text-[11px] hover:text-cyan-300 transition-colors">Forgot password?</button>
          </div>

          <div className="relative pt-2">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-pink-500 rounded-xl blur-md opacity-50"></div>
            <button type="submit" disabled={loading} className="relative w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-pink-500 text-white font-black py-3.5 rounded-xl text-xs tracking-widest uppercase hover:scale-[1.01] active:scale-95 transition-all cursor-pointer">
              {loading ? 'Authenticating...' : <>SIGN IN <ArrowRight className="w-5 h-5" /></>}
            </button>
          </div>
        </form>

        <div className="flex items-center justify-center gap-4 my-5">
          <div className="h-px bg-slate-800 flex-1"></div>
          <span className="text-slate-500 text-[9px] font-bold tracking-widest uppercase">Or</span>
          <div className="h-px bg-slate-800 flex-1"></div>
        </div>

        <div className="space-y-2">
          <button onClick={handleGoogleLogin} className="w-full flex items-center justify-center gap-3 bg-[#0b0f19] border border-slate-800 py-2.5 rounded-lg text-slate-300 text-xs font-semibold hover:border-slate-600 transition-colors cursor-pointer">
            <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
            Sign in with Google
          </button>
          
          <div className="flex gap-2">
            <button onClick={handleDiscordLogin} className="flex-1 flex items-center justify-center gap-2 bg-[#0b0f19] border border-slate-800 py-2.5 rounded-lg text-slate-300 text-[10px] font-semibold hover:border-indigo-500/50 transition-colors cursor-pointer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#5865F2"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.014.043.031.056a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" /></svg>
              Discord
            </button>
            <button onClick={handleGitHubLogin} className="flex-1 flex items-center justify-center gap-2 bg-[#0b0f19] border border-slate-800 py-2.5 rounded-lg text-slate-300 text-[10px] font-semibold hover:border-white/50 transition-colors cursor-pointer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
              GitHub
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-[11px] text-slate-400">
          Don't have an account? <Link to="/register" className="text-cyan-400 font-bold hover:text-cyan-300 transition-colors">Create one</Link>
        </p>

      </div>

      <Link to="/" className="relative z-10 mt-6 flex items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors text-[10px] font-bold uppercase tracking-widest">
        <Home className="w-3 h-3" /> Back to home
      </Link>
    </div>
  );
};

export default Login;