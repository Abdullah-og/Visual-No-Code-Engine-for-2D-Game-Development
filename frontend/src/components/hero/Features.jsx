import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Code2, Globe, Rocket, Terminal, Layers, Star, Play } from 'lucide-react';

const playerSvg = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4gPGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iNzAiIGZpbGw9IiNmY2E1YTUiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSI0Ii8+IDxwYXRoIGQ9Ik0gMjAgNDAgUSA1MCAxMCA4MCA0MCBaIiBmaWxsPSIjZWY0NDQ0IiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iNCIvPiA8cGF0aCBkPSJNIDE1IDQwIEwgODUgNDAiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSI4IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4gPGNpcmNsZSBjeD0iNDAiIGN5PSI0NSIgcj0iNSIgZmlsbD0iIzAwMCIvPiA8Y2lyY2xlIGN4PSI2MCIgY3k9IjQ1IiByPSI1IiBmaWxsPSIjMDAwIi8+IDxwYXRoIGQ9Ik0gNDAgNjAgUSA1MCA3MCA2MCA2MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPiA8cGF0aCBkPSJNIDQwIDgwIEwgMzAgOTUgTCA0NSA5NSBaIiBmaWxsPSIjM2I4MmY2IiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMyIvPiA8cGF0aCBkPSJNIDYwIDgwIEwgNzAgOTUgTCA1NSA5NSBaIiBmaWxsPSIjM2I4MmY2IiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMyIvPiA8L3N2Zz4=";
const coinSvg = `data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0MCIgZmlsbD0iI2VhYjMwOCIgc3Ryb2tlPSIjY2E4YTA0IiBzdHJva2Utd2lkdGg9IjgiLz4KICA8Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSIyNSIgZmlsbD0iI2ZkZTA0NyIgc3Ryb2tlPSIjY2E4YTA0IiBzdHJva2Utd2lkdGg9IjQiLz4KICA8cGF0aCBkPSJNIDQ1IDM1IEwgNTUgMzUgTCA1NSA2NSBMIDQ1IDY1IFoiIGZpbGw9IiNjYThhMDQiLz4KPC9zdmc+`;
const platformSvg = `data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgNDAiPgogIDxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iNDAiIGZpbGw9IiM4QjQ1MTMiIHN0cm9rZT0iIzVDMkUwQiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHBhdGggZD0iTSAwIDAgTCAyMCAxNSBMIDQwIDAgTCA2MCAxNSBMIDgwIDAgTCAxMDAgMTUgTCAxMjAgMCBMIDE0MCAxNSBMIDE2MCAwIEwgMTgwIDE1IEwgMjAwIDAgTCAyMDAgMTAgTCAwIDEwIFoiIGZpbGw9IiMyMmM1NWUiIHN0cm9rZT0iIzE2NjUzNCIgc3Ryb2tlLXdpZHRoPSIyIi8+Cjwvc3ZnPg==`;
const spikeSvg = `data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDEwIDkwIEwgMzAgMjAgTCA1MCA5MCBMIDcwIDIwIEwgOTAgOTAgWiIgZmlsbD0iI2QxZDVkYiIgc3Ryb2tlPSIjNGI1NTYzIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+`;

