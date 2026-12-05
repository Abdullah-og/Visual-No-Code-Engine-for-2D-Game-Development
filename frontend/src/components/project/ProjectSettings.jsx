import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Save, 
  Image as ImageIcon, 
  AlertCircle
} from 'lucide-react';
import { GameSettingsForm } from './GameSettingsForm';

const ProjectSettings = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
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
  const [imageError, setImageError] = useState("");
  const [messageType, setMessageType] = useState('success');

  useEffect(() => {
    fetchProjectDetails();
  }, [id]);

  const fetchProjectDetails = async () => {
    try {
      const res = await fetch(`http://localhost:4000/projects/project/${id}`); 
      if (!res.ok) throw new Error(`Server responded with ${res.status}`);

      const data = await res.json();
      setProject(data);

      // Parse existing settings if present
      let initialSettings = {
        resolution: '800x600',
        width: 800,
        height: 600,
        difficulty: 'normal',
        bgmTrack: '',
        bgmVolume: 70,
        sfxVolume: 100
      };

      if (data.settings) {
        try {
          const parsed = typeof data.settings === 'string' ? JSON.parse(data.settings) : data.settings;
          initialSettings = { ...initialSettings, ...parsed };
        } catch (e) {
          console.error("Failed to parse project settings:", e);
        }
      }
      setSettings(initialSettings);

      // Load user audio assets for BGM selection from Vault
      const targetUserId = data.userId || data.user_id || (() => {
        try {
          const u = JSON.parse(localStorage.getItem('user') || sessionStorage.getItem('user'));
          return u?.id || u?.userId;
        } catch (e) { return null; }
      })();
      if (targetUserId) {
        try {
          const audioRes = await fetch(`http://localhost:4000/assets/user/${targetUserId}`);
          if (audioRes.ok) {
            const aData = await audioRes.json();
            setAudioAssets(aData || []);
          }
        } catch (e) {
          console.error("Error loading user audio assets:", e);
        }
      }
    } catch (err) {
      console.error("Error loading project:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    setImageError("");

    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setImageError("SYSTEM_ERROR: FILE_SIZE_EXCEEDS_2MB");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setProject({ ...project, thumbnail: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`http://localhost:4000/projects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project_name: project.project_name,
          description: project.description,
          thumbnail: project.thumbnail,
          settings: settings
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to sync configuration");

      setMessageType('success');
      setMessage('Settings synchronized successfully!');
      setTimeout(() => {
        setMessage(null);
        navigate('/dashboard');
      }, 1500);
    } catch (err) {
      console.error("Sync Error:", err);
      setMessageType('error');
      setMessage("Sync Error: " + err.message);
      setTimeout(() => setMessage(null), 3500);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="h-screen bg-[#0b0f19] flex items-center justify-center font-black uppercase tracking-widest text-cyan-500 animate-pulse">
      Loading_Config...
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-57px)] md:min-h-[calc(100vh-69px)] bg-[#0b0f19] p-4 sm:p-8 md:p-12 relative overflow-hidden font-sans">
      
      {message && (
        <div className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-[9999] px-6 py-3 rounded-xl font-black text-sm text-white shadow-xl 
          ${messageType === 'success' 
            ? 'bg-emerald-500/90 border border-emerald-400/50 shadow-[0_0_15px_rgba(16,185,129,0.6)]' 
            : 'bg-red-500/90 border border-red-400/50 shadow-[0_0_15px_rgba(239,68,68,0.6)]'}
          animate-fade-in-up
        `}>
          {message}
        </div>
      )}

      {/* Intense Ambient Background Glow */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-cyan-900/20 to-transparent pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-[80%] -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-[20%] -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Navigation & Header */}
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors font-bold uppercase text-[10px] tracking-widest mb-8 group cursor-pointer"
        >
          <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
        </button>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 sm:mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black uppercase italic tracking-tighter text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.1)]">
              Project <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">Settings</span>
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm font-medium mt-2">Configure Game Title, Resolution, and Audio Engine for <span className="text-cyan-400 font-bold">{project?.project_name}</span></p>
          </div>

          <div className="relative group w-full md:w-auto">
             <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-pink-500 rounded-xl blur-lg opacity-60 group-hover:opacity-100 transition duration-500"></div>
             <button 
               onClick={handleSave}
               disabled={saving}
               className="relative w-full md:w-auto flex items-center justify-center gap-3 bg-[#0b0f19] border border-slate-700 hover:border-cyan-500 text-white px-8 py-4 rounded-xl font-black uppercase tracking-[0.1em] text-[11px] transition-all active:scale-95 disabled:opacity-50 md:min-w-[200px] cursor-pointer"
             >
               {saving ? "Syncing..." : <><Save size={18} className="text-cyan-400" /> Save Settings</>}
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Left Column: Game Settings Form (Title, Resolution, Audio BGM & SFX) */}
          <div className="lg:col-span-2 space-y-8">
            <GameSettingsForm
              projectName={project?.project_name || ""}
              setProjectName={(name) => setProject({ ...project, project_name: name })}
              description={project?.description || ""}
              setDescription={(desc) => setProject({ ...project, description: desc })}
              settings={settings}
              setSettings={setSettings}
              audioAssets={audioAssets}
            />
          </div>

          {/* Right Column: Visual Preview Frame */}
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-700 delay-300">
            <section className="bg-[#11141e] p-5 sm:p-8 rounded-3xl sm:rounded-[2.5rem] border border-slate-800 shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-400 mb-6 text-center relative z-10">
                Live Preview Frame
              </h3>
              
              {/* Image Frame */}
              <div className="relative aspect-video bg-[#0b0f19] rounded-[2rem] overflow-hidden group/frame mb-6 border-[3px] border-slate-800 hover:border-cyan-500/30 transition-colors shadow-inner relative z-10">
                {project?.thumbnail ? (
                  <img src={project.thumbnail} className="w-full h-full object-cover group-hover/frame:scale-105 transition-transform duration-700" alt="Project Preview" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-600 italic font-bold text-xs uppercase bg-[#0f1320] group-hover/frame:text-cyan-500/50 transition-colors">
                    No Asset Detected
                  </div>
                )}
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#0b0f19]/70 backdrop-blur-sm opacity-0 group-hover/frame:opacity-100 transition-all duration-300 flex items-center justify-center">
                   <button 
                     onClick={() => document.getElementById('file-up').click()} 
                     className="p-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full text-white shadow-[0_0_30px_rgba(34,211,238,0.5)] scale-75 group-hover/frame:scale-100 transition-transform duration-300 hover:rotate-12 cursor-pointer"
                   >
                      <ImageIcon size={24} />
                   </button>
                </div>
                <input id="file-up" type="file" hidden accept="image/*" onChange={handleImageUpload} />
              </div>

              {/* Resolution Tag Indicator */}
              <div className="mb-4 text-center">
                <span className="text-[10px] font-black text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20 uppercase tracking-[0.1em]">
                  Canvas Aspect: {settings?.resolution || '800x600'}
                </span>
              </div>

              {/* Image Size Error Display */}
              {imageError && (
                <div className="mb-4 text-center animate-pulse">
                  <span className="text-[9px] font-black text-red-500 bg-red-500/10 px-3 py-1 rounded-full border border-red-500/20 uppercase tracking-[0.1em]">
                    {imageError}
                  </span>
                </div>
              )}

              {/* Info Box */}
              <div className="p-4 bg-cyan-950/20 border border-cyan-500/20 rounded-2xl flex items-start gap-3 relative z-10">
                <AlertCircle className="text-cyan-400 shrink-0 mt-0.5" size={16} />
                <p className="text-[10px] leading-relaxed text-cyan-300/80 font-bold uppercase tracking-wider">
                  Thumbnails represent your game identity in the showcase and dashboard launcher.
                </p>
              </div>
            </section>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProjectSettings;
