import React, { useState, useRef, useEffect } from 'react';
import { 
  Monitor, 
  Music, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  Check, 
  Radio, 
  Type, 
  Sparkles, 
  SlidersHorizontal,
  Lock,
  AlertTriangle,
  ExternalLink,
  Gauge
} from 'lucide-react';

export const RESOLUTION_PRESETS = [
  { id: '800x600', label: '800 × 600', aspect: '4:3', tag: 'Classic Arcade (Default)', width: 800, height: 600 },
  { id: '1280x720', label: '1280 × 720', aspect: '16:9', tag: 'HD Widescreen', width: 1280, height: 720 },
  { id: '960x540', label: '960 × 540', aspect: '16:9', tag: 'qHD Standard', width: 960, height: 540 },
  { id: '1920x1080', label: '1920 × 1080', aspect: '16:9', tag: 'Full HD Canvas', width: 1920, height: 1080 },
  { id: '640x480', label: '640 × 480', aspect: '4:3', tag: 'Retro Pixel', width: 640, height: 480 },
];

export const DIFFICULTY_PRESETS = [
  {
    id: 'easy',
    label: 'Easy',
    badge: '0.7x Scale',
    description: 'Slower enemy AI speed and 30% less hazard damage.',
    speedMult: 0.7,
    damageMult: 0.7
  },
  {
    id: 'normal',
    label: 'Normal',
    badge: '1.0x Base',
    description: 'Runs your exact base speeds & damage set in Logic Matrix.',
    speedMult: 1.0,
    damageMult: 1.0
  },
  {
    id: 'hard',
    label: 'Hard',
    badge: '1.5x Scale',
    description: '50% faster enemies/scroll pace and amplified hazard damage.',
    speedMult: 1.5,
    damageMult: 1.5
  }
];

export const DEFAULT_BGM_TRACKS = [
  { id: 'none', name: 'No Background Music (Disabled)', url: '' }
];

