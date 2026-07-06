import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Save, 
  Image as ImageIcon, 
  Trash2, 
  AlertCircle,
  Globe,
  Smartphone,
  Cpu
} from 'lucide-react';

const ProjectSettings = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null); // message text
  const [imageError, setImageError] = useState("");
  const [messageType, setMessageType] = useState('success'); // 'success' or 'error'

  useEffect(() => {
    fetchProjectDetails();
  }, [id]);

  // Inside ProjectSettings.jsx
  const fetchProjectDetails = async () => {
    try {
      // Change 'project-details' to 'project' (or whatever matches your backend)
      const res = await fetch(`http://localhost:4000/projects/project/${id}`); 
      
      // Check if the response is actually OK before parsing JSON
      if (!res.ok) throw new Error(`Server responded with ${res.status}`);

      const data = await res.json();
      setProject(data);
    } catch (err) {
      console.error("Error loading project:", err);
    } finally {
      setLoading(false);
    }
  };

  // 1. Image Upload Logic: Converts file to Base64 string
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    setImageError(""); // Reset error on new attempt

    if (file) {
      // Check file size (2MB) - Alert removed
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

  // 2. Save Logic: Sends data to your new PUT route
  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`http://localhost:4000/projects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project_name: project.project_name,
          description: project.description,
          thumbnail: project.thumbnail 
        })
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Failed to sync configuration");

      setMessageType('success');
      setMessage('Engine synchronized successfully!');
      setTimeout(() => {
        setMessage(null);
        navigate('/dashboard');
      }, 1500); // Refresh the view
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
    <div className="min-h-screen bg-[#0b0f19] p-8 md:p-12 relative overflow-hidden font-sans">
      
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

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Navigation & Header */}
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors font-bold uppercase text-[10px] tracking-widest mb-8 group"
        >
          <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
        </button>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div>
            <h1 className="text-4xl font-black uppercase italic tracking-tighter text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.1)]">
              Project <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Settings</span>
            </h1>
            <p className="text-slate-400 font-medium mt-2">Modify internal parameters and deployment targets for <span className="text-pink-400 font-bold">{project?.project_name}</span></p>
          </div>

          <div className="relative group">
             <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-pink-500 rounded-xl blur-lg opacity-60 group-hover:opacity-100 transition duration-500"></div>
             <button 
               onClick={handleSave}
               disabled={saving}
               className="relative flex items-center justify-center gap-3 bg-[#0b0f19] border border-slate-700 hover:border-cyan-500 text-white px-8 py-4 rounded-xl font-black uppercase tracking-[0.1em] text-[11px] transition-all active:scale-95 disabled:opacity-50 min-w-[200px]"
             >
               {saving ? "Syncing..." : <><Save size={18} className="text-cyan-400" /> Save Changes</>}
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Left Column: Form Fields */}
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-[#11141e] p-8 md:p-10 rounded-[2.5rem] border border-slate-800 shadow-2xl relative overflow-hidden group animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-200 border-b border-slate-800 pb-4 mb-8 relative z-10">
                General Configuration
              </h3>
              
              <div className="space-y-4 relative z-10 mb-8">
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.1em] ml-1">Project Identity</label>
                <div className="relative flex items-center bg-[#151a23] border border-slate-700/50 rounded-xl focus-within:border-cyan-500/50 focus-within:bg-[#0b0f19] transition-all">
                  <input 
                    type="text"
                    value={project?.project_name || ""}
                    onChange={(e) => setProject({...project, project_name: e.target.value})}
                    placeholder="Enter project name..."
                    className="w-full bg-transparent text-white text-sm font-bold px-5 py-4 outline-none placeholder:text-slate-600"
                  />
                </div>
              </div>

              <div className="space-y-4 relative z-10">
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.1em] ml-1">System Description</label>
                <div className="relative flex items-start bg-[#151a23] border border-slate-700/50 rounded-xl focus-within:border-pink-500/50 focus-within:bg-[#0b0f19] transition-all">
                  <textarea 
                    value={project?.description || ""}
                    onChange={(e) => setProject({...project, description: e.target.value})}
                    placeholder="Describe your project functionality."
                    className="w-full bg-transparent text-white text-sm font-bold px-5 py-4 outline-none placeholder:text-slate-600 h-32 resize-none"
                  />
                </div>
              </div>
            </section>

            <section className="bg-[#11141e] p-8 md:p-10 rounded-[2.5rem] border border-slate-800 shadow-2xl relative overflow-hidden group animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
               <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               
               <h3 className="text-sm font-black uppercase tracking-widest text-slate-200 border-b border-slate-800 pb-4 mb-8 relative z-10">
                 Build & Deployment
               </h3>
               
               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-10">
                  {[
                    { id: 'web', icon: Globe, label: 'Web Engine', color: 'text-cyan-400', hoverBorder: 'hover:border-cyan-500/50', hoverShadow: 'hover:shadow-[0_10px_20px_rgba(34,211,238,0.1)]' }
                  ].map((platform) => (
                    <button 
                      key={platform.id}
                      className={`p-6 bg-[#151a23] rounded-2xl border border-slate-700/50 ${platform.hoverBorder} flex flex-col items-center gap-4 transition-all hover:-translate-y-1 ${platform.hoverShadow} group/btn`}
                    >
                      <platform.icon className={`text-slate-500 group-hover/btn:${platform.color} transition-colors`} size={28} />
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover/btn:text-white transition-colors">{platform.label}</span>
                    </button>
                  ))}
               </div>
            </section>
          </div>

          {/* Right Column: Visual Preview */}
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-700 delay-300">
            <section className="bg-[#11141e] p-8 rounded-[2.5rem] border border-slate-800 shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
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
                     className="p-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full text-white shadow-[0_0_30px_rgba(34,211,238,0.5)] scale-75 group-hover/frame:scale-100 transition-transform duration-300 hover:rotate-12"
                   >
                      <ImageIcon size={24} />
                   </button>
                </div>
                <input id="file-up" type="file" hidden accept="image/*" onChange={handleImageUpload} />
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
                  Thumbnails are automatically optimized for the dashboard environment (16:9 Aspect Ratio).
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