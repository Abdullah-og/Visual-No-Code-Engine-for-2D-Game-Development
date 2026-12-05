import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './Sidebar';
import {
  Search, Plus, Upload, FileCode, Image as ImageIcon, Music,
  MoreVertical, Trash2, Download, Filter, Loader2, Coins, Store, Vault, Sparkles, ShoppingCart, ChevronDown
} from 'lucide-react';

const ASSET_CATEGORIES = [
  { id: 'all', label: 'All Categories' },
  { id: 'background', label: 'Backgrounds' },
  { id: 'character', label: 'Characters' },
  { id: 'enemy', label: 'Enemies / Monsters' },
  { id: 'obstacle', label: 'Obstacles / Traps' },
  { id: 'platform', label: 'Platforms / Tiles' },
  { id: 'collectible', label: 'Collectibles / Items' },
  { id: 'weapon', label: 'Weapons / Projectiles' },
  { id: 'ui', label: 'UI Elements' },
  { id: 'sfx', label: 'Sound Effects (SFX)' },
  { id: 'music', label: 'Background Music (BGM)' },
  { id: 'other', label: 'Other' }
];

const PREMIUM_ASSETS = [
  { id: 'p1', name: 'Neon Cyber Punk', type: 'image', category: 'background', price: 150, url: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=200&auto=format&fit=crop', size: '2.4 MB', creator: 'CyberDreams', rating: 4.9, downloads: '12k', badge: 'Bestseller' },
  { id: 'p2', name: 'Boss Battle Theme', type: 'audio', category: 'music', price: 300, url: 'http://localhost:4000/uploads/epic-boss-battle-2.mp3', size: '5.1 MB', creator: 'AudioSlayer', rating: 5.0, downloads: '8.4k', badge: 'Trending' },
  { id: 'p3', name: 'Plasma Gun', type: 'audio', category: 'sfx', price: 50, url: 'http://localhost:4000/uploads/laser-gun-shot.mp3', size: '300 KB', creator: 'SciFiFX', rating: 4.7, downloads: '3.1k' },
  { id: 'p4', name: 'Pixel Samurai', type: 'image', category: 'character', price: 200, url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=200&auto=format&fit=crop', size: '1.2 MB', creator: 'PixelNinja', rating: 4.8, downloads: '5.6k', badge: 'Featured' },
  { id: 'p5', name: 'Space Nebula', type: 'image', category: 'background', price: 100, url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=200&auto=format&fit=crop', size: '3.1 MB', creator: 'AstroArt', rating: 4.6, downloads: '2.2k' },
  { id: 'p6', name: 'Jump SFX', type: 'audio', category: 'sfx', price: 20, url: 'http://localhost:4000/uploads/cartoon-jump.wav', size: '28 KB', creator: 'ToonSounds', rating: 4.5, downloads: '1.1k' },
  { id: 'p7', name: 'Game Over', type: 'audio', category: 'sfx', price: 30, url: 'http://localhost:4000/uploads/1778322189559-39901673.mp3', size: '66 KB', creator: 'RetroAudio', rating: 4.8, downloads: '2.5k', badge: 'Popular' },
  { id: 'p8', name: 'Enemy Attack Voice', type: 'audio', category: 'sfx', price: 35, url: 'http://localhost:4000/uploads/1778322184275-956034977.mp3', size: '55 KB', creator: 'MonsterFX', rating: 4.7, downloads: '1.9k' }
];

const AssetLibrary = ({ user }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('vault'); // 'vault' or 'store'
  const [assets, setAssets] = useState([]);
  const [coinBalance, setCoinBalance] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [isPurchasing, setIsPurchasing] = useState(false);
  // Upload Modal State
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadName, setUploadName] = useState('');
  const [uploadCategory, setUploadCategory] = useState('other');

  // Custom Dropdown State
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Audio Preview State
  const [playingAudioId, setPlayingAudioId] = useState(null);
  const audioRef = useRef(null);

  const fileInputRef = useRef(null);

  const [toast, setToast] = useState({ message: '', type: '', visible: false });

  const showToast = (message, type = 'info', duration = 3000) => {
    setToast({ message, type, visible: true });
    setTimeout(() => setToast(prev => ({ ...prev, visible: false })), duration);
  };

  useEffect(() => {
    if (user && user.id) {
      fetchAssets();
      fetchUserProfile();
    }
  }, [user]);

  const fetchUserProfile = async () => {
    try {
      const res = await fetch(`http://localhost:4000/users/${user.id}`);
      if (res.ok) {
        const data = await res.json();
        setCoinBalance(data.total_coins || 0);
      }
    } catch (e) { console.error("Failed to fetch profile", e); }
  };

  const fetchAssets = async () => {
    try {
      const res = await fetch(`http://localhost:4000/assets/user/${user.id}`);
      if (res.ok) {
        const data = await res.json();
        setAssets(data);
      }
    } catch (err) { console.error('Failed to fetch assets', err); }
  };

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    setUploadFile(file);
    setUploadName(file.name.split('.')[0]);
    setUploadCategory(activeFilter === 'all' ? 'other' : activeFilter);
    setIsUploadModalOpen(true);
  };

  const handleFileUpload = async () => {
    if (!uploadFile || !user || !user.id) return;

    const formData = new FormData();
    formData.append('assetFile', uploadFile);
    formData.append('userId', user.id);
    formData.append('name', uploadName);
    formData.append('category', uploadCategory);

    setIsUploading(true);
    try {
      const res = await fetch('http://localhost:4000/assets/upload', {
        method: 'POST',
        body: formData
      });
      if (res.ok) {
        const data = await res.json();
        await fetchAssets();
        await fetchUserProfile(); // Update coins (should receive +50)
        showToast(`Asset Uploaded! You earned +${data.reward || 50} Creator Coins!`, 'success');
        setIsUploadModalOpen(false);
        setUploadFile(null);
        setUploadName('');
      } else {
        showToast('Upload failed', 'error');
      }
    } catch (err) {
      console.error(err);
      showToast('Upload failed', 'error');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handlePurchase = async (asset) => {
    if (coinBalance < asset.price) {
      showToast("Insufficient Coins to purchase this asset!", 'error');
      return;
    }



    setIsPurchasing(true);
    try {
      // 1. Spend Coins
      const spendRes = await fetch('http://localhost:4000/users/spend-coins', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: user.id, amount: asset.price })
      });

      if (!spendRes.ok) throw new Error("Transaction Failed");

      // 2. Add to Vault
      const purchaseRes = await fetch('http://localhost:4000/assets/purchase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          name: asset.name,
          type: asset.type,
          category: asset.category || 'other',
          url: asset.url,
          size: asset.size
        })
      });

      if (purchaseRes.ok) {
        await fetchAssets();
        await fetchUserProfile();
        showToast(`${asset.name} securely locked in your Vault!`, 'success');
      }
    } catch (e) {
      console.error(e);
      showToast("Error during transaction.", 'error');
    } finally {
      setIsPurchasing(false);
    }
  };

  const handleDelete = async (id) => {

    try {
      const res = await fetch(`http://localhost:4000/assets/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setAssets(prev => prev.filter(a => a.id !== id));
      }
    } catch (e) { console.error(e); }
  };

  const displayAssets = activeTab === 'vault' ? assets : PREMIUM_ASSETS;

  const filteredAssets = displayAssets.filter(asset => {
    if (activeFilter !== 'all' && asset.category !== activeFilter) return false;
    return asset.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const getAssetColor = (type) => {
    if (type === 'image') return 'pink';
    if (type === 'audio') return 'cyan';
    return 'emerald';
  };

  const getAssetIcon = (type, color) => {
    switch (type) {
      case 'image': return <ImageIcon size={24} className={`group-hover:text-${color}-400 transition-colors`} />;
      case 'audio': return <Music size={24} className={`group-hover:text-${color}-400 transition-colors`} />;
      default: return <FileCode size={24} className={`group-hover:text-${color}-400 transition-colors`} />;
    }
  };

  const handleAudioHoverEnter = (asset) => {
    if (asset.type === 'audio' && asset.url) {
      try {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
          audioRef.current.src = asset.url;
          audioRef.current.play().catch(() => { });
        } else {
          audioRef.current = new Audio(asset.url);
          audioRef.current.volume = 0.5;
          audioRef.current.play().catch(() => { });
        }
        setPlayingAudioId(asset.id);
      } catch (err) {
        console.warn("Audio preview playback prevented:", err);
      }
    }
  };

  const handleAudioHoverLeave = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setPlayingAudioId(null);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-57px)] md:h-[calc(100vh-69px)] bg-[#0b0f19] md:overflow-hidden font-sans">
      <Sidebar user={user} />

      <main className="flex-1 overflow-y-auto w-full relative pb-24 md:pb-0">
        {/* Ambient Dark Neon Background */}
        <div className="fixed inset-0 md:left-[80px] md:w-[calc(100%-80px)] z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>
          <div className="absolute top-[10%] left-[10%] w-[800px] h-[800px] rounded-full bg-blue-500/10 blur-[150px] animate-slow-spin"></div>
          <div className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] rounded-full bg-fuchsia-500/10 blur-[120px] animate-slow-spin" style={{ animationDirection: 'reverse' }}></div>
          <div className="absolute inset-0 bg-blue-950/20 mix-blend-screen"></div>
        </div>

        <div className="p-4 sm:p-6 md:p-10 max-w-7xl mx-auto relative z-10 animate-fade-in-up">

          {/* Header & Wallet */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 sm:gap-6 mb-8 sm:mb-10 border-b border-[#1e2538] pb-6 sm:pb-8">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black uppercase italic tracking-tighter text-white flex items-center gap-3">
                Visual <span className="text-blue-500 drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]">Economy</span>
              </h1>
              <p className="text-slate-400 font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">
                Global Asset Marketplace & Private Vault
              </p>
            </div>

            {/* Wallet UI */}
            <div className="flex items-center gap-4 bg-[#121622]/80 backdrop-blur-xl border border-yellow-500/30 p-3 sm:p-4 rounded-2xl shadow-[0_0_30px_rgba(234,179,8,0.1)] hover:shadow-[0_0_40px_rgba(234,179,8,0.2)] transition-all w-full sm:w-auto">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-yellow-600 to-yellow-400 p-0.5 animate-spin-slow">
                <div className="w-full h-full bg-[#0b0f19] rounded-full flex items-center justify-center">
                  <Coins className="text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.8)]" size={24} />
                </div>
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Global Wallet</p>
                <h2 className="text-2xl font-black text-yellow-400 tracking-tighter drop-shadow-md">{coinBalance.toLocaleString()} <span className="text-sm">CC</span></h2>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-3 sm:gap-4 mb-6 sm:mb-8">
            <button
              onClick={() => setActiveTab('vault')}
              className={`flex-1 sm:flex-initial justify-center flex items-center gap-2 sm:gap-3 px-4 sm:px-8 py-3.5 sm:py-4 rounded-xl font-black uppercase tracking-widest text-[10px] sm:text-[11px] transition-all ${activeTab === 'vault' ? 'bg-blue-600 text-white shadow-[0_10px_20px_rgba(37,99,235,0.3)] sm:scale-105' : 'bg-[#121622] text-slate-500 border border-[#1e2538] hover:bg-[#1a2033] hover:text-white'}`}
            >
              <Vault size={16} /> My Vault
            </button>
            <button
              onClick={() => setActiveTab('store')}
              className={`flex-1 sm:flex-initial justify-center flex items-center gap-2 sm:gap-3 px-4 sm:px-8 py-3.5 sm:py-4 rounded-xl font-black uppercase tracking-widest text-[10px] sm:text-[11px] transition-all ${activeTab === 'store' ? 'bg-fuchsia-600 text-white shadow-[0_10px_20px_rgba(192,38,211,0.3)] sm:scale-105' : 'bg-[#121622] text-slate-500 border border-[#1e2538] hover:bg-[#1a2033] hover:text-white'}`}
            >
              <Store size={16} /> Engine Store
            </button>
          </div>

          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors z-10" size={18} />
              <input
                type="text"
                placeholder="Search"
                className="w-full pl-12 pr-6 py-3.5 sm:py-4 bg-[#121622]/80 backdrop-blur-md border border-[#1e2538] rounded-xl outline-none font-bold text-xs uppercase tracking-widest text-white focus:border-blue-500/50 focus:shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-all shadow-inner relative z-0"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="relative w-full sm:w-64">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-3 bg-[#121622]/80 backdrop-blur-md border border-[#1e2538] hover:border-blue-500/50 rounded-xl px-5 sm:px-6 py-3.5 sm:py-4 outline-none transition-all shadow-inner w-full justify-between group"
              >
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-300 group-hover:text-white transition-colors truncate">
                  {ASSET_CATEGORIES.find(c => c.id === activeFilter)?.label || 'All Categories'}
                </span>
                <ChevronDown size={14} className={`text-slate-500 transition-transform duration-300 shrink-0 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-full sm:w-64 bg-[#0b0f19]/95 backdrop-blur-2xl border border-[#1e2538] rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="max-h-80 overflow-y-auto custom-scrollbar p-2 space-y-1">
                    {ASSET_CATEGORIES.map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setActiveFilter(cat.id);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full text-left px-4 py-3 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeFilter === cat.id ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' : 'text-slate-400 hover:text-white hover:bg-[#121622] border border-transparent'}`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {activeTab === 'vault' && (
              <>
                <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileSelect} accept="image/*,audio/*" />
                <button onClick={() => fileInputRef.current?.click()} disabled={isUploading} className="relative group transition-all hover:scale-105 active:scale-95 disabled:opacity-50">
                  <div className="absolute -inset-1 border border-blue-500/50 bg-blue-500/20 rounded-xl blur opacity-70 group-hover:opacity-100 transition duration-500"></div>
                  <div className="relative flex items-center gap-3 bg-[#080b13] border border-blue-500/30 text-white px-6 py-4 rounded-xl font-black uppercase tracking-widest text-[10px] shadow-[inset_0_0_15px_rgba(59,130,246,0.2)] group-hover:bg-blue-500 group-hover:text-white transition-colors h-full">
                    {isUploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                    {isUploading ? 'Uploading...' : 'Contribute Asset'}
                  </div>
                </button>
              </>
            )}
          </div>
          {/* Featured Hero Store Banner */}
          {activeTab === 'store' && (
            <div className="mb-8 sm:mb-10 relative rounded-3xl sm:rounded-[2.5rem] overflow-hidden border border-[#1e2538] group cursor-pointer hover:border-blue-500/50 transition-colors duration-500 animate-fade-in-up">
              <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f19] via-[#0b0f19]/85 to-transparent z-10 pointer-events-none"></div>
              <img src={PREMIUM_ASSETS[0].url} alt="Featured" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 group-hover:opacity-60 transition-all duration-700" />

              <div className="relative z-20 p-6 sm:p-10 md:p-14 flex flex-col justify-end min-h-[250px] sm:min-h-[320px] md:min-h-[350px] w-full md:w-2/3">
                <div className="flex gap-2 items-center mb-3 sm:mb-4">
                  <span className="bg-yellow-500/20 text-yellow-400 border border-yellow-500/50 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                    <Sparkles size={12} /> Asset of the Week
                  </span>
                </div>
                <h2 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter text-white mb-2 drop-shadow-lg">{PREMIUM_ASSETS[0].name}</h2>
                <p className="text-slate-400 text-xs sm:text-sm md:text-base font-bold mb-5 sm:mb-6 max-w-xl">
                  A premium, high-quality asset pack by <span className="text-blue-400">{PREMIUM_ASSETS[0].creator}</span>.
                </p>
                <div className="flex gap-4 items-center">
                  <button onClick={() => handlePurchase(PREMIUM_ASSETS[0])} disabled={isPurchasing} className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-black uppercase tracking-widest text-[10px] sm:text-xs px-5 sm:px-8 py-3.5 sm:py-4 rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] transition-all flex items-center gap-2 sm:gap-3">
                    <ShoppingCart size={16} /> Purchase for {PREMIUM_ASSETS[0].price} CC
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Asset Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {activeTab === 'vault' && (
              <div onClick={() => fileInputRef.current?.click()} className={`border-2 border-dashed ${activeFilter === 'all' ? 'border-[#1e2538] hover:border-blue-500/50 hover:bg-blue-500/5' : 'border-blue-500/30 hover:border-blue-400 bg-blue-500/5'} rounded-3xl flex flex-col items-center justify-center p-8 transition-all cursor-pointer group hover:-translate-y-2 hover:scale-[1.02] duration-300 relative overflow-hidden backdrop-blur-sm min-h-[250px]`}>
                <div className={`w-16 h-16 rounded-2xl bg-[#121622] border ${activeFilter === 'all' ? 'border-[#1e2538]' : 'border-blue-500/50'} flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 shadow-[inset_0_0_15px_rgba(0,0,0,0.5)] transition-all mb-4 relative z-10 ${activeFilter === 'all' ? 'group-hover:rotate-90' : 'group-hover:scale-110'}`}>
                  {activeFilter === 'all' ? <Sparkles size={24} className="text-slate-500 group-hover:text-white" /> : <Plus size={24} className="text-blue-400 group-hover:text-white" />}
                </div>
                <span className="text-[11px] font-black uppercase tracking-widest text-slate-400 group-hover:text-blue-400 transition-colors relative z-10 text-center leading-relaxed">
                  {activeFilter === 'all' ? 'Upload Asset' : `Import ${ASSET_CATEGORIES.find(c => c.id === activeFilter)?.label}`}<br />
                  <span className="text-[9px] text-yellow-500 mt-2 block">+50 Coins Reward</span>
                </span>
              </div>
            )}

            {filteredAssets.map((asset, idx) => {
              const color = getAssetColor(asset.type);
              const isStore = activeTab === 'store';
              return (
                <div
                  key={asset.id}
                  className={`bg-[#121622]/80 backdrop-blur-md border ${isStore ? `border-${color}-500/30 hover:shadow-[0_0_40px_rgba(var(--${color}-500),0.4)]` : 'border-[#1e2538] hover:border-' + color + '-500/50'} rounded-3xl p-6 shadow-lg hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 group relative overflow-hidden animate-fade-in-up hover:-translate-y-2 hover:scale-[1.02] flex flex-col justify-between`}
                  style={{ animationDelay: `${(idx + 1) * 100}ms`, animationFillMode: 'both', minHeight: '260px' }}
                  onMouseEnter={() => handleAudioHoverEnter(asset)}
                  onMouseLeave={handleAudioHoverLeave}
                >
                  {/* Holographic Glare for Store items */}
                  {isStore && (
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none"></div>
                  )}
                  <div className={`absolute inset-0 bg-gradient-to-t from-${color}-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-6">
                      {asset.type === 'image' && asset.url ? (
                        <div className={`w-16 h-16 bg-[#080b13] border border-[#1e2538] group-hover:border-${color}-500/50 rounded-2xl overflow-hidden shadow-[inset_0_0_10px_rgba(0,0,0,0.5)] transition-all duration-500 group-hover:shadow-[0_0_20px_currentColor] group-hover:scale-110 relative`}>
                          <img src={asset.url} alt={asset.name} className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className={`w-16 h-16 bg-[#080b13] border border-[#1e2538] group-hover:border-${color}-500/50 rounded-2xl flex items-center justify-center text-slate-400 shadow-[inset_0_0_10px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_20px_currentColor] group-hover:scale-110 transition-all duration-500 relative overflow-hidden`}>
                          {getAssetIcon(asset.type, color)}
                          {playingAudioId === asset.id && (
                            <div className="absolute bottom-2 flex gap-1 items-end h-4">
                              <div className="w-1 bg-cyan-400 animate-waveform" style={{ animationDelay: '0ms' }}></div>
                              <div className="w-1 bg-cyan-400 animate-waveform" style={{ animationDelay: '100ms' }}></div>
                              <div className="w-1 bg-cyan-400 animate-waveform" style={{ animationDelay: '200ms' }}></div>
                              <div className="w-1 bg-cyan-400 animate-waveform" style={{ animationDelay: '300ms' }}></div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Badge or Price */}
                      <div className="flex flex-col items-end gap-2">
                        {isStore && asset.badge && (
                          <div className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${asset.badge === 'Bestseller' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50' : 'bg-fuchsia-500/20 text-fuchsia-400 border border-fuchsia-500/50'}`}>
                            {asset.badge}
                          </div>
                        )}
                        {isStore ? (
                          <div className="bg-[#080b13] border border-yellow-500/30 px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-yellow-500">
                            <Coins size={12} />
                            <span className="text-[10px] font-black uppercase tracking-widest">{asset.price}</span>
                          </div>
                        ) : (
                          <button className="text-slate-500 hover:text-white transition-colors bg-[#080b13] p-2 rounded-xl border border-[#1e2538] hover:border-slate-600 hover:shadow-lg hover:scale-110">
                            <MoreVertical size={16} />
                          </button>
                        )}
                      </div>
                    </div>

                    <h3 className={`font-black uppercase tracking-tighter text-lg mb-1 truncate text-white group-hover:text-${color}-400 transition-colors drop-shadow-md`} title={asset.name}>
                      {asset.name}
                    </h3>

                    {/* Metadata Section */}
                    {isStore ? (
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-[9px] font-bold text-slate-400 truncate">by <span className="text-blue-400">{asset.creator || 'Visual Studio'}</span></span>
                        <span className="text-slate-600">•</span>
                        <span className="text-[9px] font-bold text-yellow-500">⭐ {asset.rating || '4.5'}</span>
                        <span className="text-slate-600">•</span>
                        <span className="text-[9px] font-bold text-slate-500">{asset.downloads || '1k+'} DLs</span>
                      </div>
                    ) : (
                      <div className="mb-3"></div>
                    )}

                    <div className="flex items-center gap-3">
                      <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{asset.size}</span>
                      <span className={`w-1 h-1 bg-${color}-500/50 rounded-full group-hover:animate-ping`} />
                      <span className={`text-[10px] font-black text-${color}-500 uppercase tracking-wider drop-shadow-[0_0_5px_currentColor]`}>{asset.type}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#1e2538] flex items-center justify-between relative z-10">
                    {isStore ? (
                      <button onClick={() => handlePurchase(asset)} disabled={isPurchasing} className={`w-full py-3 rounded-xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 transition-all ${coinBalance >= asset.price ? 'bg-fuchsia-600 hover:bg-fuchsia-500 text-white shadow-[0_0_15px_rgba(192,38,211,0.4)]' : 'bg-[#1e2538] text-slate-500 cursor-not-allowed'}`}>
                        {isPurchasing ? <Loader2 size={14} className="animate-spin" /> : <ShoppingCart size={14} />}
                        {coinBalance >= asset.price ? 'Purchase Asset' : 'Locked'}
                      </button>
                    ) : (
                      <>
                        <a href={asset.url} download target="_blank" rel="noopener noreferrer" className={`text-slate-400 hover:text-${color}-400 transition-colors hover:scale-125`}><Download size={16} /></a>
                        <button onClick={() => handleDelete(asset.id)} className="text-slate-400 hover:text-red-500 transition-colors hover:scale-125"><Trash2 size={16} /></button>
                      </>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </main>

      {/* Upload Asset Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0b0f19]/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-[420px] bg-[#11141e] rounded-2xl border border-[#1e2538] shadow-[0_0_40px_rgba(0,0,0,0.8)] overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-blue-500/20 blur-[80px] pointer-events-none rounded-full mix-blend-screen"></div>

            <div className="flex justify-between items-start p-6 border-b border-white/5 relative z-10">
              <div>
                <h2 className="text-xl font-black text-white tracking-tight">Categorize Asset</h2>
                <p className="text-xs text-slate-400 mt-1 font-medium">Assign a category to your new upload.</p>
              </div>
              <button onClick={() => { setIsUploadModalOpen(false); setUploadFile(null); if (fileInputRef.current) fileInputRef.current.value = ''; }} className="text-slate-500 hover:text-white bg-[#151a23] p-1.5 rounded-lg border border-white/5 transition-colors">
                <MoreVertical size={18} />
              </button>
            </div>

            <div className="p-6 space-y-5 relative z-10">
              <div className="bg-[#151a23] border border-white/5 p-4 rounded-xl flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <FileCode size={20} />
                </div>
                <div className="overflow-hidden">
                  <p className="text-white font-bold text-sm truncate">{uploadFile?.name}</p>
                  <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">{(uploadFile?.size / 1024).toFixed(1)} KB</p>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-300 uppercase tracking-widest mb-2">Asset Name</label>
                <input
                  type="text"
                  value={uploadName}
                  onChange={e => setUploadName(e.target.value)}
                  className="w-full bg-[#151a23] border border-white/5 focus:border-blue-500/50 outline-none rounded-xl px-4 py-3.5 text-sm text-white shadow-inner"
                  placeholder="e.g. Hero Sprite"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-300 uppercase tracking-widest mb-2">Asset Category</label>
                <select
                  value={uploadCategory}
                  onChange={e => setUploadCategory(e.target.value)}
                  className="w-full bg-[#151a23] border border-white/5 focus:border-blue-500/50 outline-none rounded-xl px-4 py-3.5 text-sm text-white shadow-inner font-bold uppercase tracking-widest appearance-none"
                >
                  {ASSET_CATEGORIES.filter(c => c.id !== 'all').map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="p-6 pt-2 flex justify-end gap-3 relative z-10">
              <button onClick={() => { setIsUploadModalOpen(false); setUploadFile(null); if (fileInputRef.current) fileInputRef.current.value = ''; }} className="px-5 py-2.5 rounded-xl text-slate-500 hover:text-white font-bold text-xs tracking-widest uppercase transition-colors">Cancel</button>
              <div className="relative group/btn cursor-pointer" onClick={handleFileUpload}>
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-fuchsia-500 rounded-xl blur opacity-40 group-hover/btn:opacity-80 transition duration-500"></div>
                <button disabled={isUploading} className="relative w-full bg-gradient-to-r from-blue-500 to-fuchsia-600 text-white font-black uppercase tracking-widest text-[11px] px-6 py-3 rounded-xl transition-transform active:scale-95 disabled:opacity-50">
                  {isUploading ? 'Uploading...' : 'Confirm Upload ->'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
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
    </div>
  );
};

export default AssetLibrary;