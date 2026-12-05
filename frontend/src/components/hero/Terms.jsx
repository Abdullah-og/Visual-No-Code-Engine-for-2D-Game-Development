import React from "react";
import { Shield, Scale, FileText, AlertTriangle, Globe, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Terms = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-300 py-10 sm:py-16 px-4 sm:px-6 relative overflow-hidden font-sans">
      
      {/* Background Glows to match your UI */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[360px] sm:w-[800px] h-[250px] sm:h-[300px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>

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
            <Shield className="text-cyan-400 shrink-0" size={28} />
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-white">
              Terms of <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Service</span>
            </h1>
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
            Protocol Version: 1.0.2 — Last Updated: April 2026
          </p>
        </div>

        {/* Legal Sections */}
        <div className="space-y-12 pb-20">
          
          <section className="group">
            <div className="flex items-center gap-3 mb-4">
              <Globe className="text-pink-500" size={18} />
              <h2 className="text-white font-black uppercase tracking-widest text-sm">1. Acceptance of Protocol</h2>
            </div>
            <div className="pl-7 space-y-4 text-slate-400 leading-relaxed text-sm border-l border-slate-800 group-hover:border-pink-500/30 transition-colors">
              <p>
                By accessing or utilizing the <span className="text-cyan-400 font-bold">Visual Engine</span> workstation, you agree to be bound by these Terms of Service. If you do not agree to these parameters, access to the platform must be terminated immediately.
              </p>
            </div>
          </section>

          <section className="group">
            <div className="flex items-center gap-3 mb-4">
              <Scale className="text-cyan-400" size={18} />
              <h2 className="text-white font-black uppercase tracking-widest text-sm">2. Account Security & Integrity</h2>
            </div>
            <div className="pl-7 space-y-4 text-slate-400 leading-relaxed text-sm border-l border-slate-800 group-hover:border-cyan-500/30 transition-colors">
              <p>
                Users are solely responsible for maintaining the confidentiality of their credentials. You must notify us immediately of any unauthorized breach of your security. We are not liable for losses caused by unauthorized access to your project assets.
              </p>
            </div>
          </section>

          <section className="group">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="text-blue-400" size={18} />
              <h2 className="text-white font-black uppercase tracking-widest text-sm">3. Intellectual Property Rights</h2>
            </div>
            <div className="pl-7 space-y-4 text-slate-400 leading-relaxed text-sm border-l border-slate-800 group-hover:border-blue-500/30 transition-colors">
              <p>
                Ownership of assets, logic, and 2D games created via Visual Engine remains the property of the creator. However, by using the platform, you grant Visual Engine a worldwide license to host, store, and display your content for technical operation and service delivery.
              </p>
            </div>
          </section>

          <section className="group">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="text-yellow-500" size={18} />
              <h2 className="text-white font-black uppercase tracking-widest text-sm">4. Prohibited System Activity</h2>
            </div>
            <div className="pl-7 space-y-4 text-slate-400 leading-relaxed text-sm border-l border-slate-800 group-hover:border-yellow-500/30 transition-colors">
              <p>You may not use the workstation for:</p>
              <ul className="list-disc pl-5 space-y-2 marker:text-cyan-500">
                <li>Reverse engineering system binary or internal logic.</li>
                <li>Deploying malicious scripts, malware, or illegal data clusters.</li>
                <li>Automated scraping or stress-testing our server infrastructure.</li>
              </ul>
            </div>
          </section>

          <section className="group">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-[18px] h-[18px] rounded-full border-2 border-slate-700 flex items-center justify-center">
                <div className="w-1 h-1 bg-slate-700 rounded-full"></div>
              </div>
              <h2 className="text-white font-black uppercase tracking-widest text-sm">5. Limitation of Liability</h2>
            </div>
            <div className="pl-7 space-y-4 text-slate-400 leading-relaxed text-sm border-l border-slate-800 group-hover:border-slate-600 transition-colors italic">
              <p>
                Visual Engine is provided "AS IS" and "AS AVAILABLE." We do not guarantee 100% uptime or the total recovery of data in the event of system-wide failures. In no event shall we be liable for any indirect or consequential damages.
              </p>
            </div>
          </section>

          <section className="group">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-[18px] h-[18px] rounded-full border-2 border-slate-700 flex items-center justify-center">
                <div className="w-1 h-1 bg-slate-700 rounded-full"></div>
              </div>
              <h2 className="text-white font-black uppercase tracking-widest text-sm">6. Governance</h2>
            </div>
            <div className="pl-7 text-slate-400 leading-relaxed text-sm border-l border-slate-800 transition-colors">
              <p>
                These terms shall be governed by the laws of the applicable jurisdiction, without regard to its conflict of law provisions.
              </p>
            </div>
          </section>

        </div>

        

      </div>
    </div>
  );
};

export default Terms;