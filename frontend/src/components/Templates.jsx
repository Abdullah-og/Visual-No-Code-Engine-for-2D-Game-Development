import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { Play, ShieldCheck, Zap, Box, Plus, X } from 'lucide-react';

import { useNavigate } from 'react-router-dom';
import { templates } from '../templates';

const Templates = ({ user }) => {
  const [showModal, setShowModal] = useState(false);
  const [customProjectName, setCustomProjectName] = useState('');
  const [customDescription, setCustomDescription] = useState('');

  const colors = ['cyan', 'pink', 'emerald', 'purple', 'yellow'];
  const templateList = Object.entries(templates)
    .filter(([key]) => key !== 'blank')
    .map(([key, temp], idx) => ({
      id: temp.id,
      keyId: key,
      name: temp.name,
      difficulty: idx % 2 === 0 ? 'Beginner' : 'Advanced',
      performance: 'High',
      color: colors[idx % colors.length]
    }));

  const navigate = useNavigate();

  const createProjectFromTemplate = async (templateId, projectName, description = null) => {
    try {
      const res = await fetch('http://localhost:4000/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.userId || user.id,
          project_name: projectName,
          description: description,
          template_id: templateId
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unable to create project.');
      
      navigate(`/editor/${data.projectId}`);
    } catch (err) {
      console.error('Error creating from template:', err.message);
    }
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!customProjectName.trim()) return;
    createProjectFromTemplate('blank', customProjectName, customDescription);
    setShowModal(false);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-57px)] md:h-[calc(100vh-69px)] bg-[#0b0f19] md:overflow-hidden font-sans">
      <Sidebar user={user} />
      
      <main className="flex-1 overflow-y-auto w-full relative pb-24 md:pb-0">
        {/* Ambient Dark Neon Background */}
        <div className="fixed inset-0 md:left-[80px] md:w-[calc(100%-80px)] z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>
          <div className="absolute top-[10%] right-[10%] w-[1000px] h-[1000px] rounded-full bg-cyan-500/20 blur-[150px] animate-slow-spin"></div>
          <div className="absolute bottom-[-10%] left-[20%] w-[800px] h-[800px] rounded-full bg-purple-500/10 blur-[120px] animate-slow-spin" style={{ animationDirection: 'reverse' }}></div>
          <div className="absolute inset-0 bg-cyan-900/5 mix-blend-screen"></div>
        </div>

        <div className="p-4 sm:p-6 md:p-12 max-w-7xl mx-auto relative z-10 animate-fade-in-up">
          <header className="mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl font-black uppercase italic tracking-tighter text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
              Build <span className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">Templates</span>
            </h1>
            <p className="text-slate-400 font-bold mt-2 sm:mt-3 uppercase text-[10px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.25em]">
              Select a foundational architecture for your next deployment
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Blank Template Card */}
            <div 
              onClick={() => setShowModal(true)}
              className="group bg-[#121622]/80 backdrop-blur-md border border-dashed border-[#1e2538] hover:border-cyan-500/50 rounded-2xl p-8 hover:-translate-y-3 hover:scale-[1.02] shadow-lg cursor-pointer flex flex-col items-center justify-center transition-all duration-500 relative overflow-hidden animate-fade-in-up min-h-[300px]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="w-20 h-20 bg-[#080b13] border border-[#1e2538] group-hover:border-cyan-500/50 rounded-full flex items-center justify-center mb-6 shadow-[inset_0_0_15px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] transition-all duration-500 relative z-10">
                <Plus className="text-slate-400 group-hover:text-cyan-400 group-hover:scale-125 transition-all duration-300" size={36} />
              </div>
              
              <h3 className="font-black text-2xl uppercase tracking-tighter text-white group-hover:text-cyan-400 transition-colors drop-shadow-md relative z-10 text-center">Start Blank</h3>
              <p className="text-slate-400 text-[11px] font-bold uppercase tracking-widest mt-4 text-center z-10">Empty Workspace</p>
            </div>

            {/* Standard Templates */}
            {templateList.map((temp, idx) => (
              <div 
                key={temp.id} 
                className={`group bg-[#121622]/80 backdrop-blur-md border border-[#1e2538] hover:border-${temp.color}-500/50 rounded-2xl p-8 hover:-translate-y-3 hover:scale-[1.02] shadow-lg hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-all duration-500 relative overflow-hidden animate-fade-in-up`}
                style={{ animationDelay: `${idx * 150}ms`, animationFillMode: 'both' }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br from-${temp.color}-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                <div className={`w-16 h-16 bg-[#080b13] border border-[#1e2538] group-hover:border-${temp.color}-500/30 rounded-2xl flex items-center justify-center mb-8 shadow-[inset_0_0_15px_rgba(0,0,0,0.5)] group-hover:shadow-[inset_0_0_20px_rgba(255,255,255,0.1)] transition-all duration-500 relative z-10`}>
                  <Box className={`text-slate-400 group-hover:text-${temp.color}-400 group-hover:scale-110 transition-all duration-300`} size={28} />
                </div>
                
                <h3 className={`font-black text-2xl uppercase tracking-tighter text-white mb-4 group-hover:text-${temp.color}-400 transition-colors drop-shadow-md relative z-10`}>{temp.name}</h3>
                
                <div className="flex flex-col gap-3 mb-10 relative z-10">
                  <div className="flex items-center gap-2 text-[11px] font-black uppercase text-slate-500 tracking-wider">
                    <ShieldCheck size={14} className="text-pink-500 drop-shadow-[0_0_5px_rgba(236,72,153,0.5)]" /> Complexity: <span className="text-white">{temp.difficulty}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-black uppercase text-slate-500 tracking-wider">
                    <Zap size={14} className="text-yellow-400 drop-shadow-[0_0_5px_rgba(250,204,21,0.5)]" /> Performance: <span className="text-white">{temp.performance}</span>
                  </div>
                </div>

                <button 
                  onClick={() => createProjectFromTemplate(temp.keyId, `${temp.name} Simulation`)}
                  className={`w-full relative overflow-hidden group/btn bg-[#080b13] border border-[#1e2538] py-4 rounded-xl text-[11px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all hover:scale-105 active:scale-95 hover:border-${temp.color}-500/50 shadow-inner z-10 block`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-${temp.color}-500/20 to-transparent -translate-x-[200%] group-hover/btn:animate-shine`}></div>
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    <Play size={16} className={`group-hover/btn:text-${temp.color}-400 transition-colors`} /> Initialize Template
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Template Modal */}
        {showModal && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in-up">
            <div className="bg-[#0b0f19] border border-cyan-500/30 rounded-3xl w-full max-w-lg p-6 sm:p-8 shadow-[0_0_50px_rgba(34,211,238,0.15)] relative overflow-hidden">
              <div className="absolute top-[-50px] left-[-50px] w-32 h-32 bg-cyan-500/20 blur-[50px] rounded-full pointer-events-none"></div>
              
              <div className="flex justify-between items-center mb-8 relative z-10">
                <div>
                  <h2 className="text-2xl font-black text-white tracking-tighter uppercase">New Project</h2>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">Initialize Blank Canvas</p>
                </div>
                <button onClick={() => setShowModal(false)} className="text-slate-500 hover:text-white p-2 bg-[#121622] rounded-xl border border-[#1e2538] transition-colors">
                  <X size={16}/>
                </button>
              </div>

              <form onSubmit={handleCustomSubmit} className="relative z-10 space-y-5">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Project Name</label>
                  <input
                    type="text"
                    required
                    value={customProjectName}
                    onChange={(e) => setCustomProjectName(e.target.value)}
                    className="w-full bg-[#121622] border border-[#1e2538] focus:border-cyan-500/50 text-white text-sm rounded-xl px-4 py-3 outline-none transition-colors"
                    placeholder="e.g. My Awesome Game"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Description (Optional)</label>
                  <textarea
                    value={customDescription}
                    onChange={(e) => setCustomDescription(e.target.value)}
                    className="w-full bg-[#121622] border border-[#1e2538] focus:border-cyan-500/50 text-white text-sm rounded-xl px-4 py-3 outline-none transition-colors h-24 resize-none"
                    placeholder="Brief description of your project..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={!customProjectName.trim()}
                  className="w-full py-3.5 bg-cyan-500 hover:bg-cyan-400 text-black rounded-xl text-xs font-black uppercase tracking-widest transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-4 shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)]"
                >
                  Create Project
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Templates;