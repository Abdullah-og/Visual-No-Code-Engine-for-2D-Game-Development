import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../Sidebar";
import { User, Mail, ShieldAlert, Trash2, AlertCircle, Save, Lock, KeyRound, Eye, EyeOff } from "lucide-react";

const Settings = ({ user, setUser }) => {
  const navigate = useNavigate();
  const mainRef = useRef(null); // Ref added for the scrollable container
  const [step, setStep] = useState(1); // 1: Edit, 2: OTP Verify

  // Edit States
  const [fullName, setFullName] = useState(user?.fullName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const otpInputs = useRef([]);

  // Security/UI States
  const [password, setPassword] = useState(""); // For Delete confirmation
  const [loading, setLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const isOAuthUser =
    user?.hasPassword === false ||
    user?.password === null ||
    Boolean(user?.provider && user.provider !== 'local' && user?.hasPassword !== true);

  // --- Password Strength Helper (Matching your Register logic) ---
  const getPasswordStrength = () => {
    if (!newPassword) return { width: '0%', color: 'bg-transparent', label: '' };
    let score = 0;
    if (newPassword.length >= 8) score++;
    if (/[A-Z]/.test(newPassword)) score++;
    if (/[0-9]/.test(newPassword)) score++;
    if (/[^A-Za-z0-9]/.test(newPassword)) score++;

    switch (score) {
      case 1: return { width: '25%', color: 'bg-red-500', label: 'Weak' };
      case 2: return { width: '50%', color: 'bg-orange-500', label: 'Fair' };
      case 3: return { width: '75%', color: 'bg-yellow-500', label: 'Good' };
      case 4: return { width: '100%', color: 'bg-emerald-500', label: 'Strong' };
      default: return { width: '10%', color: 'bg-red-500', label: 'Too Short' };
    }
  };

  const strength = getPasswordStrength();

  if (!user) return <div className="min-h-screen bg-[#0a0a0b] flex items-center justify-center text-white/20 uppercase font-black tracking-widest">No User Found</div>;

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (newPassword && newPassword !== confirmPassword) {
      setError("New passwords do not match!");
      mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll on error
      return;
    }

    // 1. Sanitize the email immediately
    const sanitizedEmail = email.toLowerCase().trim();
    const isEmailChanging = sanitizedEmail !== user.email.toLowerCase().trim();

    if (isEmailChanging) {
      try {
        setSaveLoading(true);
        const res = await fetch("http://localhost:4000/users/send-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          // 2. Use the sanitized email here!
          body: JSON.stringify({ email: sanitizedEmail }), 
        });
        
        const data = await res.json();
        setSaveLoading(false);

        if (!res.ok) throw new Error(data.error || "Failed to send OTP");
        
        setStep(2);
        setMessage("OTP sent to new email to authorize change.");
        mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll on success
        setTimeout(() => otpInputs.current[0]?.focus(), 100);
      } catch (err) {
        setSaveLoading(false);
        setError(err.message);
        mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll on error
      }
    } else {
      finalizeUpdate(null);
    }
  };

  const finalizeUpdate = async (otpCode) => {
    setSaveLoading(true);
    setError(null); // Clear previous errors
    
    // Debugging: See what we are sending
    console.log("Sending to Backend:", {
      id: user.id,
      fullName: fullName,
      email: email.trim().toLowerCase(),
      otp: otpCode
    });

    try {
      const res = await fetch("http://localhost:4000/users/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          id: user.id, 
          fullName: fullName.trim(), 
          email: email.trim().toLowerCase(), // Crucial: Must match the email used in send-otp
          password: newPassword || null,
          otp: otpCode 
        }),
      });

      const data = await res.json();
      
      if (!res.ok) {
        // If backend sends a 400, this will catch the specific error message
        console.error("Backend Rejected Request:", data.error);
        throw new Error(data.error || "Update failed");
      }

      // SUCCESS LOGIC
      const hasSetPassword = Boolean(newPassword && newPassword.trim() !== "");
      const updatedUser = {
        ...user,
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        ...(hasSetPassword ? { hasPassword: true, password: undefined } : {}),
      };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      
      setMessage("Account synchronized successfully!");
      mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll on success
      setStep(1);
      setNewPassword("");
      setConfirmPassword("");
      setOtp(['', '', '', '', '', '']);
    } catch (err) {
      setError(err.message);
      mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll on error
    } finally {
      setSaveLoading(false);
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

  const handleDelete = async () => {
    // 1. Reset alerts
    setMessage(null);
    setError(null);

    const userId = user?.id || user?.user?.id;
    if (!userId) {
      setError("USER SESSION INVALID: Please log in again before deleting your account.");
      mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // 2. FORCE VALIDATION (Strict Mode)
    const trimmedPassword = password.trim();
    if (isOAuthUser) {
      if (trimmedPassword.toLowerCase() !== "delete") {
        setError("AUTHENTICATION FAILED: You must type 'delete' exactly.");
        mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll on error
        return; // DO NOT REMOVE: This stops the function here.
      }
    } else {
      if (!trimmedPassword) {
        setError("PASSWORD REQUIRED: Please enter your password to delete.");
        mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll on error
        return; // DO NOT REMOVE: This stops the function here.
      }
    }

    // 3. EXECUTION (Only reached if checks above pass)
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4000/users/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          id: userId, 
          password: isOAuthUser ? trimmedPassword.toLowerCase() : trimmedPassword // Send the verified string/pass
        }),
      });

      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Server rejected the deletion request.");
      }

      // 4. SUCCESSFUL DELETION
      localStorage.removeItem("user");
      sessionStorage.removeItem("user");
      if (setUser) setUser(null);
      navigate("/login");
      
    } catch (err) {
      setError(err.message);
      mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll on error
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-57px)] md:h-[calc(100vh-69px)] bg-[#0b0f19] md:overflow-hidden font-sans">
      <Sidebar user={user} />
      <main ref={mainRef} className="flex-1 overflow-y-auto w-full relative py-8 sm:py-12 md:py-16 px-4 pb-24 md:pb-16">
        {/* Ambient Dark Neon Background */}
        <div className="fixed inset-0 md:left-[80px] md:w-[calc(100%-80px)] z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>
          <div className="absolute top-[10%] left-[-10%] w-[1000px] h-[1000px] rounded-full bg-blue-500/10 blur-[150px] animate-slow-spin"></div>
          <div className="absolute bottom-[-10%] right-[10%] w-[800px] h-[800px] rounded-full bg-purple-500/10 blur-[120px] animate-slow-spin" style={{ animationDirection: 'reverse' }}></div>
          <div className="absolute inset-0 bg-cyan-900/5 mix-blend-screen"></div>
        </div>

        <div className="max-w-2xl mx-auto space-y-8 relative z-10 animate-fade-in-up">
          
          {/* Header */}
          <div className="flex items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-4xl font-black text-white uppercase italic tracking-tighter drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                Manage <span className="text-blue-500 drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]">Account</span>
              </h1>
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] mt-2">Personalize your Visual Engine experience</p>
            </div>
            <div className="hidden sm:block text-[10px] font-bold text-blue-400 uppercase tracking-widest border border-blue-500/30 bg-blue-500/10 px-3 py-1 rounded-full shadow-[inset_0_0_10px_rgba(59,130,246,0.2)] shrink-0">ID: {user.id}</div>
          </div>

          {/* Status Alerts */}
          {(message || error) && (
            <div className={`p-4 rounded-2xl text-[11px] font-black uppercase tracking-wider flex items-center gap-3 border animate-in slide-in-from-top-2 ${
              message ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]" : "bg-red-500/10 border-red-500/20 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.2)]"
            }`}>
              <AlertCircle size={16} className="shrink-0" /> {message || error}
            </div>
          )}

          {/* Main Management Card */}
          <div className="bg-[#121622]/80 border border-[#1e2538] rounded-3xl sm:rounded-[2.5rem] overflow-hidden backdrop-blur-md shadow-2xl">
            {step === 1 ? (
              <form onSubmit={handleSaveProfile} className="p-5 sm:p-8 space-y-6 sm:space-y-8">
                {/* Section 1: Basic Info */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <User size={18} className="text-blue-500 drop-shadow-[0_0_5px_rgba(59,130,246,0.5)]" />
                    <h2 className="text-white text-xs font-black uppercase tracking-[0.2em]">Profile Information</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 ml-1">Full Name</label>
                      <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full bg-[#080b13] border border-[#1e2538] text-white px-5 py-4 rounded-2xl focus:outline-none focus:border-blue-500/50 transition-all font-bold text-sm shadow-inner" />
                    </div>
                    <div className="space-y-2 relative focus-within:-translate-y-1 transition-transform group">
                      <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
                      <div className="relative">
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-[#080b13] border border-[#1e2538] text-white px-5 py-4 pl-12 rounded-2xl focus:outline-none focus:border-blue-500/50 transition-all font-bold text-sm shadow-inner" />
                        <Mail size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-[#1e2538]" />

                {/* Section 2: Security Update */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <Lock size={18} className="text-purple-500 drop-shadow-[0_0_5px_rgba(168,85,247,0.5)]" />
                    <h2 className="text-white text-xs font-black uppercase tracking-[0.2em]">Security Credentials</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2 relative">
                      <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 ml-1">New Password</label>
                      <div className="relative">
                        <input 
                          type={showPassword ? "text" : "password"} 
                          placeholder="Enter Password" 
                          value={newPassword} 
                          onChange={(e) => setNewPassword(e.target.value)} 
                          className="w-full bg-[#080b13] border border-[#1e2538] text-white px-5 py-4 rounded-2xl focus:outline-none focus:border-purple-500/50 transition-all text-xs font-bold shadow-inner placeholder:text-slate-600" 
                        />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-all">
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 ml-1">Confirm New Password</label>
                      <input type="password" placeholder="Verify new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full bg-[#080b13] border border-[#1e2538] text-white px-5 py-4 rounded-2xl focus:outline-none focus:border-purple-500/50 transition-all text-xs font-bold shadow-inner placeholder:text-slate-600" />
                    </div>
                  </div>

                  {/* Password Strength Meter & Checklist */}
                  {newPassword && (
                    <div className="px-1 space-y-4 animate-in fade-in duration-300">
                      <div>
                        <div className="h-1.5 w-full bg-[#080b13] border border-[#1e2538] rounded-full overflow-hidden">
                          <div className={`h-full transition-all duration-500 ${strength.color}`} style={{ width: strength.width }}></div>
                        </div>
                        <div className="flex justify-between mt-1">
                          <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Security Level</p>
                          <p className={`text-[10px] uppercase font-black tracking-widest ${strength.color.replace('bg-', 'text-')} drop-shadow-[0_0_5px_currentColor]`}>{strength.label}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { label: "8+ Characters", met: newPassword.length >= 8 },
                          { label: "Uppercase", met: /[A-Z]/.test(newPassword) },
                          { label: "One Number", met: /[0-9]/.test(newPassword) },
                          { label: "Special Char", met: /[^A-Za-z0-9]/.test(newPassword) }
                        ].map((req, i) => (
                          <div key={i} className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all ${req.met ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-400 shadow-[inset_0_0_10px_rgba(16,185,129,0.1)]" : "bg-[#080b13] border-[#1e2538] text-slate-600"}`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${req.met ? "bg-emerald-400 shadow-[0_0_8px_#34d399]" : "bg-slate-700"}`} />
                            <span className="text-[9px] font-black uppercase tracking-wider">{req.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="relative group/btn cursor-pointer w-full mt-4">
                  <div className="absolute -inset-1 border border-blue-500/50 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-30 group-hover/btn:opacity-60 transition duration-500"></div>
                  <button type="submit" disabled={saveLoading} className="relative w-full flex items-center justify-center gap-3 bg-[#080b13] border border-blue-500/30 hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 text-white font-black uppercase tracking-widest py-5 rounded-2xl transition-all shadow-[inset_0_0_15px_rgba(59,130,246,0.2)] active:scale-[0.98] text-[10px]">
                    {saveLoading ? "Synchronizing Data..." : <><Save size={16} /> Save Changes</>}
                  </button>
                </div>
              </form>
            ) : (
              /* Step 2: OTP Verification UI */
              <div className="p-6 sm:p-12 text-center space-y-6 sm:space-y-8 animate-in slide-in-from-right-4">
                <div className="space-y-2">
                  <h2 className="text-white font-black uppercase tracking-widest text-lg">Verify Email</h2>
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest break-all">A code was sent to <span className="text-blue-400">{email}</span></p>
                </div>
                <div className="flex justify-center gap-2 sm:gap-3">
                  {otp.map((val, idx) => (
                    <input
                      key={idx}
                      type="text"
                      maxLength="1"
                      value={val}
                      onChange={(e) => handleOtpChange(e, idx)}
                      ref={(el) => (otpInputs.current[idx] = el)}
                      className="w-10 h-12 sm:w-12 sm:h-14 text-center rounded-xl sm:rounded-2xl border border-[#1e2538] bg-[#080b13] text-white text-lg sm:text-xl font-black outline-none focus:border-blue-500/50 focus:shadow-[0_0_15px_rgba(59,130,246,0.2)] transition-all shadow-inner"
                    />
                  ))}
                </div>
                <div className="flex gap-4">
                  <button type="button" onClick={() => setStep(1)} className="flex-1 text-slate-500 hover:text-white text-[10px] font-black uppercase tracking-widest transition-colors">Back</button>
                  <button 
                    onClick={() => finalizeUpdate(otp.join(''))} 
                    disabled={saveLoading} 
                    className="flex-[2] bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-black uppercase tracking-widest py-4 rounded-2xl text-[10px] active:scale-95 transition-all shadow-lg shadow-blue-500/20 hover:brightness-110"
                  >
                    {saveLoading ? "Verifying..." : "Confirm & Sync"}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="bg-red-500/5 border border-red-500/20 rounded-3xl sm:rounded-[2.5rem] p-5 sm:p-8 backdrop-blur-md shadow-[0_0_30px_rgba(239,68,68,0.05)] space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-500/10 rounded-2xl border border-red-500/30 text-red-500 shadow-[inset_0_0_10px_rgba(239,68,68,0.2)]">
                <ShieldAlert size={20} />
              </div>
              <div>
                <h2 className="text-red-500 font-black uppercase tracking-widest text-sm italic drop-shadow-[0_0_5px_rgba(239,68,68,0.5)]">
                  DELETE YOUR ACCOUNT
                </h2>
                <p className="text-slate-500 text-[9px] font-bold uppercase tracking-widest">
                  Permanent data deletion
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="relative focus-within:-translate-y-1 transition-transform group">
                <input 
                  type={isOAuthUser ? "text" : "password"} 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  placeholder={isOAuthUser ? "Type 'delete' to confirm" : "Verify identity with password"} 
                  className="w-full bg-[#080b13] border border-[#1e2538] focus:border-red-500/50 text-white px-5 py-4 pl-12 rounded-2xl outline-none transition-all placeholder:text-slate-600 text-xs font-bold shadow-inner" 
                />
                <KeyRound size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-red-500 transition-colors" />
              </div>

              <button 
                onClick={handleDelete} 
                disabled={loading} 
                className="w-full flex items-center justify-center gap-3 bg-[#080b13] border border-red-500/30 hover:bg-red-500 hover:text-white text-red-500 font-black uppercase tracking-[0.2em] py-5 rounded-2xl transition-all text-[10px] hover:shadow-[0_0_15px_rgba(239,68,68,0.3)] active:scale-[0.98]"
              >
                {loading ? "Processing..." : <><Trash2 size={16} /> Delete Account</>}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;