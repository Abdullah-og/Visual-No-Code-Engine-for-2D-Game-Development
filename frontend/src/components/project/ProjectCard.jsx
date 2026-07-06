import React from 'react';
import { Settings, Trash2 } from 'lucide-react';

const ProjectCard = ({ project, idx, openProjectSettings, deleteProject, navigate }) => {
  // This is a placeholder array for images if your project doesn't have one yet
  const dummyThumbnails = [
    "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=500",
    "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=500"
  ];

  return (
    <div 
      className="bg-[#121622]/80 backdrop-blur-sm border border-[#1e2538] hover:border-cyan-500/50 rounded-2xl overflow-hidden transition-all duration-500 group flex flex-col relative hover:-translate-y-4 hover:scale-[1.02] hover:shadow-[0_20px_50px_rgba(34,211,238,0.2)] animate-fade-in-up"
      style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'both' }}
    >
      
      {/* 1. Floating Action Buttons (Settings & Delete) */}
      <div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button 
          onClick={(e) => openProjectSettings(e, project)} 
          className="w-9 h-9 rounded-xl bg-black/60 backdrop-blur-md text-white flex items-center justify-center hover:bg-cyan-500 hover:text-black hover:scale-125 shadow-lg border border-white/10 transition-all duration-300"
        >
          <Settings size={16} className="group-hover:rotate-90 transition-transform duration-500" />
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); deleteProject(project.id); }} 
          className="w-9 h-9 rounded-xl bg-black/60 backdrop-blur-md text-white flex items-center justify-center hover:bg-pink-500 hover:text-black hover:scale-125 shadow-lg border border-white/10 transition-all duration-300"
        >
          <Trash2 size={16} className="group-hover:scale-110 transition-transform duration-300" />
        </button>
      </div>

      {/* 2. Thumbnail Image Area */}
      <div className="h-44 md:h-52 bg-[#080b13] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#121622] via-[#121622]/40 to-transparent z-10"></div>
        <img 
          src={project.thumbnail || dummyThumbnails[idx % dummyThumbnails.length]} 
          alt="Project Thumbnail" 
          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out"
        />
      </div>
      
      {/* 3. Project Content (Name & Tags) */}
      <div className="p-6 md:p-8 flex-1 flex flex-col relative z-20 -mt-6">
        <h3 className="text-2xl font-black text-white tracking-tight mb-3 line-clamp-1 group-hover:text-cyan-400 transition-colors drop-shadow-md">
          {project.project_name}
        </h3>
        
        <div className="flex flex-wrap gap-2 mb-8">
          <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded shadow-[inset_0_0_10px_rgba(34,211,238,0.2)]">1080p</span>
          <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded shadow-[inset_0_0_10px_rgba(16,185,129,0.2)]">60 FPS</span>
          <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 bg-pink-500/10 text-pink-400 border border-pink-500/30 rounded shadow-[inset_0_0_10px_rgba(236,72,153,0.2)]">2D Physics</span>
        </div>

        {/* 4. Main Action Button */}
        <div className="mt-auto relative w-full group/btn">
          <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-pink-500 rounded-xl blur-lg opacity-20 group-hover/btn:opacity-80 group-hover/btn:animate-pulse transition duration-500"></div>
          <button 
            onClick={() => navigate(`/editor/${project.id}`)}
            className="relative w-full overflow-hidden bg-[#0b0f19] border border-[#2a3042] group-hover/btn:border-cyan-400 py-3.5 rounded-xl text-cyan-400 group-hover/btn:text-white text-[11px] font-black tracking-widest uppercase transition-all hover:scale-105 active:scale-95"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent -translate-x-[200%] group-hover/btn:animate-shine"></div>
            <span className="relative z-10 flex items-center justify-center gap-2">
              Open Workstation
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;