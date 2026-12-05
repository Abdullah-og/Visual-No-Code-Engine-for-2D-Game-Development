import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight, Home, CheckCircle2, Eye, EyeOff, AlertCircle } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [termsError, setTermsError] = useState(false);
  const [error, setError] = useState(''); // New state for professional error messages
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const otpInputs = useRef([]);
  const countdownRef = useRef(null);
  const [resendLoading, setResendLoading] = useState(false);

  // --- Password Strength & Requirements Logic ---
  const requirements = [
    { label: '8+ characters', check: password.length >= 8 },
    { label: 'Add a number', check: /[0-9]/.test(password) },
    { label: 'Add a special character', check: /[^A-Za-z0-9]/.test(password) },
    { label: 'Mix upper & lowercase', check: /[a-z]/.test(password) && /[A-Z]/.test(password) },
  ];

  const strengthScore = requirements.filter(req => req.check).length;
  const getStrengthColor = () => {
    if (strengthScore <= 1) return 'bg-red-500';
    if (strengthScore === 2) return 'bg-orange-500';
    if (strengthScore === 3) return 'bg-yellow-500';
    return 'bg-cyan-400';
  };
  const getStrengthText = () => {
    if (strengthScore <= 1) return "Weak";
    if (strengthScore === 2) return "Fair";
    if (strengthScore === 3) return "Good";
    return "Strong";
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setTermsError(false);
    setError(''); // Clear previous errors

    if (!fullName || !email || !password) return setError('Please fill all fields');
    if (password.length < 8) return setError('Password must be at least 8 characters');
    if (password !== confirmPassword) return setError('Passwords do not match');
    if (!termsAgreed) {
      setTermsError(true);
      return setError('Please agree to the terms');
    }
    
    try {
      setLoading(true);
      const res = await fetch('http://localhost:4000/users/send-otp', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      
      // Professional handling of "Already Registered" or other server errors
      if (!res.ok) throw new Error(data.error || 'Failed to send OTP');
      
      setStep(2);
      setCountdown(300);
      countdownRef.current = setInterval(() => {
        setCountdown(prev => { if (prev <= 1) { clearInterval(countdownRef.current); return 0; } return prev - 1; });
      }, 1000);
      setTimeout(() => otpInputs.current[0]?.focus(), 100);
    } catch (err) { 
      setError(err.message); // Set the professional error message here
    }
    finally { setLoading(false); }
  };

  const handleVerifyOtp = async (e) => {
  e.preventDefault();
  setError(''); // Clear any previous errors (like "Already Registered")
  
  const otpCode = otp.join('');
  
  // Validation check before even hitting the API
  if (otpCode.length !== 6) {
    return setError('Please enter the complete 6-digit code');
  }

  try {
    setLoading(true);
    const res = await fetch('http://localhost:4000/users/verify-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, email, password, otp: otpCode }),
    });

    const data = await res.json();

    if (!res.ok) {
      // This catches "Invalid OTP", "Expired OTP", etc., from your server
      throw new Error(data.error || 'The code you entered is incorrect');
    }

    // Success!
    navigate('/login');
  } catch (err) {
    // This updates the professional banner at the top of your card
    setError(err.message);
    
    // Optional: Clear OTP fields on error so they can try fresh
    setOtp(['', '', '', '', '', '']);
    otpInputs.current[0]?.focus();
  } finally {
    setLoading(false);
  }
};

 const handleResendOtp = async () => {
  if (countdown > 0) return;
  setError('');
  try {
    setResendLoading(true); // Use the specific resend loader
    const res = await fetch('http://localhost:4000/users/send-otp', {
      method: 'POST', 
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to resend OTP');
    
    setCountdown(300);
    countdownRef.current = setInterval(() => {
      setCountdown(prev => { 
        if (prev <= 1) { clearInterval(countdownRef.current); return 0; } 
        return prev - 1; 
      });
    }, 1000);
    setOtp(['', '', '', '', '', '']);
    setTimeout(() => otpInputs.current[0]?.focus(), 100);
  } catch (err) { 
    setError(err.message); 
  } finally { 
    setResendLoading(false); // Turn off specific resend loader
  }
};

  const handleOtpChange = (e, index) => {
    const value = e.target.value.replace(/\D/, '');
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) otpInputs.current[index + 1]?.focus();
    if (!value && index > 0) otpInputs.current[index - 1]?.focus();
  };

  useEffect(() => () => clearInterval(countdownRef.current), []);

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#0b0f19] flex flex-col items-center justify-center p-4 py-8 relative overflow-hidden font-sans">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-[80%] -translate-y-1/2 w-[500px] h-[500px] bg-cyan-400/30 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-[20%] -translate-y-1/2 w-[500px] h-[500px] bg-pink-500/30 rounded-full blur-[120px] pointer-events-none"></div>

      

      <div className="relative z-10 w-full max-w-[420px] bg-[#11141e] border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl transition-all duration-300">
        
        {/* Professional Error Message Banner */}
        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
            <p className="text-red-500 text-[11px] font-medium leading-tight">{error}</p>
          </div>
        )}

        {step === 1 ? (
          <>
            <h1 className="text-white text-3xl leading-tight font-black tracking-tight mb-1">Create Account</h1>
            <p className="text-slate-400 text-xs mb-6">Start building amazing 2D games today</p>

            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1.5">Full Name</label>
                <div className="relative flex items-center bg-[#151a23] border border-slate-700/50 rounded-lg focus-within:border-cyan-500/50 transition-all">
                  <User className="w-4 h-4 text-slate-500 absolute left-4 pointer-events-none" />
                  <input type="text" required value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Name" className="w-full bg-transparent text-white text-sm px-4 py-3 pl-11 outline-none placeholder:text-slate-600" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1.5">Email Address</label>
                <div className="relative flex items-center bg-[#151a23] border border-slate-700/50 rounded-lg focus-within:border-cyan-500/50 transition-all">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-4 pointer-events-none" />
                  <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" className="w-full bg-transparent text-white text-sm px-4 py-3 pl-11 outline-none placeholder:text-slate-600" />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-end mb-1.5">
                  <label className="block text-[10px] font-black text-slate-300 uppercase tracking-widest">Password</label>
                  {password && <span className={`text-[9px] font-bold uppercase tracking-widest ${getStrengthColor().replace('bg-', 'text-')}`}>{getStrengthText()}</span>}
                </div>
                <div className="relative flex items-center bg-[#151a23] border border-slate-700/50 rounded-lg focus-within:border-cyan-500/50 transition-all">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-4 pointer-events-none" />
                  <input type={showPassword ? "text" : "password"} required value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="w-full bg-transparent text-white text-sm px-4 py-3 pl-11 pr-11 outline-none placeholder:text-slate-600" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 text-slate-500 hover:text-cyan-400 cursor-pointer">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                
                {password && (
                  <div className="mt-2 space-y-2 animate-in fade-in duration-300">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4].map((index) => (
                        <div key={index} className={`h-1 flex-1 rounded-full transition-all duration-500 ${strengthScore >= index ? getStrengthColor() : 'bg-slate-800'}`} />
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-x-2 gap-y-1">
                      {requirements.map((req, i) => (
                        <span key={i} className={`text-[9px] flex items-center gap-1 ${req.check ? 'text-cyan-500/60' : 'text-slate-500'}`}>
                          {req.check && <CheckCircle2 className="w-2.5 h-2.5" />} {req.label}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1.5">Confirm Password</label>
                <div className="relative flex items-center bg-[#151a23] border border-slate-700/50 rounded-lg focus-within:border-cyan-500/50 transition-all">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-4 pointer-events-none" />
                  <input type="password" required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="••••••••" className="w-full bg-transparent text-white text-sm px-4 py-3 pl-11 outline-none placeholder:text-slate-600" />
                </div>
              </div>

              <div className="flex items-center gap-3 py-1">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className={`relative w-4 h-4 rounded border bg-[#151a23] flex items-center justify-center transition-all ${termsError ? 'border-red-500' : 'border-slate-700'}`}>
                    <input type="checkbox" checked={termsAgreed} onChange={e => {setTermsAgreed(e.target.checked); if(e.target.checked) setTermsError(false);}} className="peer hidden" />
                    <CheckCircle2 className={`w-3 h-3 text-cyan-400 opacity-0 peer-checked:opacity-100 transition-opacity`} />
                  </div>
                  <span className={`text-[11px] ${termsError ? 'text-red-400' : 'text-slate-400'}`}>
                    I agree to the <span className="text-cyan-400 font-bold">Terms</span> and <span className="text-cyan-400 font-bold">Privacy</span>
                  </span>
                </label>
              </div>

              <div className="relative pt-2">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-pink-500 rounded-xl blur-md opacity-50"></div>
                <button type="submit" disabled={loading} className="relative w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-pink-500 text-white font-black py-3.5 rounded-xl text-xs tracking-widest uppercase hover:scale-[1.01] active:scale-95 transition-all cursor-pointer">
                  {loading ? 'Processing...' : <>CREATE ACCOUNT <ArrowRight className="w-5 h-5" /></>}
                </button>
              </div>
            </form>

            <div className="flex items-center justify-center gap-4 my-4">
              <div className="h-px bg-slate-800 flex-1"></div>
              <span className="text-slate-500 text-[9px] font-bold tracking-widest uppercase">Or</span>
              <div className="h-px bg-slate-800 flex-1"></div>
            </div>

            <p className="text-center text-[11px] text-slate-400">
              Already have an account? <Link to="/login" className="text-cyan-400 font-bold hover:text-cyan-300">Sign in</Link>
            </p>
          </>
        ) : (
          <div className="animate-in fade-in zoom-in-95 duration-300">
            <h1 className="text-white text-xl font-bold mb-1 text-center">Verify Email</h1>
            <p className="text-slate-400 text-xs mb-6 text-center">Code sent to <span className="text-white font-medium">{email}</span></p>
            
            <form onSubmit={handleVerifyOtp} className="space-y-6">
              <div className="flex justify-center gap-2">
                {otp.map((val, idx) => (
                  <input key={idx} type="text" maxLength="1" value={val} onChange={e => handleOtpChange(e, idx)} ref={el => otpInputs.current[idx] = el} className={`w-10 h-12 text-center bg-[#0b0f19] border ${val ? 'border-cyan-400 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.2)]' : 'border-slate-800 text-white'} rounded-lg text-lg font-bold outline-none`} />
                ))}
              </div>

              <div className="bg-cyan-900/10 border border-cyan-500/20 rounded-lg p-3 text-center">
  <span className="text-slate-400 text-[11px]">
    {countdown > 0 ? (
      <>Resend in <strong className="text-cyan-400">{Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, '0')}</strong></>
    ) : (
      <button 
        type="button" 
        onClick={handleResendOtp} 
        disabled={resendLoading} 
        className="text-cyan-400 font-bold cursor-pointer hover:text-cyan-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {resendLoading ? 'Sending...' : 'Resend Access Code'}
      </button>
    )}
  </span>
</div>

{/* 4. Keep your main Verify button using the original 'loading' state */}
<div className="relative">
  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-pink-500 rounded-xl blur-lg opacity-70"></div>
  <button 
    type="submit" 
    disabled={loading} 
    className="relative w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-pink-500 text-white font-black py-3.5 rounded-xl text-xs tracking-widest uppercase cursor-pointer hover:scale-[1.01] active:scale-95 transition-all"
  >
    {loading ? 'Verifying...' : 'VERIFY OTP'}
  </button>
</div>

              <button type="button" onClick={() => setStep(1)} className="w-full text-center text-[10px] text-slate-500 font-bold uppercase tracking-widest hover:text-slate-300 cursor-pointer">
                ← Edit Credentials
              </button>
            </form>
          </div>
        )}
      </div>

      <Link to="/" className="relative z-10 mt-6 flex items-center gap-2 text-slate-500 hover:text-slate-300 text-[10px] font-bold uppercase tracking-widest transition-colors">
        <Home className="w-3 h-3" /> Back to home
      </Link>
    </div>
  );
};

export default Register;