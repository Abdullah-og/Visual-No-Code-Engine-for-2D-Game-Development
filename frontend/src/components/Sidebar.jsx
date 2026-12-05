import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  Folder,
  Code,
  ShoppingBag,
  Sliders,
  Settings
} from 'lucide-react';

const Sidebar = ({ user }) => {
  const navigate = useNavigate();
  const lastProjectId = localStorage.getItem('lastProjectId');

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', shortLabel: 'Home', icon: LayoutGrid },
    { to: '/templates', label: 'Templates', shortLabel: 'Templates', icon: Folder },
    { to: lastProjectId ? `/editor/${lastProjectId}` : '/dashboard', label: 'Code Editor', shortLabel: 'Editor', icon: Code },
    { to: '/assets', label: 'Asset Store', shortLabel: 'Store', icon: ShoppingBag },
    { to: '/game-settings', label: 'Game Config', shortLabel: 'Config', icon: Sliders },
  ];

  return (
    <>
      {/* Desktop / Tablet Vertical Sidebar */}
      <aside className="hidden md:flex group w-[80px] hover:w-[260px] shrink-0 bg-gradient-to-b from-[#111422] to-[#080b13] relative flex-col items-center hover:items-start py-6 border-r border-[#1e2538] hover:border-cyan-500/30 shadow-[5px_0_20px_rgba(34,211,238,0.03)] hover:shadow-[15px_0_30px_rgba(34,211,238,0.15)] z-[100] h-full sticky top-0 font-sans transition-all duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none mix-blend-screen"></div>

        {/* Navigation Space */}
        <nav className="flex flex-col gap-4 w-full px-4">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={label}
              to={to}
              className={({ isActive }) => `relative w-full h-12 flex items-center shrink-0 rounded-2xl transition-all duration-200 overflow-hidden ${isActive ? 'bg-[#151a23] text-cyan-400 border border-[#222838] shadow-[0_0_20px_rgba(34,211,238,0.2)] drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]' : 'text-slate-500 hover:text-white hover:bg-[#11141e]'}`}
            >
              <div className="w-[48px] shrink-0 flex justify-center"><Icon size={20} className="group-hover:scale-110 transition-transform duration-300" /></div>
              <span className="font-bold text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500 whitespace-nowrap">{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Settings Bottom */}
        <div className="mt-auto mb-4 w-full px-4">
          <NavLink
            to="/settings"
            className={({ isActive }) => `relative w-full h-12 flex items-center shrink-0 rounded-2xl transition-all duration-200 overflow-hidden ${isActive ? 'bg-[#151a23] text-cyan-400 border border-[#222838] shadow-[0_0_20px_rgba(34,211,238,0.2)] drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]' : 'text-slate-500 hover:text-white hover:bg-[#11141e]'}`}
          >
            <div className="w-[48px] shrink-0 flex justify-center"><Settings size={20} className="group-hover:rotate-90 transition-transform duration-500 ease-out" /></div>
            <span className="font-bold text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500 whitespace-nowrap">Settings</span>
          </NavLink>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Dock */}
      <nav className="flex md:hidden fixed bottom-0 left-0 right-0 z-[100] bg-[#080b13]/95 backdrop-blur-xl border-t border-[#1e2538] px-1 py-1.5 justify-around items-center shadow-[0_-8px_25px_rgba(0,0,0,0.6)] font-sans">
        {navItems.map(({ to, shortLabel, icon: Icon }) => (
          <NavLink
            key={shortLabel}
            to={to}
            className={({ isActive }) => `flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl gap-1 transition-all ${isActive ? 'text-cyan-400 bg-cyan-500/10' : 'text-slate-500 hover:text-white'}`}
          >
            <Icon size={18} />
            <span className="text-[9px] font-bold uppercase tracking-tight leading-none">{shortLabel}</span>
          </NavLink>
        ))}
        <NavLink
          to="/settings"
          className={({ isActive }) => `flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl gap-1 transition-all ${isActive ? 'text-cyan-400 bg-cyan-500/10' : 'text-slate-500 hover:text-white'}`}
        >
          <Settings size={18} />
          <span className="text-[9px] font-bold uppercase tracking-tight leading-none">Account</span>
        </NavLink>
      </nav>
    </>
  );
};

export default Sidebar;