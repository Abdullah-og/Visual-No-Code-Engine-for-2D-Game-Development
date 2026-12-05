import React from "react";
import { Lock, Eye, Database, Share2, UserCheck, ChevronLeft, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Privacy = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-300 py-10 sm:py-16 px-4 sm:px-6 relative overflow-hidden font-sans">
      
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[360px] sm:w-[800px] h-[250px] sm:h-[300px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Navigation */}
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors font-bold uppercase text-[10px] tracking-widest mb-8 sm:mb-10 group"
        >
          <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back
        </button>

        {/* Header Section */}
        <div className="border-b border-slate-800 pb-8 sm:pb-10 mb-8 sm:mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Lock className="text-pink-500 shrink-0" size={28} />
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-white">
              Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500">Protocol</span>
            </h1>
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
            Security Clearance: Public — Last Updated: April 2026
          </p>
        </div>

        {/* Policy Sections */}
        <div className="grid grid-cols-1 gap-12 pb-20">
          
          <section className="group bg-[#11141e]/50 p-6 rounded-2xl border border-slate-800/50 hover:border-pink-500/20 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <Database className="text-cyan-400" size={20} />
              <h2 className="text-white font-black uppercase tracking-widest text-sm">1. Information Acquisition</h2>
            </div>
            <div className="pl-8 space-y-3 text-slate-400 leading-relaxed text-sm">
              <p>We collect specific data points to ensure system stability and account security:</p>
              <ul className="list-disc pl-5 space-y-2 marker:text-pink-500">
                <li><span className="text-slate-200 font-bold italic">Identity Data:</span> Email addresses and encrypted password hashes.</li>
                <li><span className="text-slate-200 font-bold italic">OAuth Data:</span> Profile information from Google, Discord, or GitHub when utilizing social login.</li>
                <li><span className="text-slate-200 font-bold italic">Asset Data:</span> Game project configurations, thumbnails, and internal logic strings.</li>
              </ul>
            </div>
          </section>

          <section className="group border-l-2 border-slate-800 hover:border-cyan-500 pl-8 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <Eye className="text-violet-400" size={20} />
              <h2 className="text-white font-black uppercase tracking-widest text-sm">2. Utilization of Data</h2>
            </div>
            <p className="text-slate-400 leading-relaxed text-sm">
              Your data serves as the primary fuel for the <span className="text-white font-bold">Visual Engine</span> environment. It is used to synchronize your projects across sessions, manage your workstation preferences, and provide critical security updates regarding your account.
            </p>
          </section>

          <section className="group border-l-2 border-slate-800 hover:border-emerald-500 pl-8 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="text-emerald-400" size={20} />
              <h2 className="text-white font-black uppercase tracking-widest text-sm">3. Security Infrastructure</h2>
            </div>
            <p className="text-slate-400 leading-relaxed text-sm">
              We implement industry-standard encryption protocols (SSL/TLS) for data in transit. However, no digital storage environment is 100% impenetrable. We advise users to utilize unique, high-entropy passwords for their workstation access.
            </p>
          </section>

          <section className="group border-l-2 border-slate-800 hover:border-blue-500 pl-8 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <Share2 className="text-blue-400" size={20} />
              <h2 className="text-white font-black uppercase tracking-widest text-sm">4. Third-Party Transmission</h2>
            </div>
            <p className="text-slate-400 leading-relaxed text-sm italic">
              Visual Engine does not sell, trade, or distribute your personal data clusters to third-party advertisers. Data is only shared when required by legal mandate or for essential service providers (e.g., database hosting) who are bound by strict confidentiality.
            </p>
          </section>

          <section className="group border-l-2 border-slate-800 hover:border-pink-500 pl-8 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <UserCheck className="text-pink-400" size={20} />
              <h2 className="text-white font-black uppercase tracking-widest text-sm">5. User Autonomy</h2>
            </div>
            <p className="text-slate-400 leading-relaxed text-sm">
              You retain total control over your digital footprint. You may request a full export of your data or a complete <span className="text-red-400 font-bold uppercase tracking-tighter">System Purge</span> (account deletion) via the settings dashboard at any time.
            </p>
          </section>

        </div>

       

      </div>
    </div>
  );
};

export default Privacy;