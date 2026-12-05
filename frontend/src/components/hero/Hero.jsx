import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play } from 'lucide-react';

const Hero = ({ user }) => {
  const navigate = useNavigate();

  return (
    <section className="bg-[#0b0f19] min-h-[calc(100vh-64px)] flex flex-col items-center justify-center text-center px-4 sm:px-6 py-14 sm:py-20 md:py-24 relative overflow-hidden">
      {/* Intense Ambient Glows */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none"></div>
      <div className="absolute top-0 left-1/2 -translate-x-[80%] w-[360px] sm:w-[600px] md:w-[800px] h-[360px] sm:h-[600px] md:h-[800px] bg-cyan-400/15 rounded-full blur-[120px] md:blur-[150px] pointer-events-none animate-slow-spin"></div>
      <div className="absolute top-0 left-1/2 -translate-x-[20%] w-[360px] sm:w-[600px] md:w-[800px] h-[360px] sm:h-[600px] md:h-[800px] bg-pink-500/15 rounded-full blur-[120px] md:blur-[150px] pointer-events-none animate-slow-spin" style={{ animationDirection: 'reverse' }}></div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center animate-fade-in-up w-full">

        {/* Version Pill */}
        <div className="flex items-center gap-2 bg-[#121622]/80 backdrop-blur-md border border-[#1e2538] rounded-full px-4 sm:px-5 py-1.5 sm:py-2 mb-6 sm:mb-10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-all duration-300">
          <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_theme(colors.emerald.400)] animate-pulse"></div>
          <span className="text-emerald-400 text-[9px] sm:text-[10px] font-black tracking-widest uppercase mt-0.5">NEXT GEN ENGINE ONLINE</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-[84px] lg:text-[90px] font-black text-white mb-2 tracking-tighter leading-none italic drop-shadow-lg">
          Build 2D Games
        </h1>
        <h1 className="text-4xl sm:text-6xl md:text-[84px] lg:text-[90px] font-black mb-6 sm:mb-10 tracking-tighter leading-none italic">
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(34,211,238,0.4)]">At Light </span>
          <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(236,72,153,0.4)]">Speed</span>
        </h1>

        {/* Subtitle */}
        <p className="text-slate-400 text-xs sm:text-base md:text-xl font-bold uppercase tracking-wider sm:tracking-widest max-w-2xl mb-10 sm:mb-16 leading-relaxed px-2">
          The most advanced 2D game engine for developers. Visual scripting, real-time collaboration, and instant deployment to any platform.
        </p>

        {/* Extreme CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto max-w-xs sm:max-w-none">

          <div className="relative group w-full sm:w-auto cursor-pointer" onClick={() => navigate(user ? '/editor/new' : '/register')}>
            {/* Absolute animated blur layer */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-pink-500 rounded-2xl blur-[20px] opacity-60 group-hover:opacity-100 transition duration-500 group-hover:duration-200 animate-pulse"></div>
            <button className="relative w-full sm:w-auto bg-[#080b13] border border-white/10 hover:bg-gradient-to-r hover:from-cyan-400 hover:to-pink-500 px-7 sm:px-10 py-4 sm:py-5 rounded-xl text-xs sm:text-sm font-black uppercase tracking-[0.2em] text-white transition-all duration-300 drop-shadow-lg group-hover:scale-105">
              Launch Engine
            </button>
          </div>

          <button
            onClick={() => navigate('/docs')}
            className="group w-full sm:w-auto bg-[#121622]/80 backdrop-blur-md border border-[#1e2538] hover:border-blue-500/50 hover:bg-[#121622] px-7 sm:px-10 py-4 sm:py-5 rounded-xl text-xs sm:text-sm font-black uppercase tracking-[0.2em] text-slate-300 hover:text-cyan-400 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:-translate-y-1"
          >
            Read Docs
          </button>

        </div>

      </div>
    </section>
  );
};

export default Hero;