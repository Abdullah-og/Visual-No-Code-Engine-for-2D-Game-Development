import React from 'react';
import { Link } from "react-router-dom";

const Footer = () => {
  const nav = {
    Products: ['Web Editor', 'Game Showcase', 'Asset Library', 'Templates'],
    Engine: ['Logic Builder', 'Visual Scripting', 'Documentation', 'FAQ'],
    Community: ['Game Assets', 'Forums', 'Tutorials', 'Discord'],
  };

  const socials = [
    { label: 'GH', d: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12' },
    { label: 'DC', d: 'M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.014.043.031.056a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z' },
    { label: 'TW', d: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z' },
    { label: 'YT', d: 'M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z' },
  ];

  return (
    <footer className="bg-[#0b0f19] py-16 px-6 lg:px-12 border-t border-slate-800 relative z-10 font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-12 lg:gap-24">

        {/* Brand Area */}
        <div className="max-w-xs">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-gradient-to-tr from-cyan-400 to-pink-500 rounded-lg flex items-center justify-center font-bold text-[#0b0f19] text-xs shadow-[0_0_15px_rgba(34,211,238,0.2)]">VE</div>
            <span className="font-bold text-white text-lg tracking-wide">Visual Engine</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            Empowering creators to build high-performance 2D games with no-code visual tools in the browser.
          </p>
          <div className="inline-flex flex-col bg-[#11141e] border border-slate-800 rounded-lg px-4 py-3">
            <span className="text-slate-500 text-[10px] tracking-widest uppercase font-bold mb-1">Origin</span>
            <span className="text-slate-300 text-xs">Pakistan — SZABIST University</span>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 w-full md:flex-1">
          {Object.entries(nav).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-6">{section}</h4>
              <ul className="space-y-4">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Connect & Status */}
        <div className="w-full md:w-64 shrink-0">
          <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-6">Connect</h4>
          <div className="flex gap-4 mb-8">
            {socials.map(({ label, d }) => (
              <button key={label} className="w-10 h-10 rounded-lg border border-slate-800 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/5 transition-colors" title={label}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d={d} /></svg>
              </button>
            ))}
          </div>

          <div className="bg-[#11141e] border border-slate-800 rounded-xl p-4 shadow-lg shadow-black/20">
            <span className="text-slate-500 text-[10px] tracking-widest uppercase font-bold block mb-4">Engine Status</span>
            {[{ l: 'API', s: 'Online', c: 'bg-emerald-400', tc: 'text-emerald-400' }, { l: 'Renderer', s: 'Online', c: 'bg-emerald-400', tc: 'text-emerald-400' }, { l: 'Assets', s: 'Online', c: 'bg-emerald-400', tc: 'text-emerald-400' }, { l: 'Build', s: 'Stable', c: 'bg-amber-400', tc: 'text-amber-400' }].map(({ l, s, c, tc }) => (
              <div key={l} className="flex justify-between items-center mb-3 last:mb-0">
                <span className="text-slate-400 text-xs">{l}</span>
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${c} shadow-[0_0_8px_currentColor] ${tc}`}></div>
                  <span className={`text-[10px] tracking-widest uppercase font-bold ${tc}`}>{s}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom Copyright */}
      <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-slate-500 text-xs">© 2026 Visual Engine. All rights reserved.</span>
        <div className="flex gap-6">
  <Link to="/terms" className="text-slate-500 hover:text-white transition-colors text-[10px] uppercase tracking-widest font-bold">
    Terms of Service
  </Link>

  <Link to="/privacy" className="text-slate-500 hover:text-white transition-colors text-[10px] uppercase tracking-widest font-bold">
    Privacy Policy
  </Link>

  
</div>
      </div>
    </footer>
  );
};

export default Footer;