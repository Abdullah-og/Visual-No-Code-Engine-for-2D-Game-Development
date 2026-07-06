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

  return (
    <aside className="group w-[80px] hover:w-[260px] bg-gradient-to-b from-[#111422] to-[#080b13] relative flex flex-col items-center hover:items-start py-6 border-r border-[#1e2538] hover:border-cyan-500/30 shadow-[5px_0_20px_rgba(34,211,238,0.03)] hover:shadow-[15px_0_30px_rgba(34,211,238,0.15)] z-[100] h-screen sticky top-0 font-sans transition-all duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none mix-blend-screen"></div>


      {/* Navigation Space */}
      <nav className="flex flex-col gap-4 w-full px-4">

        <NavLink
          to="/dashboard"
          className={({ isActive }) => `relative w-full h-12 flex items-center shrink-0 rounded-2xl transition-all duration-200 overflow-hidden ${isActive ? 'bg-[#151a23] text-cyan-400 border border-[#222838] shadow-[0_0_20px_rgba(34,211,238,0.2)] drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]' : 'text-slate-500 hover:text-white hover:bg-[#11141e]'}`}
        >
          <div className="w-[48px] shrink-0 flex justify-center"><LayoutGrid size={20} className="group-hover:scale-110 transition-transform duration-300" /></div>
          <span className="font-bold text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500 whitespace-nowrap">Dashboard</span>
        </NavLink>

        <NavLink
          to="/templates"
          className={({ isActive }) => `relative w-full h-12 flex items-center shrink-0 rounded-2xl transition-all duration-200 overflow-hidden ${isActive ? 'bg-[#151a23] text-cyan-400 border border-[#222838] shadow-[0_0_20px_rgba(34,211,238,0.2)] drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]' : 'text-slate-500 hover:text-white hover:bg-[#11141e]'}`}
        >
          <div className="w-[48px] shrink-0 flex justify-center"><Folder size={20} className="group-hover:scale-110 transition-transform duration-300" /></div>
          <span className="font-bold text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500 whitespace-nowrap">Templates</span>
        </NavLink>

        <NavLink
          to={lastProjectId ? `/editor/${lastProjectId}` : "/dashboard"}
          className={({ isActive }) => `relative w-full h-12 flex items-center shrink-0 rounded-2xl transition-all duration-200 overflow-hidden ${isActive ? 'bg-[#151a23] text-cyan-400 border border-[#222838] shadow-[0_0_20px_rgba(34,211,238,0.2)] drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]' : 'text-slate-500 hover:text-white hover:bg-[#11141e]'}`}
        >
          <div className="w-[48px] shrink-0 flex justify-center"><Code size={20} className="group-hover:scale-110 transition-transform duration-300" /></div>
          <span className="font-bold text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500 whitespace-nowrap">Code Editor</span>
        </NavLink>

        <NavLink
          to="/assets"
          className={({ isActive }) => `relative w-full h-12 flex items-center shrink-0 rounded-2xl transition-all duration-200 overflow-hidden ${isActive ? 'bg-[#151a23] text-cyan-400 border border-[#222838] shadow-[0_0_20px_rgba(34,211,238,0.2)] drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]' : 'text-slate-500 hover:text-white hover:bg-[#11141e]'}`}
        >
          <div className="w-[48px] shrink-0 flex justify-center"><ShoppingBag size={20} className="group-hover:scale-110 transition-transform duration-300" /></div>
          <span className="font-bold text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500 whitespace-nowrap">Asset Store</span>
        </NavLink>

        <NavLink
          to="/game-settings"
          className={({ isActive }) => `relative w-full h-12 flex items-center shrink-0 rounded-2xl transition-all duration-200 overflow-hidden ${isActive ? 'bg-[#151a23] text-cyan-400 border border-[#222838] shadow-[0_0_20px_rgba(34,211,238,0.2)] drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]' : 'text-slate-500 hover:text-white hover:bg-[#11141e]'}`}
        >
          <div className="w-[48px] shrink-0 flex justify-center"><Sliders size={20} className="group-hover:scale-110 transition-transform duration-300" /></div>
          <span className="font-bold text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500 whitespace-nowrap">Game Config</span>
        </NavLink>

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
  );
};

export default Sidebar;