const Features = () => {
  const navigate = useNavigate();

  const [playerPos, setPlayerPos] = useState({ x: 10, y: 40 });
  const [score, setScore] = useState(0);
  const [coinActive, setCoinActive] = useState(true);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    let start = null;
    let animId = null;

    const animate = (timestamp) => {
      if (!start) start = timestamp;
      const elapsed = (timestamp - start) % 5500; // 5.5 second loop

      let x = 10;
      let y = 40;
      let active = true;
      let currentScore = 0;
      let popup = false;

      if (elapsed < 1500) {
        x = 10 + (elapsed / 1500) * 25;
      } else if (elapsed < 2500) {
        const progress = (elapsed - 1500) / 1000;
        x = 35 + progress * 20;
        y = 40 + Math.sin(progress * Math.PI) * 90;
      } else if (elapsed < 4000) {
        const progress = (elapsed - 2500) / 1500;
        x = 55 + progress * 20;
        if (progress < 0.6) {
          const p = progress / 0.6;
          y = 40 + Math.sin(p * Math.PI / 2) * 110;
        } else {
          y = 90;
        }

        if (x >= 66) {
          active = false;
          currentScore = 1;
          if (x < 72) {
            popup = true;
          }
        }
      } else if (elapsed < 5000) {
        const progress = (elapsed - 4000) / 1000;
        x = 75 + progress * 15;
        if (progress < 0.3) {
          y = 90;
        } else if (progress < 0.6) {
          const fallProgress = (progress - 0.3) / 0.3;
          y = 90 - fallProgress * 50;
        } else {
          y = 40;
        }
        active = false;
        currentScore = 1;
      } else {
        x = 90;
        y = 40;
        active = false;
        currentScore = 1;
      }

      setPlayerPos({ x, y });
      setCoinActive(active);
      setScore(currentScore);
      setShowPopup(popup);

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="bg-[#0b0f19] relative w-full overflow-hidden font-sans pb-16 sm:pb-24 md:pb-32">
      {/* Global Ambient Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none"></div>

      {/* =========================================
          SECTION 1: THE BACKBONE OF RAPID DEV
          ========================================= */}
      <section className="relative z-10 pt-16 sm:pt-24 md:pt-32 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-16 animate-fade-in-up">
          <div className="inline-block px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[10px] font-black uppercase tracking-widest mb-4 sm:mb-6 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            Performance Driven
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-black text-white italic tracking-tighter leading-tight drop-shadow-lg">
            The Backbone of <br />
            <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(59,130,246,0.4)]">Rapid Development</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm md:text-base font-bold uppercase tracking-wider sm:tracking-widest mt-4 sm:mt-6 max-w-2xl mx-auto">
            Engineered for speed, designed for creators, built entirely for the web.
          </p>
        </div>

        {/* The 3 Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Card 1 */}
          <div className="group relative bg-[#121622]/80 backdrop-blur-md rounded-3xl p-7 sm:p-10 border border-[#1e2538] hover:border-blue-500/50 hover:-translate-y-2 md:hover:-translate-y-4 shadow-xl hover:shadow-[0_30px_60px_rgba(59,130,246,0.2)] transition-all duration-500 overflow-hidden animate-fade-in-up">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-cyan-400 opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <h3 className="text-5xl sm:text-6xl md:text-7xl font-black text-white mb-2 tracking-tighter italic group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-cyan-400 transition-all duration-500">
              60%
            </h3>
            <h4 className="text-lg sm:text-xl font-black text-white mb-2">Faster Prototyping</h4>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">vs traditional coding</p>
            <div className="mt-6 sm:mt-8 h-1 w-full bg-[#1e2538] rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 w-[60%] group-hover:w-[100%] transition-all duration-1000 ease-out"></div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group relative bg-[#121622]/80 backdrop-blur-md rounded-3xl p-7 sm:p-10 border border-[#1e2538] hover:border-emerald-500/50 hover:-translate-y-2 md:hover:-translate-y-4 shadow-xl hover:shadow-[0_30px_60px_rgba(16,185,129,0.2)] transition-all duration-500 overflow-hidden animate-fade-in-up" style={{ animationDelay: '150ms' }}>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-cyan-400 opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <h3 className="text-5xl sm:text-6xl md:text-7xl font-black text-white mb-2 tracking-tighter italic group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-emerald-400 group-hover:to-cyan-400 transition-all duration-500">
              100%
            </h3>
            <h4 className="text-lg sm:text-xl font-black text-white mb-2">Web-Native Platform</h4>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">No install required</p>
            <div className="mt-6 sm:mt-8 h-1 w-full bg-[#1e2538] rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 w-full"></div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group relative bg-[#121622]/80 backdrop-blur-md rounded-3xl p-7 sm:p-10 border border-[#1e2538] hover:border-purple-500/50 hover:-translate-y-2 md:hover:-translate-y-4 shadow-xl hover:shadow-[0_30px_60px_rgba(168,85,247,0.2)] transition-all duration-500 overflow-hidden animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500 opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <h3 className="text-5xl sm:text-6xl md:text-7xl font-black text-white mb-2 tracking-tighter italic group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-500">
              12K+
            </h3>
            <h4 className="text-lg sm:text-xl font-black text-white mb-2">Games Created</h4>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">By developers worldwide</p>
            <div className="mt-6 sm:mt-8 h-1 w-full bg-[#1e2538] rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 w-[85%] group-hover:w-[100%] transition-all duration-1000 ease-out"></div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 2: BUILD WITHOUT LIMITS
          ========================================= */}
      <section className="relative z-10 pt-20 sm:pt-32 md:pt-40 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-[10px] font-black uppercase tracking-widest mb-4 sm:mb-6 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            Powerful Features
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-black text-white italic tracking-tighter leading-tight drop-shadow-lg">
            Build Games <br />
            Without Limits
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm md:text-base font-bold uppercase tracking-wider sm:tracking-widest mt-4 sm:mt-6 max-w-2xl mx-auto">
            Everything you need to create, test, and publish professional 2D games — all in one platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {[
            { title: "Visual Scripting", desc: "Create complex game logic using our intuitive event-action system. No syntax, just results.", icon: <Code2 />, color: "blue" },
            { title: "Browser Based", desc: "No installation required. Develop and play your games directly in any modern browser.", icon: <Globe />, color: "cyan" },
            { title: "Rapid Deployment", desc: "Export and share your games 60% faster than traditional development methods.", icon: <Rocket />, color: "purple" }
          ].map((feature, idx) => (
            <div key={idx} className={`group bg-[#121622]/80 backdrop-blur-md border border-[#1e2538] hover:border-${feature.color}-500/50 rounded-3xl p-7 sm:p-10 hover:-translate-y-2 shadow-lg hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-all duration-500 relative overflow-hidden`}>
              {/* Ambient card glow */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-${feature.color}-500/10 blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}></div>

              <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#080b13] border border-[#1e2538] flex items-center justify-center text-${feature.color}-400 mb-6 sm:mb-8 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(0,0,0,0.5)] group-hover:border-${feature.color}-500/30 transition-all duration-300 relative z-10`}>
                {feature.icon}
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tighter mb-3 sm:mb-4 relative z-10">{feature.title}</h3>
              <p className="text-slate-400 font-medium text-sm leading-relaxed mb-4 sm:mb-8 relative z-10">{feature.desc}</p>


            </div>
          ))}
        </div>
      </section>

      {/* =========================================
          SECTION 3: BUILD ONCE, SHIP EVERYWHERE
          ========================================= */}
      <section className="relative z-10 pt-20 sm:pt-32 md:pt-40 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left Text & Fake Window */}
          <div className="space-y-6 sm:space-y-8">
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-black text-white italic tracking-tighter leading-tight drop-shadow-lg">
              Build Once, <br />
              <span className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">Ship Everywhere</span>
            </h2>
            <p className="text-slate-400 font-bold uppercase tracking-wider sm:tracking-widest text-xs sm:text-sm leading-relaxed">
              Visual Engine handles cross-platform deployment automatically. Your games run at full performance in any modern browser — zero configuration.
            </p>

            {/* CSS Mockup OS Window (Game Engine Live Preview) */}
            <div className="mt-8 sm:mt-12 bg-[#080b13] border border-[#1e2538] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] group hover:border-cyan-500/30 transition-colors duration-500 relative">
              {/* Fake Window Header */}
              <div className="bg-[#121622] px-4 py-3 flex items-center justify-between border-b border-[#1e2538]">
                <div className="flex gap-2">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500 shadow-[0_0_5px_#ef4444]"></div>
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-400 shadow-[0_0_5px_#facc15]"></div>
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-500 shadow-[0_0_5px_#10b981]"></div>
                </div>
                <div className="text-[9px] sm:text-[10px] font-black uppercase text-slate-500 tracking-widest">Game Preview</div>
                <div className="flex items-center gap-2 text-[9px] sm:text-[10px] font-black uppercase text-cyan-400 tracking-widest">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span> LIVE
                </div>
              </div>

              {/* Fake Game Canvas Content */}
              <div className="relative h-[220px] sm:h-[260px] md:h-[300px] w-full bg-[#0d121f] overflow-hidden rounded-b-2xl group-hover:scale-[1.02] transition-all duration-700 border-t border-slate-800/80">
                <style>{`
                  @keyframes slideLeft {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                  }
                  .animate-slide-left {
                    animation: slideLeft 12s linear infinite;
                  }
                `}</style>

                {/* Parallax Scrolling Hills Background */}
                <div className="absolute bottom-[38px] left-0 right-0 h-16 opacity-15 flex items-end">
                  <svg className="w-[200%] h-full fill-cyan-400 animate-slide-left" viewBox="0 0 1600 100" preserveAspectRatio="none">
                    <path d="M 0 80 Q 200 20 400 80 T 800 80 T 1200 80 T 1600 80 L 1600 100 L 0 100 Z" />
                  </svg>
                </div>

                {/* HUD Overlay inside fake game */}
                <div className="absolute top-4 left-4 flex gap-3 text-[9px] font-black uppercase tracking-widest text-slate-400 font-mono z-20">
                  <div className="flex items-center gap-1.5 bg-[#0b0f19]/80 border border-slate-700/50 px-2.5 py-1.5 rounded-lg backdrop-blur">
                    <span className="text-cyan-400">Score:</span> <span>{score}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-[#0b0f19]/80 border border-slate-700/50 px-2.5 py-1.5 rounded-lg backdrop-blur">
                    <span className="text-pink-500">Lives:</span> <span className="text-pink-400 font-sans">❤️❤️❤️</span>
                  </div>
                </div>

                {/* Static Ground */}
                <div className="absolute bottom-0 left-0 right-0 h-[40px] z-10" style={{ backgroundImage: `url(${platformSvg})`, backgroundSize: '160px 40px', imageRendering: 'pixelated' }} />

                {/* Spikes hazard at x: 42% */}
                <img
                  src={spikeSvg}
                  alt="Hazard"
                  className="absolute bottom-[38px] left-[42%] w-[48px] h-[24px] z-10"
                  style={{ imageRendering: 'pixelated' }}
                />

                {/* Floating Platform at left: 55% to 75% */}
                <div
                  className="absolute bottom-[80px] left-[55%] w-[20%] h-[20px] z-10"
                  style={{ backgroundImage: `url(${platformSvg})`, backgroundSize: '100% 100%', imageRendering: 'pixelated' }}
                />

                {/* Floating Gold Coin at x: 67% */}
                {coinActive && (
                  <img
                    src={coinSvg}
                    alt="Coin"
                    className="absolute bottom-[115px] left-[66%] w-7 h-7 animate-pulse z-10"
                    style={{ imageRendering: 'pixelated' }}
                  />
                )}

                {/* Floating "+1 Score" pop-up */}
                {showPopup && (
                  <div className="absolute bottom-[145px] left-[68%] text-cyan-400 font-black text-[10px] font-mono animate-bounce z-20">
                    +1
                  </div>
                )}

                {/* Animated Player Character */}
                <svg
                  className="absolute w-[44px] h-[44px] z-20"
                  style={{
                    left: `${playerPos.x}%`,
                    bottom: `${playerPos.y}px`,
                    transform: 'translateX(-50%)'
                  }}
                  viewBox="0 0 100 100"
                >
                  <circle cx="50" cy="50" r="30" fill="#fca5a5" stroke="#000" strokeWidth="4" />
                  <path d="M 20 40 Q 50 10 80 40 Z" fill="#ef4444" stroke="#000" strokeWidth="4" />
                  <path d="M 15 40 L 85 40" stroke="#000" strokeWidth="8" strokeLinecap="round" />
                  <circle cx="40" cy="45" r="5" fill="#000" />
                  <circle cx="60" cy="45" r="5" fill="#000" />
                  <path d="M 40 60 Q 50 70 60 60" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" />
                  <path d="M 40 80 L 30 95 L 45 95 Z" fill="#3b82f6" stroke="#000" strokeWidth="3" />
                  <path d="M 60 80 L 70 95 L 55 95 Z" fill="#3b82f6" stroke="#000" strokeWidth="3" />
                </svg>

                {/* Scanline Grid overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0),rgba(255,255,255,0)_50%,rgba(0,0,0,0.15)_50%,rgba(0,0,0,0.15))] bg-[size:100%_4px] pointer-events-none opacity-20 z-30"></div>
              </div>
            </div>
          </div>

          {/* Right Spec Sheet / Terminal */}
          <div className="space-y-6 lg:pl-8">

            <div className="flex flex-col gap-4">
              {[
                { name: "Drag & Drop Editor", stat: "ACTIVE", color: "blue", active: true },
                { name: "Phaser.js Renderer", stat: "WEBGL", color: "blue", active: false },
                { name: "Physics Engine", stat: "ENABLED", color: "blue", active: false },
                { name: "Deploy Target", stat: "BROWSER", color: "blue", active: false }
              ].map((spec, idx) => (
                <div key={idx} className={`flex items-center justify-between gap-2 p-4 sm:p-5 rounded-xl border transition-all duration-300 font-mono text-[10px] sm:text-xs uppercase tracking-widest ${spec.active ? 'bg-blue-500/10 border-blue-500/30 text-blue-400 shadow-[inset_0_0_20px_rgba(59,130,246,0.1)]' : 'bg-[#121622]/80 border-[#1e2538] text-slate-500 hover:border-blue-500/30 hover:bg-[#121622] hover:text-blue-400'}`}>
                  <div className="flex items-center gap-2.5 sm:gap-3 font-black min-w-0">
                    <span className={`w-1.5 h-1.5 shrink-0 bg-blue-500 ${spec.active ? 'shadow-[0_0_8px_#3b82f6] animate-pulse' : ''} rotate-45`}></span>
                    <span className="truncate">{spec.name}</span>
                  </div>
                  <span className="font-bold shrink-0">{spec.stat}</span>
                </div>
              ))}
            </div>

            {/* Testimonial Panel */}
            <div className="mt-8 p-8 bg-[#121622]/80 backdrop-blur-md rounded-2xl border border-[#1e2538] hover:border-cyan-500/30 transition-colors shadow-lg">
              <p className="text-slate-300 italic text-sm leading-relaxed mb-6 font-mono border-l-4 border-cyan-500 pl-4">
                "VisualEngine removed every technical barrier between my ideas and a playable game."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#080b13] border border-[#1e2538] flex items-center justify-center font-black text-cyan-400 text-xs">U</div>
                <div>
                  <div className="text-white text-xs font-black tracking-widest uppercase">User</div>
                  <div className="text-slate-500 text-[10px] font-bold tracking-widest uppercase">SZABIST University</div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};

export default Features;