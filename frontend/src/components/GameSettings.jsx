import React from 'react';
import Sidebar from './Sidebar';

const GameSettings = ({ user }) => {
  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden">
      <Sidebar user={user} />
      <main className="flex-1 overflow-y-auto p-12">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-black uppercase italic tracking-tighter text-slate-900">
            Game <span className="text-blue-600">Settings</span>
          </h1>
          <p className="text-slate-500 font-medium mt-2 uppercase text-[10px] tracking-[0.25em]">
            Global Project Configurations & Build Targets
          </p>
          
          <div className="mt-12 p-8 border-2 border-dashed border-slate-200 rounded-[2.5rem] text-center text-slate-400 font-bold uppercase italic">
            Configuration Module Loading...
          </div>
        </div>
      </main>
    </div>
  );
};

export default GameSettings;