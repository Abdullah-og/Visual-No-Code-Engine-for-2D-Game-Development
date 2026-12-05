import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import { 
  Sliders, 
  Save, 
  FolderGit2, 
  ChevronRight, 
  AlertCircle,
  Plus,
  Play
} from 'lucide-react';
import { GameSettingsForm } from './project/GameSettingsForm';

const GameSettings = ({ user }) => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [currentProject, setCurrentProject] = useState(null);
  const [settings, setSettings] = useState({
    resolution: '800x600',
    width: 800,
    height: 600,
    difficulty: 'normal',
    bgmTrack: '',
    bgmVolume: 70,
    sfxVolume: 100
  });
  const [audioAssets, setAudioAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState('success');

  useEffect(() => {
    const uid = user?.id || user?.userId;
    if (uid) {
      loadUserProjects();
      loadUserAudios();
    }
  }, [user]);

  const loadUserAudios = async () => {
    try {
      const uid = user?.id || user?.userId;
      if (!uid) return;
      const res = await fetch(`http://localhost:4000/assets/user/${uid}`);
      if (res.ok) {
        const data = await res.json();
        setAudioAssets(data || []);
      }
    } catch (e) {}
  };

  const loadUserProjects = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:4000/projects/${user.id}`);
      if (!res.ok) throw new Error("Failed to load projects");
      const data = await res.json();
      setProjects(data || []);

      if (data && data.length > 0) {
        const lastId = localStorage.getItem('lastProjectId');
        const matched = data.find(p => p.id.toString() === (lastId || '').toString());
        const initial = matched || data[0];
        selectProject(initial);
      }
    } catch (err) {
      console.error("Error loading projects:", err);
    } finally {
      setLoading(false);
    }
  };

  const selectProject = (proj) => {
    setSelectedProjectId(proj.id);
    setCurrentProject(proj);
    localStorage.setItem('lastProjectId', proj.id);

    let initialSettings = {
      resolution: '800x600',
      width: 800,
      height: 600,
      difficulty: 'normal',
      bgmTrack: '',
      bgmVolume: 70,
      sfxVolume: 100
    };

    if (proj.settings) {
      try {
        const parsed = typeof proj.settings === 'string' ? JSON.parse(proj.settings) : proj.settings;
        initialSettings = { ...initialSettings, ...parsed };
      } catch (e) {}
    }
    setSettings(initialSettings);
  };

  const handleSave = async () => {
    if (!currentProject) return;
    setSaving(true);
    try {
      const res = await fetch(`http://localhost:4000/projects/${currentProject.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project_name: currentProject.project_name,
          description: currentProject.description,
          thumbnail: currentProject.thumbnail,
          settings: settings
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to sync settings");

      setMessageType('success');
      setMessage('Project Game Settings saved successfully!');
      setTimeout(() => setMessage(null), 3000);
      
      // Update local state
      setProjects(projects.map(p => p.id === currentProject.id ? { ...p, project_name: currentProject.project_name, settings } : p));
    } catch (err) {
      console.error("Save error:", err);
      setMessageType('error');
      setMessage("Error: " + err.message);
      setTimeout(() => setMessage(null), 3500);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-57px)] md:h-[calc(100vh-69px)] bg-[#0b0f19] md:overflow-hidden font-sans text-white">
      <Sidebar user={user} />

      <main className="flex-1 overflow-y-auto p-4 sm:p-8 md:p-12 pb-24 md:pb-12 relative">
        {/* Ambient Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-[20%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[140px] pointer-events-none"></div>

        {message && (
          <div className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-[9999] px-6 py-3 rounded-xl font-black text-sm text-white shadow-xl ${
            messageType === 'success' 
              ? 'bg-emerald-500/90 border border-emerald-400/50 shadow-[0_0_15px_rgba(16,185,129,0.6)]' 
              : 'bg-red-500/90 border border-red-400/50 shadow-[0_0_15px_rgba(239,68,68,0.6)]'
          } animate-fade-in-up`}>
            {message}
          </div>
        )}

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-2xl border border-cyan-500/30 text-cyan-400 shadow-inner">
                  <Sliders size={24} />
                </div>
                <h1 className="text-3xl md:text-4xl font-black uppercase italic tracking-tighter text-white">
                  Game <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-400">Settings</span>
                </h1>
              </div>
              <p className="text-slate-400 font-medium text-xs">
                Manage global game configuration, viewport resolution presets, and audio master volume
              </p>
            </div>

            {currentProject && (
              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <button
                  onClick={() => navigate(`/editor/${currentProject.id}`)}
                  className="flex-1 sm:flex-initial justify-center px-4 sm:px-5 py-3 sm:py-3.5 bg-[#151a23] hover:bg-[#1f2636] border border-slate-700 text-slate-300 hover:text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Play size={14} className="text-cyan-400 fill-cyan-400" />
                  <span>Launch Editor</span>
                </button>

                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="flex-1 sm:flex-initial justify-center px-5 sm:px-7 py-3 sm:py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-black uppercase tracking-wider text-xs rounded-xl transition-all shadow-lg shadow-cyan-500/20 active:scale-95 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Save size={16} />
                  <span>{saving ? 'Syncing...' : 'Save Settings'}</span>
                </button>
              </div>
            )}
          </div>

          {loading ? (
            <div className="h-64 flex items-center justify-center font-black uppercase tracking-widest text-cyan-400 animate-pulse text-sm">
              Loading_Configurations...
            </div>
          ) : projects.length === 0 ? (
            <div className="bg-[#11141e] border border-slate-800 rounded-3xl p-12 text-center max-w-lg mx-auto shadow-2xl space-y-5">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto">
                <FolderGit2 size={32} />
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight text-white">No Projects Found</h3>
              <p className="text-xs text-slate-400">
                You haven't created any game projects yet. Create a project to customize its resolution, title, and audio settings.
              </p>
              <button
                onClick={() => navigate('/templates')}
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-black uppercase text-xs rounded-xl tracking-wider hover:brightness-110 transition-all flex items-center gap-2 mx-auto cursor-pointer"
              >
                <Plus size={16} />
                <span>Choose Template</span>
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Project Picker Bar */}
              <div className="bg-[#11141e] p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Active Game Target:
                  </span>
                  <div className="relative">
                    <select
                      value={selectedProjectId || ''}
                      onChange={(e) => {
                        const proj = projects.find(p => p.id.toString() === e.target.value.toString());
                        if (proj) selectProject(proj);
                      }}
                      className="w-full sm:w-auto bg-[#151a23] border border-cyan-500/40 text-cyan-400 font-bold text-xs py-2 px-4 pr-8 rounded-xl outline-none cursor-pointer appearance-none shadow-sm"
                    >
                      {projects.map((p) => (
                        <option key={p.id} value={p.id} className="bg-[#11141e] text-white">
                          {p.project_name} (ID: {p.id})
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-cyan-400 text-xs">
                      ▼
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-400">
                  <span>Template: <b className="text-purple-400 uppercase">{currentProject?.template_id || '2D Game'}</b></span>
                  <span>•</span>
                  <span>Resolution: <b className="text-cyan-400 font-mono">{settings?.resolution || '800x600'}</b></span>
                  <span>•</span>
                  <span>Difficulty: <b className="text-amber-400 uppercase">{settings?.difficulty || 'normal'}</b></span>
                </div>
              </div>

              {/* Settings Form */}
              {currentProject && (
                <GameSettingsForm
                  projectName={currentProject?.project_name || ""}
                  setProjectName={(name) => setCurrentProject({ ...currentProject, project_name: name })}
                  description={currentProject?.description || ""}
                  setDescription={(desc) => setCurrentProject({ ...currentProject, description: desc })}
                  settings={settings}
                  setSettings={setSettings}
                  audioAssets={audioAssets}
                />
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default GameSettings;