export const GameSettingsForm = ({
  projectName = '',
  setProjectName,
  description = '',
  setDescription,
  settings = {},
  setSettings,
  audioAssets = []
}) => {
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const previewAudioRef = useRef(null);

  // Parse current settings with safe defaults
  const currentResolution = settings?.resolution || '800x600';
  const currentDifficulty = settings?.difficulty || 'normal';
  const currentBgmTrack = settings?.bgmTrack !== undefined ? settings.bgmTrack : '';
  const currentBgmVolume = settings?.bgmVolume !== undefined ? Number(settings.bgmVolume) : 70;
  const currentSfxVolume = settings?.sfxVolume !== undefined ? Number(settings.sfxVolume) : 100;
  const autoPlayBgm = settings?.autoPlayBgm !== false;

  // Cleanup audio preview on unmount
  useEffect(() => {
    return () => {
      if (previewAudioRef.current) {
        previewAudioRef.current.pause();
        previewAudioRef.current = null;
      }
    };
  }, []);

  const handleResolutionSelect = (preset) => {
    setSettings({
      ...settings,
      resolution: preset.id,
      width: preset.width,
      height: preset.height
    });
  };

  const handleDifficultySelect = (preset) => {
    setSettings({
      ...settings,
      difficulty: preset.id
    });
  };

  const handleBgmSelect = (url) => {
    // Stop any current preview when changing track
    if (previewAudioRef.current) {
      previewAudioRef.current.pause();
      setIsPlayingPreview(false);
    }
    setSettings({
      ...settings,
      bgmTrack: url
    });
  };

  const handleBgmVolumeChange = (vol) => {
    const val = Number(vol);
    setSettings({
      ...settings,
      bgmVolume: val
    });
    if (previewAudioRef.current) {
      previewAudioRef.current.volume = val / 100;
    }
  };

  const handleSfxVolumeChange = (vol) => {
    setSettings({
      ...settings,
      sfxVolume: Number(vol)
    });
  };

  // Compile list of audio choices strictly from the user's personal Vault
  const vaultAudios = (audioAssets || []).filter(a => 
    a.type === 'audio' || a.category === 'music' || a.category === 'sfx'
  );

  const availableBgmList = [
    { id: '', name: 'No Background Music (Disabled)', url: '', category: 'none' },
    ...vaultAudios.map(a => ({ 
      id: a.id ? a.id.toString() : a.url, 
      name: `${a.name || 'Vault Audio'}${a.category ? ` (${a.category.toUpperCase()})` : ''}`, 
      url: a.url,
      category: a.category || 'music'
    }))
  ];

  // Identify if currently configured track is not unlocked in the user's Vault
  const isCurrentTrackLocked = Boolean(
    currentBgmTrack && !availableBgmList.some(t => t.url === currentBgmTrack)
  );

  const toggleBgmAudioPreview = () => {
    if (!currentBgmTrack || isCurrentTrackLocked) return;

    if (isPlayingPreview && previewAudioRef.current) {
      previewAudioRef.current.pause();
      setIsPlayingPreview(false);
    } else {
      if (!previewAudioRef.current || previewAudioRef.current.src !== currentBgmTrack) {
        previewAudioRef.current = new Audio(currentBgmTrack);
        previewAudioRef.current.onended = () => setIsPlayingPreview(false);
      }
      previewAudioRef.current.volume = currentBgmVolume / 100;
      previewAudioRef.current.play()
        .then(() => setIsPlayingPreview(true))
        .catch(() => setIsPlayingPreview(false));
    }
  };

  const playTestSfx = () => {
    try {
      // Prioritize an audio from the user's Vault
      const vaultSfx = (audioAssets || []).find(a => a.category === 'sfx' || a.type === 'audio');
      if (vaultSfx && vaultSfx.url) {
        const audio = new Audio(vaultSfx.url);
        audio.volume = Math.max(0, Math.min(1, currentSfxVolume / 100));
        audio.play().catch(() => playFallbackBeep());
      } else {
        playFallbackBeep();
      }
    } catch (e) {
      playFallbackBeep();
    }
  };

  const playFallbackBeep = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      gain.gain.value = (currentSfxVolume / 100) * 0.2;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5 note
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch (err) {}
  };

  return (
    <div className="space-y-8">
      {/* 1. GAME TITLE & IDENTITY SECTION */}
      {setProjectName && (
        <section className="bg-[#11141e] p-5 sm:p-7 md:p-9 rounded-2xl sm:rounded-[2rem] border border-slate-800 shadow-xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
          
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4 mb-6">
            <div className="p-2 bg-cyan-500/10 text-cyan-400 rounded-xl border border-cyan-500/20">
              <Type size={18} />
            </div>
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-200">
                Game Title & Identity
              </h3>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                Project display name and metadata
              </p>
            </div>
          </div>

          <div className="space-y-5 relative z-10">
            <div>
              <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.1em] mb-2">
                Game Title
              </label>
              <div className="relative flex items-center bg-[#151a23] border border-slate-700/60 rounded-xl focus-within:border-cyan-500/50 focus-within:bg-[#0b0f19] transition-all shadow-inner">
                <input 
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="e.g. Cyber Runner 2049, Castle Maze..."
                  className="w-full bg-transparent text-white text-sm font-bold px-5 py-3.5 outline-none placeholder:text-slate-600"
                />
              </div>
            </div>

            {setDescription && (
              <div>
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.1em] mb-2">
                  Game Description
                </label>
                <div className="relative flex items-start bg-[#151a23] border border-slate-700/60 rounded-xl focus-within:border-cyan-500/50 focus-within:bg-[#0b0f19] transition-all shadow-inner">
                  <textarea 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Brief description of gameplay objectives, mechanics, and theme..."
                    className="w-full bg-transparent text-white text-xs font-medium px-5 py-3.5 outline-none placeholder:text-slate-600 h-20 resize-none"
                  />
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 2. GAME RESOLUTION & DISPLAY SECTION */}
      <section className="bg-[#11141e] p-5 sm:p-7 md:p-9 rounded-2xl sm:rounded-[2rem] border border-slate-800 shadow-xl relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20">
              <Monitor size={18} />
            </div>
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-200">
                Game Resolution & Viewport
              </h3>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                Phaser 2D Canvas Dimensions & Aspect Ratio
              </p>
            </div>
          </div>
          
          <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-full font-mono text-[10px] font-black">
            Active: {currentResolution}
          </span>
        </div>

        {/* Resolution Preset Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 relative z-10">
          {RESOLUTION_PRESETS.map((preset) => {
            const isSelected = currentResolution === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleResolutionSelect(preset)}
                className={`p-4 rounded-2xl border text-left transition-all relative flex flex-col justify-between ${
                  isSelected 
                    ? 'bg-blue-500/10 border-blue-500/60 shadow-[0_0_20px_rgba(59,130,246,0.15)] ring-1 ring-blue-500/30' 
                    : 'bg-[#151a23] border-slate-800 hover:border-slate-700 hover:bg-[#1a2030]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                    isSelected ? 'bg-blue-500 text-black' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {preset.aspect}
                  </span>
                  {isSelected && <Check size={14} className="text-blue-400" />}
                </div>

                <div>
                  <h4 className="text-white font-black text-sm tracking-tight">{preset.label}</h4>
                  <p className="text-[10px] font-medium text-slate-400 mt-0.5">{preset.tag}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2B. DIFFICULTY LEVEL CONTROL SECTION */}
      <section className="bg-[#11141e] p-5 sm:p-7 md:p-9 rounded-2xl sm:rounded-[2rem] border border-slate-800 shadow-xl relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
              <Gauge size={18} />
            </div>
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-200">
                Difficulty Level Control
              </h3>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                Global multiplier scaled on top of your Logic Matrix rules
              </p>
            </div>
          </div>

          <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-full font-mono text-[10px] font-black uppercase">
            Active: {currentDifficulty}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 relative z-10">
          {DIFFICULTY_PRESETS.map((preset) => {
            const isSelected = currentDifficulty === preset.id;
            const styleMap = {
              easy: {
                activeCard: 'bg-emerald-500/10 border-emerald-500/60 shadow-[0_0_20px_rgba(16,185,129,0.15)] ring-1 ring-emerald-500/30',
                activeBadge: 'bg-emerald-500 text-black',
                checkColor: 'text-emerald-400'
              },
              normal: {
                activeCard: 'bg-cyan-500/10 border-cyan-500/60 shadow-[0_0_20px_rgba(34,211,238,0.15)] ring-1 ring-cyan-500/30',
                activeBadge: 'bg-cyan-500 text-black',
                checkColor: 'text-cyan-400'
              },
              hard: {
                activeCard: 'bg-rose-500/10 border-rose-500/60 shadow-[0_0_20px_rgba(244,63,94,0.15)] ring-1 ring-rose-500/30',
                activeBadge: 'bg-rose-500 text-white',
                checkColor: 'text-rose-400'
              }
            }[preset.id];

            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleDifficultySelect(preset)}
                className={`p-4 rounded-2xl border text-left transition-all relative flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? styleMap.activeCard
                    : 'bg-[#151a23] border-slate-800 hover:border-slate-700 hover:bg-[#1a2030]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                    isSelected ? styleMap.activeBadge : 'bg-slate-800 text-slate-400'
                  }`}>
                    {preset.badge}
                  </span>
                  {isSelected && <Check size={14} className={styleMap.checkColor} />}
                </div>

                <div>
                  <h4 className="text-white font-black text-sm tracking-tight">{preset.label}</h4>
                  <p className="text-[10px] font-medium text-slate-400 mt-1 leading-relaxed">{preset.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. AUDIO SYSTEM: BACKGROUND MUSIC & SFX CONTROLS */}
      <section className="bg-[#11141e] p-5 sm:p-7 md:p-9 rounded-2xl sm:rounded-[2rem] border border-slate-800 shadow-xl relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
              <Music size={18} />
            </div>
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-200">
                Audio Engine Configuration
              </h3>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                Background Music (BGM) & Sound Effects (SFX) Volume
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 relative z-10">
          
          {/* LEFT: BACKGROUND MUSIC (BGM) */}
          <div className="space-y-5 bg-[#0f1320] p-4 sm:p-6 rounded-2xl border border-slate-800/80 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
                <Music size={14} /> Background Music (BGM)
              </span>
              {currentBgmTrack && !isCurrentTrackLocked && (
                <button
                  type="button"
                  onClick={toggleBgmAudioPreview}
                  className="px-3 py-1 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 rounded-lg text-[10px] font-black uppercase flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                >
                  {isPlayingPreview ? <Pause size={11} /> : <Play size={11} className="fill-purple-300" />}
                  <span>{isPlayingPreview ? 'Pause' : 'Preview'}</span>
                </button>
              )}
              {isCurrentTrackLocked && (
                <span className="px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-md text-[10px] font-bold flex items-center gap-1">
                  <Lock size={10} /> Locked
                </span>
              )}
            </div>

            {/* Track Selector Dropdown */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Selected Music Track (From My Vault)
              </label>
              <div className="relative">
                <select
                  value={currentBgmTrack}
                  onChange={(e) => handleBgmSelect(e.target.value)}
                  className="w-full bg-[#151a23] border border-slate-700/80 rounded-xl text-white text-xs font-bold px-4 py-3 outline-none focus:border-purple-500/60 transition-colors cursor-pointer appearance-none"
                >
                  {isCurrentTrackLocked && (
                    <option value={currentBgmTrack} disabled className="bg-[#11141e] text-amber-400">
                      🔒 [Locked Sound - Not in Vault] ({currentBgmTrack.split('/').pop()})
                    </option>
                  )}
                  {availableBgmList.map((track, idx) => (
                    <option key={`${track.id}_${idx}`} value={track.url} className="bg-[#11141e] text-white">
                      {track.name}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 text-xs">
                  ▼
                </div>
              </div>

              {/* Locked Warning Message if previous/foreign track was locked */}
              {isCurrentTrackLocked && (
                <div className="flex items-start gap-2.5 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-300 text-[11px] font-medium mt-2">
                  <AlertTriangle size={15} className="text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-amber-300">Locked Sound Detected</p>
                    <p className="text-[10px] text-slate-300 mt-0.5 leading-relaxed">
                      This audio track is not in your Vault. You must purchase/unlock it from the{' '}
                      <a href="/assets" className="text-amber-400 hover:text-amber-200 font-bold underline inline-flex items-center gap-0.5">
                        Engine Store <ExternalLink size={9} />
                      </a>{' '}
                      before using it, or choose an unlocked sound from your Vault above.
                    </p>
                  </div>
                </div>
              )}

              {/* Vault status or shortcut to Asset Store */}
              {vaultAudios.length === 0 ? (
                <div className="mt-2.5 p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Music size={13} className="text-purple-400 shrink-0" />
                    <span className="text-[10px] text-slate-300">
                      No audio tracks in your Vault yet.
                    </span>
                  </div>
                  <a 
                    href="/assets" 
                    className="text-[10px] font-black uppercase text-purple-400 hover:text-purple-300 underline underline-offset-2 flex items-center gap-1 shrink-0"
                  >
                    Asset Store <ExternalLink size={10} />
                  </a>
                </div>
              ) : (
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium px-1 mt-2">
                  <span>Showing {vaultAudios.length} unlocked sound{vaultAudios.length > 1 ? 's' : ''} from your Vault</span>
                  <a href="/assets" className="text-purple-400 hover:text-purple-300 hover:underline flex items-center gap-1 font-bold">
                    Asset Store <ExternalLink size={10} />
                  </a>
                </div>
              )}
            </div>

            {/* BGM Volume Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  {currentBgmVolume === 0 ? <VolumeX size={13} className="text-red-400" /> : <Volume2 size={13} className="text-purple-400" />}
                  BGM Master Volume
                </span>
                <span className="font-mono text-xs font-black text-purple-300">
                  {currentBgmVolume}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={currentBgmVolume}
                onChange={(e) => handleBgmVolumeChange(e.target.value)}
                className="w-full h-2 bg-[#1a2033] rounded-lg appearance-none cursor-pointer accent-purple-500 focus:outline-none"
              />
            </div>
          </div>

          {/* RIGHT: SOUND EFFECTS (SFX) */}
          <div className="space-y-5 bg-[#0f1320] p-6 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="text-[11px] font-black uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                  <Volume2 size={14} /> Sound Effects (SFX)
                </span>
                <button
                  type="button"
                  onClick={playTestSfx}
                  className="px-3 py-1 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 rounded-lg text-[10px] font-black uppercase flex items-center gap-1.5 transition-all shadow-sm"
                >
                  <Sparkles size={11} />
                  <span>Test SFX</span>
                </button>
              </div>

              {/* SFX Volume Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    {currentSfxVolume === 0 ? <VolumeX size={13} className="text-red-400" /> : <Volume2 size={13} className="text-cyan-400" />}
                    SFX Output Volume
                  </span>
                  <span className="font-mono text-xs font-black text-cyan-300">
                    {currentSfxVolume}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={currentSfxVolume}
                  onChange={(e) => handleSfxVolumeChange(e.target.value)}
                  className="w-full h-2 bg-[#1a2033] rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="p-3 bg-[#151a23] rounded-xl border border-slate-800 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] shrink-0"></span>
              <p className="text-[10px] text-slate-400 font-medium leading-relaxed">
                Controls interaction sounds (Jumps, coin collection, attacks, and audio rule actions).
              </p>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default GameSettingsForm;
