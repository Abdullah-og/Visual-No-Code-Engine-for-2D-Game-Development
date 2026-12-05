import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../Sidebar';
import {
  Plus,
  Trash2,
  Settings,
  X,
  Search,
  Bell,
  User,
  Folder,
  HardDrive,
  Box,
  Activity,
  Terminal,
  Zap,
  ArrowRight,
  LayoutGrid,
  Cloud
} from 'lucide-react';

const Dashboard = ({ user }) => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [newProjectName, setNewProjectName] = useState('');
  const [newTemplateId, setNewTemplateId] = useState('coin_collector');
  const [loading, setLoading] = useState(true);
  const [dashboardStats, setDashboardStats] = useState({ storage: '0 Bytes', assets: 0, latency: '0ms' });
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [fieldError, setFieldError] = useState('');
  const [deleteModal, setDeleteModal] = useState({ visible: false, projectId: null, projectName: '' });
  const [toast, setToast] = useState({ message: '', type: '', visible: false });

  const showToast = (message, type = 'info', duration = 3000) => {
    setToast({ message, type, visible: true });
    setTimeout(() => setToast(prev => ({ ...prev, visible: false })), duration);
  };


  useEffect(() => {
    if (user?.id || user?.userId) {
        fetchProjects();
        fetchDashboardStats();
    }
  }, [user]);

  const filteredProjects = useMemo(() => {
    return projects.filter(project =>
      project.project_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (project.description && project.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [searchTerm, projects]);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const userId = user.userId || user.id;
      const res = await fetch(`http://localhost:4000/projects/${userId}`);
      if (!res.ok) throw new Error('Failed to fetch projects');
      const data = await res.json();
      setProjects(data);
    } catch (err) {
      console.error('Error fetching projects:', err);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchDashboardStats = async () => {
    const startTime = performance.now();
    try {
      const userId = user.userId || user.id;
      const res = await fetch(`http://localhost:4000/assets/user/${userId}`);
      const endTime = performance.now();
      const latency = Math.round(endTime - startTime) + 'ms';

      if (res.ok) {
        const data = await res.json();
        const count = data.length;
        
        let totalBytes = 0;
        data.forEach(asset => {
            const parts = asset.size.split(' ');
            if (parts.length === 2) {
                const num = parseFloat(parts[0]);
                const unit = parts[1];
                if (unit === 'KB') totalBytes += num * 1024;
                else if (unit === 'MB') totalBytes += num * 1024 * 1024;
                else if (unit === 'GB') totalBytes += num * 1024 * 1024 * 1024;
                else totalBytes += num;
            }
        });
        
        const formatSize = (bytes) => {
            if (bytes === 0) return '0 Bytes';
            const k = 1024;
            const sizes = ['Bytes', 'KB', 'MB', 'GB'];
            const i = Math.floor(Math.log(bytes) / Math.log(k));
            return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
        };
        
        setDashboardStats({ storage: formatSize(totalBytes), assets: count, latency });
      }
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  const createProject = async () => {
    if (!newProjectName) {
      setFieldError('Please enter a project name');
      return;
    }
    try {
      const res = await fetch('http://localhost:4000/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.userId || user.id,
          project_name: newProjectName,
          description: null,
          template_id: newTemplateId
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unable to create project. Please retry.');

      setIsCreateModalOpen(false);
      showToast('Project created successfully!', 'success');
      navigate(`/editor/${data.projectId}`);
    } catch (err) {
      showToast('Error creating project: ' + err.message, 'error');
    }
  };

  const createProjectFromTemplate = async (templateId, templateName) => {
    try {
      const res = await fetch('http://localhost:4000/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.userId || user.id,
          project_name: `${templateName} Simulation`,
          description: null,
          template_id: templateId
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unable to create project.');
      
      showToast('Template project generated!', 'success');
      navigate(`/editor/${data.projectId}`);
    } catch (err) {
      showToast('Error creating from template: ' + err.message, 'error');
    }
  };

  const confirmDeleteProject = (id, projectName) => {
    setDeleteModal({ visible: true, projectId: id, projectName });
  };

  const handleDeleteYes = async () => {
    try {
      const res = await fetch(`http://localhost:4000/projects/${deleteModal.projectId}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete project');
      fetchProjects();
      showToast('Project deleted successfully', 'success'); // optional toast
    } catch (err) {
      showToast('Error deleting project', 'error');
    } finally {
      setDeleteModal({ visible: false, projectId: null, projectName: '' });
    }
  };

  const handleDeleteNo = () => {
    setDeleteModal({ visible: false, projectId: null, projectName: '' });
  };

  const openProjectSettings = (e, project) => {
    e.stopPropagation();
    navigate(`/project-settings/${project.id}`);
  };

  if (!user) {
    return (
      <div className="h-screen bg-[#0b0f19] flex items-center justify-center text-cyan-400 font-black italic tracking-widest animate-pulse">
        BOOTING ENGINE...
      </div>
    );
  }

  // Pre-defined random thumbnails for dummy projects
  const dummyThumbnails = [
    "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000&auto=format&fit=crop"
  ];

return (
  <div className="flex flex-col md:flex-row min-h-[calc(100vh-57px)] md:h-[calc(100vh-69px)] bg-[#0b0f19] md:overflow-hidden font-sans">
    <Sidebar user={user} />

    <main className="flex-1 overflow-y-auto w-full relative pb-24 md:pb-0">
      {toast.visible && (
        <div
          className={`
      fixed top-6 right-6 z-[999] min-w-[220px] max-w-xs px-4 py-3 rounded-lg shadow-lg text-white text-sm font-medium
      flex items-center gap-2 border-l-4
      transition-all transform duration-300
      ${toast.type === 'success' ? 'bg-[#1e2538] border-l-emerald-400' : ''}
      ${toast.type === 'error' ? 'bg-[#1e2538] border-l-pink-500' : ''}
      ${toast.type === 'info' ? 'bg-[#1e2538] border-l-cyan-400' : ''}
    `}
          style={{ opacity: toast.visible ? 1 : 0, transform: toast.visible ? 'translateY(0)' : 'translateY(-20px)' }}
        >
          {toast.message}
        </div>
      )}

      {deleteModal.visible && (
        <div className="fixed inset-0 z-[200] flex items-start justify-center pt-24 bg-black/50 backdrop-blur-md animate-in fade-in duration-300">
          <div className="relative w-full max-w-[400px] bg-[#0c0f1e] rounded-3xl border border-[#1f2235] shadow-[0_15px_50px_rgba(0,0,0,0.8)] overflow-hidden">

            <div className="absolute -top-16 -right-16 w-[200px] h-[200px] rounded-full bg-gradient-to-tr from-orange-500 via-red-500 to-pink-500 opacity-20 blur-3xl animate-spin-slow pointer-events-none"></div>

            <div className="p-6 relative z-10 text-center">
              <h2 className="text-2xl font-extrabold text-white mb-2 drop-shadow-lg">Confirm Deletion</h2>
              <p className="text-sm text-slate-400 mb-6">
                Are you sure you want to delete <span className="font-bold text-white">{deleteModal.projectName}</span>?
              </p>

              <div className="flex justify-center gap-4">
                <button
                  onClick={() => setDeleteModal({ visible: false, projectId: null, projectName: '' })}
                  className="px-6 py-2 rounded-xl text-slate-400 hover:text-white font-bold text-xs tracking-widest transition-colors border border-white/10 bg-[#11141e] shadow-inner"
                >
                  Cancel
                </button>

                <button
                  onClick={handleDeleteYes}
                  className="relative px-6 py-2 rounded-xl text-white font-black text-xs tracking-widest uppercase overflow-hidden transition-all group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-orange-500 to-red-600 rounded-xl blur opacity-60 group-hover:opacity-90 transition-all duration-300"></div>
                  <span className="relative z-10">Yes, Delete</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* UPDATED BACKGROUND (Templates Style) */}
      <div className="fixed inset-0 md:left-[80px] md:w-[calc(100%-80px)] z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>

        <div className="absolute top-[10%] right-[10%] w-[1000px] h-[1000px] rounded-full bg-cyan-500/20 blur-[150px] animate-slow-spin"></div>

        <div className="absolute bottom-[-10%] left-[20%] w-[800px] h-[800px] rounded-full bg-purple-500/10 blur-[120px] animate-slow-spin" style={{ animationDirection: 'reverse' }}></div>

        <div className="absolute inset-0 bg-cyan-900/5 mix-blend-screen"></div>
      </div>

      {/* HEADER UPDATED */}
      <header className="px-4 sm:px-6 md:px-10 py-3 border-b border-[#1e2538] flex flex-col md:flex-row md:items-center justify-between sticky top-0 bg-[#0b0f19]/70 backdrop-blur-2xl z-40 gap-3 md:gap-0">
        <div className="flex items-center gap-3 hidden md:flex">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></div>
            <span className="text-[10px] font-black uppercase text-emerald-400 tracking-widest">Active</span>
          </div>
          <div className="px-3 py-1.5 bg-[#111624] border border-[#1e2538] rounded-lg">
            <span className="text-[10px] font-black text-white tracking-widest"><span className="text-cyan-500">v1.0.5</span></span>
          </div>
        </div>

        <div className="flex-1 max-w-lg md:px-6 w-full">
          <div className="relative">
            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search engine assets."
              className="w-full bg-[#11141e] border border-[#1e2538] rounded-xl py-2.5 pl-11 pr-4 text-xs font-medium text-white outline-none focus:border-cyan-500/50 transition-colors placeholder:text-slate-500"
            />
          </div>
        </div>

        <div className="hidden md:flex items-center gap-5 self-end md:self-auto"></div>
      </header>

      <div className="p-4 sm:p-6 md:p-8 w-full animate-fade-in-up">

        {/* METRICS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 text-white">
          {[
            { label: 'Active Projects', val: projects.length, color: 'cyan', icon: Folder },
            { label: 'Storage Used', val: dashboardStats.storage, color: 'pink', icon: HardDrive },
            { label: 'Global Assets', val: dashboardStats.assets, color: 'emerald', icon: Box },
            { label: 'System Latency', val: dashboardStats.latency, color: 'purple', icon: Activity }
          ].map((stat, i) => (
            <div key={i} className="bg-[#121622]/80 backdrop-blur-md border border-[#1e2538] rounded-xl p-3 flex items-center gap-2.5 sm:gap-3 relative overflow-hidden group hover:border-cyan-500/30 hover:shadow-[0_10px_25px_rgba(34,211,238,0.15)] transition-all duration-300 min-w-0">
              <div className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 bg-[#0b0f19] border border-[#1e2538] rounded-lg flex items-center justify-center text-cyan-400 relative z-10 group-hover:scale-110 transition-transform">
                <stat.icon size={16} className={`text-${stat.color}-400`} />
              </div>
              <div className="z-10 min-w-0">
                <p className="text-[7px] font-black uppercase tracking-[0.2em] text-slate-500 truncate">{stat.label}</p>
                <h3 className={`text-base sm:text-lg font-black tracking-tight text-${stat.color}-400 truncate`}>{stat.val}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* TITLE + BUTTON */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4 sm:gap-6 relative z-30">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tighter drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">Project Workstation</h1>
            <p className="text-[10px] font-medium text-slate-400 mt-0.5 uppercase tracking-widest">Baseline v1.0 / Deployment Ready</p>
          </div>

          {/* 🔥 NEW BUTTON */}
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="relative group transition-all active:scale-95 w-full sm:w-auto"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-xl blur-md opacity-40 group-hover:opacity-100 transition duration-500"></div>

            <div className="relative flex items-center justify-center gap-3 w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-pink-500 text-white font-black uppercase tracking-widest text-[11px] px-6 py-3 rounded-xl transition-transform active:scale-95">
    <span className="group-hover/btn:scale-110 transition-transform">+</span>
    <span>NEW PROJECT BUILD</span>
  </div>
          </button>
        </div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 relative z-30">
          {loading ? (
            <div className="col-span-full py-10 text-center font-black uppercase tracking-widest text-slate-500 animate-pulse">Initializing Data Banks...</div>
          ) : filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              className="bg-[#121622]/80 backdrop-blur-md border border-[#1e2538] hover:border-cyan-500/40 rounded-xl overflow-hidden transition-all duration-500 group flex flex-col relative hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
              style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'both' }}
            >
                {/* Floating Actions - Always visible on touch, hover on desktop */}
                <div className="absolute top-2 right-2 z-20 flex gap-1.5 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                  <button onClick={(e) => openProjectSettings(e, project)} className="w-7 h-7 rounded-md bg-black/60 text-white flex items-center justify-center hover:bg-cyan-500 hover:text-black transition-all">
                    <Settings size={12} />
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); confirmDeleteProject(project.id, project.project_name); }} className="w-7 h-7 rounded-md bg-black/60 text-white flex items-center justify-center hover:bg-pink-500 hover:text-black transition-all">
                    <Trash2 size={12} />
                  </button>
                </div>

                {/* Smaller Thumbnail Height: h-28 */}
                <div className="h-28 bg-[#080b13] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121622] via-[#121622]/20 to-transparent z-10"></div>
                  <img
                    src={project.thumbnail || dummyThumbnails[idx % dummyThumbnails.length]}
                    alt=""
                    className="w-full h-full object-cover opacity-50 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                  />
                </div>

                {/* Content - Compact p-4 */}
                <div className="p-4 flex-1 flex flex-col relative z-20 -mt-4">
                  <h3 className="text-sm font-black text-white tracking-tight mb-1 line-clamp-1 group-hover:text-cyan-400 transition-colors">
                    {project.project_name}
                  </h3>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    <span className="text-[7px] font-black uppercase px-1.5 py-0.5 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded">1080p</span>
                    <span className="text-[7px] font-black uppercase px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded">60FPS</span>
                    <span className="text-[7px] font-black uppercase px-1.5 py-0.5 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded">
                      {project.scene_count || 1} {project.scene_count === 1 ? 'Scene' : 'Scenes'}
                    </span>
                  </div>

                  <button
                    onClick={() => navigate(`/editor/${project.id}`)}
                    className="relative w-full bg-[#0b0f19] border border-[#2a3042] group-hover:border-cyan-400 py-2 rounded-lg text-cyan-400 group-hover:text-white text-[8px] font-black tracking-widest uppercase transition-all"
                  >
                    Open Workstation
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Void Fillers - FULLY INTACT with Compact Sizing */}
          {!loading && filteredProjects.length === 0 && (
            <div className="w-full animate-fade-in-up mt-8 relative z-30 flex flex-col gap-8">
              <div>
                <h2 className="text-sm font-black text-white uppercase tracking-[0.3em] mb-4 flex items-center gap-2"><Zap size={14} className="text-pink-500" /> Quick Start Engine Templates</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { id: "coin_collector", title: "Coin Collector Matrix", desc: "Standard physics rig & character controllers.", color: "pink", icon: LayoutGrid },
                    { id: "maze", title: "Maze Runner", desc: "Top-down rigid body workspace.", color: "cyan", icon: Box },
                    { id: "platformer", title: "Platformer", desc: "Advanced platforming with hazards.", color: "purple", icon: Activity }
                  ].map((tpl, i) => (
                    <div key={i} className={`bg-[#121622]/60 border border-[#1e2538] p-5 rounded-xl group cursor-pointer transition-all hover:bg-[#121622] hover:border-${tpl.color}-500/50`}>
                      <div className={`w-10 h-10 rounded-lg bg-[#0b0f19] border border-[#1e2538] text-${tpl.color}-500 flex items-center justify-center mb-4`}><tpl.icon size={18} /></div>
                      <h3 className="text-white font-black text-md mb-1 uppercase tracking-tight">{tpl.title}</h3>
                      <p className="text-slate-500 font-medium text-[10px] mb-4 leading-relaxed">{tpl.desc}</p>
                      <button onClick={() => createProjectFromTemplate(tpl.id, tpl.title)} className={`text-[8px] font-black uppercase tracking-widest text-${tpl.color}-500 flex items-center gap-2 group-hover:gap-3 transition-all`}>Launch Template <ArrowRight size={12} /></button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Console & Activity Row - Height Reduced */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2 bg-[#0b0f19]/80 border border-[#1e2538] rounded-xl overflow-hidden shadow-2xl relative group">
                  <div className="h-8 bg-[#121622] border-b border-[#1e2538] flex items-center px-4 justify-between relative z-10">
                    <span className="text-[8px] font-black tracking-widest text-slate-500 uppercase flex items-center gap-2"><Terminal size={10} /> Engine Console</span>
                  </div>
                  <div className="p-4 font-mono text-[10px] text-slate-400 leading-relaxed max-h-[180px] overflow-y-auto">
                    <p><span className="text-emerald-400 font-bold">root@visual-engine:~$</span> status --check</p>
                    <p className="opacity-60 pl-2 border-l border-white/10 ml-1 mb-2 mt-1">[OK] Memory pools clear.</p>
                    <div className="flex gap-2 items-center mt-2">
                      <span className="text-cyan-400 font-bold">Awaiting instruction...</span>
                      <span className="w-1.5 h-3 bg-cyan-400 animate-pulse"></span>
                    </div>
                  </div>
                </div>
                <div className="bg-[#121622]/60 border border-dashed border-[#1e2538] rounded-xl p-6 flex flex-col justify-center items-center text-center">
                  <Cloud size={20} className="text-cyan-500 mb-4 animate-bounce" />
                  <h3 className="text-white font-black uppercase tracking-widest text-[10px] mb-2">Cloud Sync Ready</h3>
                  <p className="text-slate-500 font-medium text-[9px] max-w-[150px]">Standby for cloud save execution.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Create Modal - Dark Theme */}
        {isCreateModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0b0f19]/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-[420px] bg-[#11141e] rounded-2xl border border-[#1e2538] shadow-[0_0_40px_rgba(0,0,0,0.8)] overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-cyan-500/20 blur-[80px] pointer-events-none rounded-full mix-blend-screen"></div>

              <div className="flex justify-between items-start p-6 border-b border-white/5 relative z-10">
                <div>
                  <h2 className="text-xl font-black text-white tracking-tight">Project Creation</h2>
                  <p className="text-xs text-slate-400 mt-1 font-medium">Configure new project workspace.</p>
                </div>
                <button onClick={() => setIsCreateModalOpen(false)} className="text-slate-500 hover:text-white bg-[#151a23] p-1.5 rounded-lg border border-white/5 transition-colors">
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 space-y-5 relative z-10">
                <div className="relative">
                  <label className="block text-[10px] font-black text-slate-300 uppercase tracking-widest mb-2">Project Name</label>
                  <input
                    type="text"
                    value={newProjectName}
                    onChange={e => { setNewProjectName(e.target.value); setFieldError(''); }}
                    className={`w-full bg-[#151a23] border rounded-xl px-4 py-3.5 text-sm text-white shadow-inner focus:outline-none ${fieldError ? 'border-pink-500' : 'border-white/5'}`}
                    placeholder="e.g. Neon Runner 2077"
                  />
                  {fieldError && <span className="absolute text-[9px] text-pink-500 top-full left-0 mt-1 font-bold">{fieldError}</span>}
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-300 uppercase tracking-widest mb-2">Project Architecture</label>
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div onClick={() => setNewTemplateId('blank')} className={`p-4 rounded-xl border flex flex-col items-center justify-center cursor-pointer transition-colors ${newTemplateId === 'blank' ? 'bg-cyan-500/10 border-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.1)]' : 'bg-[#151a23] border-white/5 hover:border-white/10'}`}>
                      <Plus className={newTemplateId === 'blank' ? 'text-cyan-400' : 'text-slate-500'} size={24} />
                      <span className={`text-[9px] font-black uppercase mt-3 tracking-widest ${newTemplateId === 'blank' ? 'text-cyan-400' : 'text-slate-500'}`}>Blank Workspace</span>
                    </div>
                    <div onClick={() => { if(newTemplateId === 'blank') setNewTemplateId('coin_collector'); }} className={`p-4 rounded-xl border flex flex-col items-center justify-center cursor-pointer transition-colors ${newTemplateId !== 'blank' ? 'bg-cyan-500/10 border-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.1)]' : 'bg-[#151a23] border-white/5 hover:border-white/10'}`}>
                      <Box className={newTemplateId !== 'blank' ? 'text-cyan-400' : 'text-slate-500'} size={24} />
                      <span className={`text-[9px] font-black uppercase mt-3 tracking-widest ${newTemplateId !== 'blank' ? 'text-cyan-400' : 'text-slate-500'}`}>Use Template</span>
                    </div>
                  </div>
                  {newTemplateId !== 'blank' && (
                    <div className="animate-in fade-in duration-300">
                      <select
                        value={newTemplateId}
                        onChange={e => setNewTemplateId(e.target.value)}
                        className="w-full bg-[#151a23] border border-white/5 focus:border-cyan-500/50 outline-none rounded-xl px-4 py-3.5 text-xs text-white shadow-inner font-bold uppercase tracking-widest appearance-none"
                      >
                         <option value="coin_collector">Coin Collector</option>
                         <option value="maze">Maze Runner</option>
                         <option value="endless_runner">Endless Runner</option>
                         <option value="platformer">Platformer Configuration</option>
                         <option value="puzzle">Puzzle System</option>
                      </select>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 pt-2 flex justify-end gap-3 relative z-10">
                <button onClick={() => setIsCreateModalOpen(false)} className="px-5 py-2.5 rounded-xl text-slate-500 hover:text-white font-bold text-xs tracking-widest uppercase transition-colors">Cancel</button>
                <div className="relative group/btn cursor-pointer" onClick={createProject}>
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-pink-500 rounded-xl blur opacity-40 group-hover/btn:opacity-80 transition duration-500"></div>
                  <button className="relative w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-pink-500 text-white font-black uppercase tracking-widest text-[11px] px-6 py-3 rounded-xl transition-transform active:scale-95">
                    Create Project  -&gt;
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;