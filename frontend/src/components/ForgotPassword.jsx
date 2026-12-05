import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, KeyRound, Lock, ArrowRight, Home, ChevronLeft } from 'lucide-react';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Status message state (matches your Login/Settings style)
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState('success');

  const showStatus = (text, type = 'success') => {
    setMessageType(type);
    setMessage(text);
    setTimeout(() => setMessage(null), 3500);
  };

  // Step 1: Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!email) return showStatus('Please enter your email!', 'error');
    
    setLoading(true);
    try {
      const res = await fetch('http://localhost:4000/users/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send OTP');
      
      showStatus(data.message || 'OTP sent to your email');
      setOtpSent(true);
    } catch (err) {
      showStatus(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP & Reset Password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!otp || !newPassword) return showStatus('Enter OTP and new password!', 'error');
    
    setLoading(true);
    try {
      const res = await fetch('http://localhost:4000/users/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to reset password');
      
      showStatus('Password reset successfully! Redirecting...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      showStatus(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#0b0f19] flex flex-col items-center justify-center p-4 py-8 relative overflow-hidden font-sans">
      
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-[80%] -translate-y-1/2 w-[500px] h-[500px] bg-cyan-400/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-[20%] -translate-y-1/2 w-[500px] h-[500px] bg-pink-500/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Status Message Toast */}
      {message && (
        <div className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-[9999] px-6 py-3 rounded-xl font-black text-sm text-white shadow-xl animate-fade-in-up 
          ${messageType === 'success' 
            ? 'bg-emerald-500/90 border border-emerald-400/50 shadow-[0_0_15px_rgba(16,185,129,0.6)]' 
            : 'bg-red-500/90 border border-red-400/50 shadow-[0_0_15px_rgba(239,68,68,0.6)]'}`}
        >
          {message}
        </div>
      )}

      <div className="relative z-10 w-full max-w-[400px] bg-[#11141e] border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl">
        
        <button 
          onClick={() => navigate('/login')}
          className="flex items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors font-bold uppercase text-[9px] tracking-widest mb-6 group"
        >
          <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Login
        </button>

        <h1 className="text-white text-3xl leading-tight font-black tracking-tight mb-1">
          {otpSent ? 'Reset Password' : 'Recover Access'}
        </h1>
        <p className="text-slate-400 text-xs mb-8">
          {otpSent ? 'Enter the code and your new credentials' : 'Enter your email to receive a recovery code'}
        </p>

        <form onSubmit={otpSent ? handleResetPassword : handleSendOtp} className="space-y-5">
          {!otpSent ? (
            <div>
              <label className="block text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1.5">Registered Email</label>
              <div className="relative flex items-center bg-[#151a23] border border-slate-700/50 rounded-lg focus-within:border-cyan-500/50 transition-all">
                <Mail className="w-4 h-4 text-slate-500 absolute left-4 pointer-events-none" />
                <input 
                  type="email" 
                  required 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  placeholder="your@email.com" 
                  className="w-full bg-transparent text-white text-sm px-4 py-3 pl-11 outline-none placeholder:text-slate-600" 
                />
              </div>
            </div>
          ) : (
            <>
              <div>
                <label className="block text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1.5">Verification Code (OTP)</label>
                <div className="relative flex items-center bg-[#151a23] border border-slate-700/50 rounded-lg focus-within:border-cyan-500/50 transition-all">
                  <KeyRound className="w-4 h-4 text-slate-500 absolute left-4 pointer-events-none" />
                  <input 
                    type="text" 
                    required 
                    value={otp} 
                    onChange={e => setOtp(e.target.value)} 
                    placeholder="Enter 6-digit code" 
                    className="w-full bg-transparent text-white text-sm px-4 py-3 pl-11 outline-none placeholder:text-slate-600 tracking-[0.3em] font-mono" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1.5">New Password</label>
                <div className="relative flex items-center bg-[#151a23] border border-slate-700/50 rounded-lg focus-within:border-pink-500/50 transition-all">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-4 pointer-events-none" />
                  <input 
                    type="password" 
                    required 
                    value={newPassword} 
                    onChange={e => setNewPassword(e.target.value)} 
                    placeholder="••••••••" 
                    className="w-full bg-transparent text-white text-sm px-4 py-3 pl-11 outline-none placeholder:text-slate-600" 
                  />
                </div>
              </div>
            </>
          )}

          <div className="relative pt-2">
            <div className={`absolute -inset-1 bg-gradient-to-r ${otpSent ? 'from-emerald-400 to-cyan-500' : 'from-cyan-400 to-blue-600'} rounded-xl blur-md opacity-50`}></div>
            <button 
              type="submit" 
              disabled={loading} 
              className="relative w-full flex items-center justify-center gap-2 bg-[#0b0f19] border border-slate-700 text-white font-black py-3.5 rounded-xl text-xs tracking-widest uppercase hover:border-cyan-400 transition-all cursor-pointer"
            >
              {loading ? 'Processing...' : (
                <>
                  {otpSent ? 'Update Password' : 'Send Recovery Code'} 
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-[11px] text-slate-500 font-medium">
          Found your password? <Link to="/login" className="text-cyan-400 font-bold hover:text-cyan-300 transition-colors">Return to Login</Link>
        </p>

      </div>

      <Link to="/" className="relative z-10 mt-6 flex items-center gap-2 text-slate-600 hover:text-slate-400 transition-colors text-[10px] font-bold uppercase tracking-widest">
        <Home className="w-3 h-3" /> System Home
      </Link>
    </div>
  );
};

export default ForgotPassword;