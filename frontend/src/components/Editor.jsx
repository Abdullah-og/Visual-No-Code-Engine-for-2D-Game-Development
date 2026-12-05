import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { DndContext, useDroppable, useDraggable, DragOverlay, PointerSensor, useSensor, useSensors, closestCenter } from "@dnd-kit/core";
import {
  ChevronLeft, Save, Play, MousePointer2,
  Trash2, Copy, Move, Layers, Settings, Settings2, ListPlus, X, AlertTriangle, Box, Plus,
  User, CircleDollarSign, Square, Image as ImageIcon, Skull, Triangle, Disc, Music, Volume2, Bot, Sliders
} from "lucide-react";

import { CanvasItem } from "./editor/CanvasItem";
import { PaletteItem } from "./editor/PaletteItem";
import { GameRunner } from "./editor/GameRunner";
import { LogicBuilderPanel } from "./editor/LogicBuilderPanel";
import { GameSettingsForm } from "./project/GameSettingsForm";
import { templates } from "../templates";

const GRID_SIZE = 20;
const snapToGrid = (value) => Math.round(value / GRID_SIZE) * GRID_SIZE;

const IconMap = {
  User, CircleDollarSign, Square, Image: ImageIcon, Skull, Triangle, Disc
};

const getIcon = (name) => IconMap[name] || Square;

const DraggablePaletteItem = ({ id, item }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: id,
    data: { item }
  });

  const IconComponent = getIcon(item.iconName);

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`p-3 rounded-xl border flex items-center gap-3 cursor-grab active:cursor-grabbing transition-all hover:scale-105 duration-200 touch-none ${isDragging
        ? 'border-cyan-500 bg-cyan-500/10 shadow-[0_0_20px_rgba(34,211,238,0.2)] opacity-50 z-50'
        : 'border-[#1e2538] bg-[#121622] hover:border-slate-600 hover:bg-[#1a2033]'
        }`}
    >
      {item.url ? (
        <div className="w-8 h-8 rounded-lg bg-[#0a0d14] border border-[#1e2538] overflow-hidden flex items-center justify-center shadow-inner">
          <img src={item.url} alt={item.name} className="w-full h-full object-cover" draggable={false} />
        </div>
      ) : (
        <div className="w-8 h-8 rounded-lg bg-[#0a0d14] border border-[#1e2538] flex items-center justify-center text-slate-400 shadow-inner">
          <IconComponent size={14} />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <span className="text-white text-[10px] font-black uppercase tracking-wider truncate block">{item.name || item.id}</span>
        <span className="text-slate-500 text-[8px] font-bold uppercase tracking-widest">{item.type}</span>
      </div>
      <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/50"></div>
    </div>
  );
};

const Editor = ({ user }) => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [scenes, setScenes] = useState([]);
  const [activeSceneId, setActiveSceneId] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [canvasItems, setCanvasItems] = useState([]);
  const [activeDrag, setActiveDrag] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showLogicPanel, setShowLogicPanel] = useState(false);
  const [showAudioManager, setShowAudioManager] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showMobilePalette, setShowMobilePalette] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [editorSettings, setEditorSettings] = useState({
    resolution: '800x600',
    width: 800,
    height: 600,
    difficulty: 'normal',
    bgmTrack: '',
    bgmVolume: 70,
    sfxVolume: 100
  });
  const [editorProjectName, setEditorProjectName] = useState('');
  const [editorDescription, setEditorDescription] = useState('');

  const [editingNodeId, setEditingNodeId] = useState(null);
  const [editingNodeName, setEditingNodeName] = useState("");
  const [activeTemplate, setActiveTemplate] = useState(templates.coin_collector);
  const [allProjectComponents, setAllProjectComponents] = useState({});
  const [userAssets, setUserAssets] = useState([]);
  const [audioAssets, setAudioAssets] = useState([]);
  const [imageAssets, setImageAssets] = useState([]);
  const [importedAssets, setImportedAssets] = useState([]);
  const [importedAudios, setImportedAudios] = useState([]);
  const [pickerType, setPickerType] = useState(null);
  const [pickerFilter, setPickerFilter] = useState('all');

  const { setNodeRef: setCanvasDropRef } = useDroppable({ id: "canvas" });
  const canvasRef = useRef(null);
  const hasInitializedRef = useRef(false);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 3 } })
  );

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const res = await fetch(`http://localhost:4000/projects/project/${projectId}`);
        const data = await res.json();
        setProject(data);
        setEditorProjectName(data.project_name || '');
        setEditorDescription(data.description || '');
        if (data.settings) {
          try {
            const parsed = typeof data.settings === 'string' ? JSON.parse(data.settings) : data.settings;
            setEditorSettings(prev => ({ ...prev, ...parsed }));
          } catch (e) { }
        }
        localStorage.setItem('lastProjectId', projectId);
        if (data.template_id && templates[data.template_id]) {
          setActiveTemplate(templates[data.template_id]);
        }
      } catch (err) { console.error(err); }
    };

    const fetchScenes = async () => {
      try {
        const res = await fetch(`http://localhost:4000/scenes/project/${projectId}`);
        if (res.ok) {
          const data = await res.json();
          setScenes(data);
          if (data.length > 0) {
            setActiveSceneId(data[0].id);
          } else {
            if (!hasInitializedRef.current) {
              hasInitializedRef.current = true;
              handleAddScene();
            }
          }
        }
      } catch (err) { console.error(err); }
    };

    const fetchAssets = async () => {
      try {
        if (!user) { alert("No active user memory found."); return false; }
        const userId = user.userId || user.id;
        const res = await fetch(`http://localhost:4000/assets/user/${userId}`);
        if (res.ok) {
          const data = await res.json();
          const audios = data.filter(a => a.type === 'audio');
          setUserAssets(data);
          setImageAssets(data.filter(a => a.type === 'image'));
          setAudioAssets(audios);
          // Removed alert as per user request to be subtle, let's just make the button text change or something
          return true;
        } else { alert("Failed to connect to Vault Server."); return false; }
      } catch (e) { console.error(e); alert("Network error while connecting to Vault."); return false; }
    };

    window.editorFetchAssets = fetchAssets;

    if (projectId) {
      hasInitializedRef.current = false;
      fetchProject();
      fetchScenes();
      fetchAssets();
    }
  }, [projectId]);

  useEffect(() => {
    if (project && project.template_id && templates[project.template_id]) {
      setActiveTemplate(templates[project.template_id]);
    }
  }, [project]);

  const handleLoadComponents = async (sceneId, template = activeTemplate) => {
    try {
      const res = await fetch(`http://localhost:4000/scenes/${sceneId}/components`);
      const data = await res.json();

      // Only populate template default components for the very first scene of a brand new project
      const isInitialScene = scenes.length <= 1 && (scenes.length === 0 || scenes[0].id === sceneId);
      if (data.length === 0 && isInitialScene && template && template.defaultComponents) {
        // Assign temporary unique IDs for client-side keys and dnd stability
        const tempIdBase = Date.now();
        const componentsWithTempIds = template.defaultComponents.map((c, idx) => ({
          ...c,
          id: c.id ? c.id.toString() : `temp_${c.type}_${idx}_${tempIdBase}`
        }));
        setCanvasItems(componentsWithTempIds);

        // Auto-save the default components to db so they persist
        const saveRes = await fetch(`http://localhost:4000/scenes/${sceneId}/components/save`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(template.defaultComponents),
        });

        if (saveRes.ok) {
          // Re-load the components from database to acquire true database persistent IDs
          try {
            const reloadRes = await fetch(`http://localhost:4000/scenes/${sceneId}/components`);
            if (reloadRes.ok) {
              const reloadedData = await reloadRes.json();
              setCanvasItems(reloadedData.map(c => ({
                id: c.id.toString(),
                type: c.type,
                x: c.x, y: c.y,
                width: c.width || 120, height: c.height || 60,
                rotation: c.rotation || 0,
                content: c.content || "",
              })));
            }
          } catch (reloadErr) {
            console.error("Failed to reload components after saving", reloadErr);
          }
        }
        return;
      }

      setCanvasItems(data.map(c => ({
        id: c.id.toString(),
        type: c.type,
        x: c.x, y: c.y,
        width: c.width || 120, height: c.height || 60,
        rotation: c.rotation || 0,
        content: c.content || "",
      })));
    } catch (err) { console.error(err); }
  };

  useEffect(() => {
    if (activeSceneId) {
      handleLoadComponents(activeSceneId, activeTemplate);
    }
  }, [activeSceneId, activeTemplate]);

  // Global Keyboard Shortcuts for One-Click Testing Simulation (Ctrl+Enter or F5)
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      const tag = e.target.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;

      if ((e.ctrlKey && e.key === 'Enter') || e.key === 'F5') {
        e.preventDefault();
        if (!isPlaying) {
          handleExecuteRender();
        } else {
          setIsPlaying(false);
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isPlaying, scenes, canvasItems, activeSceneId, activeTemplate, projectId]);

  const handleAddScene = async () => {
    if (activeSceneId) {
      try {
        await fetch(`http://localhost:4000/scenes/${activeSceneId}/components/save`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(canvasItems),
        });
      } catch (e) { console.error("Auto-save failed", e); }
    }

    const isFirstScene = scenes.length === 0;
    const sceneName = `Scene ${scenes.length + 1}`;
    try {
      const res = await fetch(`http://localhost:4000/scenes/project/${projectId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: sceneName })
      });
      if (res.ok) {
        const newScene = await res.json();
        setScenes(prev => [...prev, newScene]);
        setActiveSceneId(newScene.id);

        if (isFirstScene && activeTemplate && activeTemplate.defaultComponents) {
          const tempIdBase = Date.now();
          const componentsWithTempIds = activeTemplate.defaultComponents.map((c, idx) => ({
            ...c,
            id: c.id ? c.id.toString() : `temp_${c.type}_${idx}_${tempIdBase}`
          }));
          setCanvasItems(componentsWithTempIds);

          try {
            const saveRes = await fetch(`http://localhost:4000/scenes/${newScene.id}/components/save`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(activeTemplate.defaultComponents),
            });
            if (saveRes.ok) {
              const reloadRes = await fetch(`http://localhost:4000/scenes/${newScene.id}/components`);
              if (reloadRes.ok) {
                const reloadedData = await reloadRes.json();
                setCanvasItems(reloadedData.map(c => ({
                  id: c.id.toString(),
                  type: c.type,
                  x: c.x, y: c.y,
                  width: c.width || 120, height: c.height || 60,
                  rotation: c.rotation || 0,
                  content: c.content || "",
                })));
              }
            }
          } catch (saveErr) {
            console.error("Failed to auto-save default components for initial scene", saveErr);
          }
        } else {
          // Newly added scenes (Scene 2, Scene 3, etc.) start completely blank so the user can build from scratch!
          setCanvasItems([]);
          try {
            await fetch(`http://localhost:4000/scenes/${newScene.id}/components/save`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify([]),
            });
          } catch (saveErr) {
            console.error("Failed to initialize empty scene", saveErr);
          }
        }
      }
    } catch (err) { console.error(err); }
  };

  const handleClearCanvas = async () => {
    setCanvasItems([]);
    if (activeSceneId) {
      try {
        await fetch(`http://localhost:4000/scenes/${activeSceneId}/components/save`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify([]),
        });
      } catch (e) {
        console.error("Failed to clear scene components", e);
      }
    }
  };

  const handleSceneSwitch = async (newSceneId) => {
    if (activeSceneId === newSceneId) return;
    if (activeSceneId) {
      try {
        await fetch(`http://localhost:4000/scenes/${activeSceneId}/components/save`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(canvasItems),
        });
      } catch (e) { console.error("Auto-save failed", e); }
    }
    setActiveSceneId(newSceneId);
  };

  const requestDeleteScene = (e, sceneId) => {
    e.stopPropagation();
    if (scenes.length <= 1) {
      setErrorMsg("Cannot delete the last scene.");
      setTimeout(() => setErrorMsg(""), 3000);
      return;
    }
    setDeleteDialog(sceneId);
  };

  const confirmDeleteScene = async () => {
    if (!deleteDialog) return;
    try {
      const res = await fetch(`http://localhost:4000/scenes/${deleteDialog}`, { method: 'DELETE' });
      if (res.ok) {
        const newScenes = scenes.filter(s => s.id !== deleteDialog);
        setScenes(newScenes);
        if (activeSceneId === deleteDialog) setActiveSceneId(newScenes[0].id);
      }
    } catch (err) { console.error(err); }
    setDeleteDialog(null);
  };

  const handleDragEnd = (event) => {
    const { active, delta } = event;
    const editorRect = document.getElementById('editor-canvas')?.getBoundingClientRect();
    if (!editorRect) return;

    let itemTemplate = activeTemplate.palette.find(i => i.id === active.id);
    let customAsset = null;

    // Check if dragging from sidebar palette (itemTemplate or customAsset)
    if (!itemTemplate) {
      customAsset = imageAssets.find(a => `custom_${a.id}` === active.id);
    }

    if (itemTemplate || customAsset) {
      let contentStr = '';
      let itemType = 'CustomSprite';
      let itemWidth = 64;
      let itemHeight = 64;

      if (itemTemplate) {
        contentStr = itemTemplate.content;
        itemType = itemTemplate.type;
        itemWidth = itemTemplate.defaultWidth || 64;
        itemHeight = itemTemplate.defaultHeight || 64;
      } else if (customAsset) {
        contentStr = JSON.stringify({ image_url: customAsset.url, physics: { gravity: false } });
        itemType = 'CustomSprite';
      }

      if (itemType === 'Player') {
        let parsed = {};
        try { parsed = JSON.parse(contentStr || '{}'); } catch (e) { }
        if (!parsed.logic || !parsed.logic.inputs) {
          const isTopDown = activeTemplate?.id === 'maze' || activeTemplate?.id === 'puzzle';
          parsed.logic = {
            inputs: isTopDown ? {
              ArrowLeft: 'MoveLeft',
              ArrowRight: 'MoveRight',
              ArrowUp: 'MoveUp',
              ArrowDown: 'MoveDown',
              Space: 'Fixed'
            } : {
              ArrowLeft: 'MoveLeft',
              ArrowRight: 'MoveRight',
              ArrowUp: 'Jump',
              ArrowDown: 'Fixed',
              Space: 'Jump'
            },
            interactions: parsed.logic?.interactions || [
              { targetType: 'Coin', action: 'AddScore' },
              { targetType: 'Enemy', action: 'TakeDamage' },
              { targetType: 'Spike', action: 'GameOver' },
              { targetType: 'Portal', action: 'NextScene' },
              { targetType: 'Platform', action: 'Bounce' }
            ]
          };
          contentStr = JSON.stringify(parsed);
        }
      }

      const pointerX = event.activatorEvent.clientX;
      const pointerY = event.activatorEvent.clientY;

      const newItem = {
        id: `${itemType}_${Date.now()}`,
        type: itemType,
        x: snapToGrid(Math.max(0, Math.min(800 - itemWidth, pointerX - editorRect.left - 30))),
        y: snapToGrid(Math.max(0, Math.min(600 - itemHeight, pointerY - editorRect.top - 30))),
        width: itemWidth,
        height: itemHeight,
        rotation: 0,
        content: contentStr
      };
      setCanvasItems([...canvasItems, newItem]);
    } else {
      // Dragging an existing item inside canvas
      setCanvasItems((prev) =>
        prev.map((item) =>
          item.id === active.id
            ? { ...item, x: snapToGrid(item.x + delta.x), y: snapToGrid(item.y + delta.y) }
            : item
        )
      );
    }
    setActiveDrag(null);
  };

  const handleSave = async () => {
    if (!activeSceneId) return;
    try {
      const res = await fetch(`http://localhost:4000/scenes/${activeSceneId}/components/save`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(canvasItems),
      });
      if (res.ok) {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      }
    } catch (err) { console.error("Save failed:", err); }
  };

  const handleExecuteRender = async () => {
    if (activeSceneId) await handleSave();
    let currentScenes = scenes;
    try {
      const sceneRes = await fetch(`http://localhost:4000/scenes/project/${projectId}`);
      if (sceneRes.ok) {
        currentScenes = await sceneRes.json();
        setScenes(currentScenes);
      }
    } catch (e) {
      console.error("Error refreshing scenes before execution", e);
    }

    const comps = {};
    for (const scene of currentScenes) {
      try {
        const res = await fetch(`http://localhost:4000/scenes/${scene.id}/components`);
        if (res.ok) {
          const data = await res.json();
          comps[scene.id] = data.map(c => ({
            id: c.id.toString(), type: c.type, x: c.x, y: c.y,
            width: c.width || 120, height: c.height || 60,
            rotation: c.rotation || 0, content: c.content || ""
          }));
        }
      } catch (e) { console.error(e); }
    }
    if (activeSceneId) comps[activeSceneId] = canvasItems;
    setAllProjectComponents(comps);
    setIsPlaying(true);
  };

  const getSoundRuleValue = (event, target) => {
    const rule = canvasItems.find(i => {
      if (i.type !== 'LogicRule') return false;
      const parsed = i.content ? JSON.parse(i.content) : {};
      return parsed.action === 'PlaySound' && parsed.event === event && parsed.target === target;
    });
    return rule ? (JSON.parse(rule.content).value || '') : '';
  };

  const setSoundRuleValue = (event, target, audioUrl) => {
    const filtered = canvasItems.filter(i => {
      if (i.type !== 'LogicRule') return true;
      const parsed = i.content ? JSON.parse(i.content) : {};
      return !(parsed.action === 'PlaySound' && parsed.event === event && parsed.target === target);
    });

    if (audioUrl) {
      const newRule = {
        id: `rule_${Date.now()}_${target}`,
        type: 'LogicRule',
        x: 0, y: 0, width: 0, height: 0,
        content: JSON.stringify({
          event: event,
          target: target,
          action: 'PlaySound',
          value: audioUrl
        })
      };
      setCanvasItems([...filtered, newRule]);
    } else {
      setCanvasItems(filtered);
    }
  };

  const selectedItem = canvasItems.find(i => selectedIds.includes(i.id));

  return (
    <div className="h-[calc(100dvh-57px)] sm:h-[calc(100dvh-69px)] w-full bg-[#050508] flex flex-col overflow-hidden text-white font-sans relative">

      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-cyan-500/10 blur-[120px] rounded-full mix-blend-screen animate-pulse-glow"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full mix-blend-screen animate-pulse-glow" style={{ animationDelay: "2s" }}></div>
      </div>

      <header className="min-h-14 sm:h-16 py-2 bg-[#080b13]/80 backdrop-blur-2xl border-b border-[#1e2538] flex flex-wrap items-center justify-between gap-2 px-3 sm:px-6 z-30 shrink-0">
        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
          <button onClick={() => navigate('/dashboard')} className="p-2 bg-white/5 hover:bg-white/10 rounded-xl transition-colors shrink-0"><ChevronLeft size={18} /></button>
          <button
            onClick={() => setShowMobilePalette(!showMobilePalette)}
            className="md:hidden p-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 rounded-xl transition-colors shrink-0"
            title="Toggle Scene Graph & Entity Palette"
          >
            <Layers size={16} />
          </button>
          <span className="text-[11px] sm:text-xs font-bold tracking-widest uppercase truncate max-w-[110px] sm:max-w-[200px] md:max-w-xs">{project?.project_name || "Synthesizing..."}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-3">
          <button
            onClick={() => {
              setEditorProjectName(project?.project_name || '');
              setEditorDescription(project?.description || '');
              if (project?.settings) {
                try {
                  const parsed = typeof project.settings === 'string' ? JSON.parse(project.settings) : project.settings;
                  setEditorSettings(prev => ({ ...prev, ...parsed }));
                } catch (e) { }
              }
              setShowSettingsModal(true);
            }}
            className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 sm:py-2.5 bg-[#121622] hover:bg-[#1a2033] border border-[#1e2538] hover:border-blue-500/40 text-blue-400 rounded-xl text-[10px] font-black uppercase transition-colors"
            title="Configure Game Title, Resolution, BGM & SFX"
          >
            <Sliders size={14} /> <span className="hidden sm:inline">Game Settings</span>
          </button>
          <button onClick={() => {
            if (window.editorFetchAssets) window.editorFetchAssets();
            setShowAudioManager(true);
          }} className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-5 py-2 sm:py-2.5 bg-[#121622] hover:bg-[#1a2033] border border-[#1e2538] text-cyan-400 rounded-xl text-[10px] font-black uppercase transition-colors" title="Audio Engine">
            <Volume2 size={14} /> <span className="hidden sm:inline">Audio Engine</span>
          </button>
          <button
            onClick={() => setShowLogicPanel(true)}
            className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-5 py-2 sm:py-2.5 bg-[#121622] hover:bg-[#1a2033] border border-[#1e2538] text-purple-400 rounded-xl text-[10px] font-black uppercase transition-colors"
            title="Configure NPC Behaviors, AI Rules & Logic Matrix"
          >
            <Bot size={14} /> <span className="hidden sm:inline">AI & Logic</span>
          </button>
          <button onClick={handleSave} className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-5 py-2 sm:py-2.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-[10px] font-black uppercase transition-colors" title="Save Project">
            <Save size={14} /> <span className="hidden sm:inline">Save</span>
          </button>
          <button
            onClick={handleExecuteRender}
            title="One-Click Play Test Simulation (Ctrl + Enter / F5)"
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-cyan-500 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-black rounded-xl text-[10px] font-black uppercase tracking-wider transition-all shadow-lg shadow-cyan-500/20 active:scale-95 group"
          >
            <Play size={13} className="fill-black group-hover:scale-110 transition-transform" />
            <span>Play<span className="hidden sm:inline"> Test</span></span>
            <span className="hidden lg:inline text-[8px] bg-black/20 text-black/80 px-1.5 py-0.5 rounded font-mono font-bold border border-black/10">Ctrl+↵</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden z-10 relative">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={(e) => setActiveDrag({ id: e.active.id })}
          onDragEnd={handleDragEnd}
        >
          {/* Mobile Palette Backdrop */}
          {showMobilePalette && (
            <div
              onClick={() => setShowMobilePalette(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden"
            />
          )}

          {/* LEFT PANEL */}
          <aside className={`fixed md:static inset-y-0 left-0 z-40 w-72 md:w-64 lg:w-72 shrink-0 bg-[#080b13]/95 md:bg-[#080b13]/80 backdrop-blur-2xl border-r border-[#1e2538] flex flex-col transition-transform duration-300 md:translate-x-0 ${showMobilePalette ? 'translate-x-0' : '-translate-x-full'}`}>
            {/* SCENES MENU */}
            <div className="p-5 border-b border-[#1e2538] shrink-0">
              <div className="flex items-center justify-between mb-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Layers size={12} /> Scene Graph
                </p>
                <div className="flex gap-2">
                  <button onClick={() => setShowLogicPanel(true)} className="text-purple-400 p-1.5 bg-purple-500/10 hover:bg-purple-500/20 rounded-md transition border border-purple-500/20" title="Logic Matrix">
                    <Settings2 size={14} />
                  </button>
                  <button onClick={handleAddScene} className="text-cyan-500/70 hover:text-cyan-400 p-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 rounded-md transition border border-cyan-500/20" title="Add Scene">
                    <ListPlus size={14} />
                  </button>
                  <button onClick={() => setShowMobilePalette(false)} className="md:hidden text-slate-400 hover:text-white p-1.5 bg-white/5 rounded-md border border-white/10" title="Close Palette">
                    <X size={14} />
                  </button>
                </div>
              </div>
              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                {scenes.map(scene => (
                  <div key={scene.id} onClick={() => handleSceneSwitch(scene.id)} className={`group relative flex items-center justify-between px-4 py-2.5 rounded-xl cursor-pointer text-xs font-bold transition-all border ${activeSceneId === scene.id ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30' : 'bg-transparent text-slate-500 border-transparent hover:bg-white/5 hover:text-white'
                    }`}>
                    <span className="truncate tracking-widest uppercase text-[10px]">{scene.name}</span>
                    <button onClick={(e) => requestDeleteScene(e, scene.id)} className="opacity-0 group-hover:opacity-100 hover:text-red-500 transition ml-2">
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* SIDEBAR PALETTE & ASSETS */}
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="p-4 border-b border-[#1e2538] flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                  <Box size={16} className="text-cyan-400" />
                </div>
                <h2 className="text-white font-black uppercase tracking-widest text-xs">Entity Palette</h2>
              </div>

              <div className="p-4 space-y-3 overflow-y-auto flex-1 custom-scrollbar">
                {activeTemplate.palette.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-8 text-center px-4 border border-dashed border-[#1e2538] rounded-2xl bg-white/5">
                    <Box size={24} className="text-slate-500 mb-3" />
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4 leading-relaxed">No default entities available.</p>
                    <button
                      onClick={() => { setPickerType('image'); setPickerFilter('all'); }}
                      className="w-full py-3 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(34,211,238,0.1)]"
                    >
                      <Plus size={14} /> Import Components
                    </button>
                  </div>
                )}
                {activeTemplate.palette.map((item) => (
                  <DraggablePaletteItem key={item.id} id={item.id} item={item} />
                ))}

                {/* Custom Assets Vault Section */}
                {importedAssets.length > 0 && (
                  <div className="mt-8 pt-4 border-t border-[#1e2538]">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-slate-400 font-black uppercase tracking-widest text-[9px]">Project Assets</h3>
                      <button onClick={() => { setPickerType('image'); setPickerFilter('all'); }} className="text-cyan-400 hover:text-cyan-300 transition-colors" title="Import More">
                        <Plus size={12} />
                      </button>
                    </div>
                    <div className="space-y-3">
                      {importedAssets.map((asset) => (
                        <DraggablePaletteItem
                          key={`custom_${asset.id}`}
                          id={`custom_${asset.id}`}
                          item={{
                            id: `custom_${asset.id}`,
                            iconName: 'Image',
                            type: 'CustomSprite',
                            name: asset.name,
                            url: asset.url
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Always show an Import button at the bottom if palette isn't totally empty (which already has its own big button) */}
                {activeTemplate.palette.length > 0 && (
                  <div className="pt-4 mt-4 border-t border-[#1e2538]">
                    <button
                      onClick={() => { setPickerType('image'); setPickerFilter('all'); }}
                      className="w-full py-3 bg-fuchsia-500/10 hover:bg-fuchsia-500/20 text-fuchsia-400 border border-fuchsia-500/30 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                    >
                      <Plus size={14} /> Import From Vault
                    </button>
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* CANVAS */}
          <main className="flex-1 relative flex overflow-auto p-4 sm:p-8 bg-[#050508] custom-scrollbar" id="editor-container" onClick={() => setSelectedIds([])}>
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-screen"
              style={{ backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`, backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px` }} />

            {/* Top Canvas Bar: Active Scene Name & Clear Canvas */}
            <div className="fixed md:absolute top-[118px] md:top-4 left-4 right-4 sm:left-6 sm:right-6 flex items-center justify-between pointer-events-none z-10">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#080b14]/90 backdrop-blur-md border border-[#1e2538] rounded-xl text-slate-300 font-mono text-[11px] pointer-events-auto shadow-lg shadow-black/40">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>


              </div>

              {canvasItems.length > 0 && (
                <button
                  onClick={handleClearCanvas}
                  title="Clear All Entities in this Scene to Start Blank"
                  className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/20 hover:border-red-500/40 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all pointer-events-auto flex items-center gap-1.5 shadow-lg shadow-black/40"
                >
                  <Trash2 size={12} />
                  <span>Clear all</span>
                </button>
              )}
            </div>

            <div
              id="editor-canvas"
              ref={(node) => { canvasRef.current = node; setCanvasDropRef(node); }}
              className="w-[800px] h-[600px] shrink-0 m-auto bg-[#080b14] border-2 border-[#1e2538] relative shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden"
              style={{
                backgroundImage: 'radial-gradient(circle, #1e2538 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }}
            >
              {canvasItems.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-[#1e2538] pointer-events-none">
                  <Box size={48} className="mb-4 opacity-50" />
                  <p className="font-black text-xl tracking-widest uppercase opacity-50">Empty Workspace</p>
                  <p className="text-[10px] font-bold tracking-widest uppercase mt-2 opacity-40">Drag & Drop Entities to Begin</p>
                </div>
              )}
              {canvasItems.map(item => (
                <CanvasItem
                  key={item.id}
                  {...item}
                  selected={selectedIds.includes(item.id)}
                  onSelect={(id, shift) => {
                    if (shift) setSelectedIds(p => p.includes(id) ? p.filter(i => i !== id) : [...p, id]);
                    else setSelectedIds([id]);
                  }}
                  onDoubleClick={(id) => {
                    setEditingNodeId(id);
                    const parsed = item.content ? JSON.parse(item.content) : {};
                    setEditingNodeName(parsed.customName || item.type);
                  }}
                  onResize={(id, w, h) => setCanvasItems(prev => prev.map(i => i.id === id ? { ...i, width: w, height: h } : i))}
                  onRotate={(id, rot) => setCanvasItems(prev => prev.map(i => i.id === id ? { ...i, rotation: rot } : i))}
                  onContentChange={(id, text) => setCanvasItems(prev => prev.map(i => i.id === id ? { ...i, content: text } : i))}
                />
              ))}
            </div>
          </main>



          {activeDrag && (
            <DragOverlay dropAnimation={null}>
              <div className="bg-black/80 backdrop-blur-xl border border-cyan-500 text-white px-5 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-[0_0_30px_rgba(34,211,238,0.3)]">
                Deploying Asset...
              </div>
            </DragOverlay>
          )}

        </DndContext>
      </div>

      {showSuccess && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="bg-black/80 border border-emerald-500/50 backdrop-blur-3xl px-8 py-4 rounded-2xl shadow-[0_0_40px_rgba(16,185,129,0.3)] flex items-center gap-5">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400">
              <Save size={16} />
            </div>
            <div>
              <h3 className="text-white text-[10px] font-black uppercase tracking-[0.2em]">Matrix Synchronized</h3>
              <p className="text-emerald-400/70 text-[9px] font-bold uppercase tracking-widest mt-1">Project assets locked in core.</p>
            </div>
          </div>
        </div>
      )}

      {errorMsg && (
        <div className="fixed top-20 right-10 z-[100] animate-in fade-in slide-in-from-top-5 duration-300">
          <div className="bg-black/80 border border-pink-500/50 backdrop-blur-3xl px-6 py-4 rounded-xl flex items-center gap-4 shadow-[0_0_40px_rgba(236,72,153,0.3)]">
            <div className="bg-pink-500/20 p-2 rounded-full border border-pink-500/30">
              <AlertTriangle className="text-pink-400" size={16} />
            </div>
            <p className="text-pink-400 text-[10px] font-black uppercase tracking-[0.2em]">{errorMsg}</p>
          </div>
        </div>
      )}

      {deleteDialog && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xl z-[100] flex items-center justify-center animate-in fade-in duration-200 p-4">
          <div className="bg-[#080b13] border border-[#1e2538] p-8 rounded-3xl shadow-[0_0_100px_rgba(0,0,0,0.8)] max-w-sm w-full relative overflow-hidden">
            <div className="absolute top-[-50px] right-[-50px] w-[200px] h-[200px] bg-red-500/10 blur-[80px] rounded-full pointer-events-none"></div>

            <div className="flex items-start gap-5 mb-6 relative z-10">
              <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center shrink-0 border border-red-500/50">
                <AlertTriangle className="text-red-500" size={20} />
              </div>
              <div>
                <h3 className="text-white font-black text-xl tracking-tighter mt-1">Delete Scene?</h3>
                <p className="text-slate-400 text-[10px] font-medium mt-2 leading-relaxed">Game entities will be lost permanently.</p>
              </div>
            </div>

            <div className="flex gap-4 mt-8 pt-6 border-t border-[#1e2538] relative z-10">
              <button onClick={() => setDeleteDialog(null)} className="flex-1 px-4 py-3.5 bg-[#121622] hover:bg-[#1a2033] text-slate-400 hover:text-white rounded-xl transition-colors text-[9px] uppercase tracking-widest font-black border border-[#1e2538]">
                Cancel
              </button>
              <button onClick={confirmDeleteScene} className="flex-1 px-4 py-3.5 bg-red-500 hover:bg-red-600 text-white rounded-xl text-[9px] uppercase tracking-widest font-black transition-colors">
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Phaser Game Launcher Layer */}
      {isPlaying && (
        <GameRunner
          projectScenes={scenes}
          allComponents={allProjectComponents}
          audioAssets={audioAssets}
          projectId={projectId}
          templateId={activeTemplate.id}
          activeSceneId={activeSceneId}
          onExit={() => setIsPlaying(false)}
          projectTitle={project?.project_name}
          projectSettings={project?.settings}
        />
      )}

      {/* Logic Builder Overlay */}
      {showLogicPanel && (
        <LogicBuilderPanel
          canvasItems={canvasItems}
          setCanvasItems={setCanvasItems}
          audioAssets={audioAssets}
          onClose={() => {
            setShowLogicPanel(false);
            handleSave();
          }}
        />
      )}

      {/* Audio Manager Overlay */}
      {showAudioManager && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#0b0f19] border border-cyan-500/30 rounded-3xl w-full max-w-md p-5 sm:p-8 shadow-[0_0_50px_rgba(34,211,238,0.2)] relative overflow-hidden">
            <div className="absolute top-[-50px] left-[-50px] w-32 h-32 bg-cyan-500/20 blur-[50px] rounded-full pointer-events-none"></div>

            <div className="flex justify-between items-center mb-8 relative z-10">
              <div>
                <h2 className="text-xl font-black text-white tracking-tighter flex items-center gap-2">
                  <Volume2 className="text-cyan-400" size={20} /> Audio Engine
                </h2>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">Quick Sound Binding</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={async (e) => {
                    const btn = e.target;
                    const originalText = btn.innerText;
                    btn.innerText = "Syncing...";
                    if (window.editorFetchAssets) {
                      await window.editorFetchAssets();
                    }
                    btn.innerText = "Synced!";
                    setTimeout(() => btn.innerText = originalText, 2000);
                  }}
                  className="text-[9px] font-black uppercase tracking-widest bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 px-4 py-2 rounded-lg border border-cyan-500/30 transition-colors"
                >
                  Sync Vault
                </button>
                <button onClick={() => setShowAudioManager(false)} className="text-slate-500 hover:text-white p-2 bg-[#121622] rounded-xl border border-[#1e2538] transition-colors">
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="space-y-4 relative z-10">
              {importedAudios.length === 0 ? (
                <div className="text-center py-8 border border-dashed border-[#1e2538] rounded-xl bg-white/5">
                  <Music size={24} className="text-slate-500 mb-3 mx-auto" />
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4">No audios imported yet.</p>
                  <button onClick={() => { setPickerType('audio'); setPickerFilter('all'); setShowAudioManager(false); }} className="px-6 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-lg text-[10px] font-black uppercase tracking-widest transition-colors shadow-[0_0_15px_rgba(34,211,238,0.1)]">
                    Import Audio
                  </button>
                </div>
              ) : (
                <div className="space-y-3 max-h-[40vh] overflow-y-auto custom-scrollbar pr-2">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Project Audios</h3>
                    <button onClick={() => { setPickerType('audio'); setPickerFilter('all'); setShowAudioManager(false); }} className="text-cyan-400 text-[10px] hover:underline font-bold uppercase tracking-widest">
                      + Import More
                    </button>
                  </div>
                  {importedAudios.map(audio => (
                    <div key={audio.id} className="bg-[#121622] border border-[#1e2538] p-4 rounded-xl flex items-center gap-4 hover:border-cyan-500/30 transition-colors">
                      <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
                        <Music size={16} className="text-cyan-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-bold text-xs uppercase tracking-wider truncate" title={audio.name}>{audio.name}</p>
                        <p className="text-slate-500 text-[9px] uppercase tracking-widest truncate">{audio.category || 'Audio'}</p>
                      </div>
                      <button onClick={() => {
                        setImportedAudios(importedAudios.filter(a => a.id !== audio.id));
                      }} className="text-slate-500 hover:text-red-500 p-2 shrink-0">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-8 pt-6 border-t border-[#1e2538] flex justify-end relative z-10">
              <button onClick={() => setShowAudioManager(false)} className="px-8 py-3 bg-cyan-500 text-black font-black uppercase tracking-widest text-[10px] rounded-xl hover:bg-cyan-400 transition-colors">
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ASSET PICKER MODAL */}
      {pickerType && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-4 bg-[#050508]/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl bg-[#0b0f19] border border-[#1e2538] rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col h-[88vh] sm:h-[80vh]">

            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[#1e2538] shrink-0">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center">
                  {pickerType === 'image' ? <Layers size={20} className="text-fuchsia-400" /> : <Music size={20} className="text-fuchsia-400" />}
                </div>
                <div>
                  <h2 className="text-xl font-black text-white uppercase tracking-tighter">{pickerType === 'image' ? 'Image Vault' : 'Audio Vault'}</h2>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select an asset to import into your project</p>
                </div>
              </div>
              <button onClick={() => { setPickerType(null); if (pickerType === 'audio') setShowAudioManager(true); }} className="text-slate-500 hover:text-white p-2 bg-[#121622] rounded-xl border border-[#1e2538] transition-colors">
                <X size={16} />
              </button>
            </div>

            {/* Modal Body - Asset Grid */}
            <div className="p-6 overflow-y-auto flex-1 custom-scrollbar flex flex-col">

              {/* Category Filter */}
              <div className="flex gap-2 mb-6 overflow-x-auto pb-2 shrink-0 custom-scrollbar">
                <button
                  onClick={() => setPickerFilter('all')}
                  className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-colors ${pickerFilter === 'all'
                    ? 'bg-fuchsia-500 text-white shadow-[0_0_10px_rgba(192,38,211,0.5)]'
                    : 'bg-[#121622] text-slate-400 hover:text-white border border-[#1e2538]'
                    }`}
                >
                  All
                </button>
                {Array.from(new Set((pickerType === 'image' ? imageAssets : audioAssets).map(a => a.category || 'other'))).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setPickerFilter(cat)}
                    className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-colors ${pickerFilter === cat
                      ? 'bg-fuchsia-500 text-white shadow-[0_0_10px_rgba(192,38,211,0.5)]'
                      : 'bg-[#121622] text-slate-400 hover:text-white border border-[#1e2538]'
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {(pickerType === 'image' ? imageAssets : audioAssets).filter(a => pickerFilter === 'all' || (a.category || 'other') === pickerFilter).length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-12">
                  <Box size={48} className="text-slate-600 mb-4" />
                  <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-2">No Assets Found</p>
                  <p className="text-slate-500 text-[10px] uppercase tracking-widest mb-6">Try a different category or upload more assets.</p>
                  <button onClick={() => navigate('/assets')} className="px-6 py-3 bg-fuchsia-600 text-white font-black uppercase tracking-widest text-[10px] rounded-xl hover:bg-fuchsia-500 transition-colors shadow-[0_0_15px_rgba(192,38,211,0.4)]">
                    Go to Global Asset Vault
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {(pickerType === 'image' ? imageAssets : audioAssets)
                    .filter(a => pickerFilter === 'all' || (a.category || 'other') === pickerFilter)
                    .map((asset) => {
                      const isSelected = pickerType === 'image'
                        ? importedAssets.find(a => a.id === asset.id)
                        : importedAudios.find(a => a.id === asset.id);

                      return (
                        <div
                          key={asset.id}
                          onClick={() => {
                            if (pickerType === 'image') {
                              if (!importedAssets.find(a => a.id === asset.id)) {
                                setImportedAssets([...importedAssets, asset]);
                              }
                            } else {
                              if (!importedAudios.find(a => a.id === asset.id)) {
                                setImportedAudios([...importedAudios, asset]);
                              }
                            }
                            setPickerType(null);
                            if (pickerType === 'audio') setShowAudioManager(true);
                          }}
                          className={`bg-[#121622] border ${isSelected ? 'border-green-500/50' : 'border-[#1e2538]'} hover:border-fuchsia-500/50 rounded-xl p-3 cursor-pointer group hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_10px_20px_rgba(192,38,211,0.1)] flex flex-col`}
                        >
                          <div className="aspect-square bg-[#080b13] rounded-lg overflow-hidden border border-[#1e2538] group-hover:border-fuchsia-500/30 mb-3 relative flex items-center justify-center">
                            {isSelected && (
                              <div className="absolute top-2 right-2 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white border-2 border-[#121622] z-10 shadow-md">
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                              </div>
                            )}
                            {pickerType === 'image' ? (
                              <img src={asset.url} alt={asset.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100" />
                            ) : (
                              <Music size={32} className={`transition-colors ${isSelected ? 'text-green-500' : 'text-slate-500 group-hover:text-fuchsia-400'}`} />
                            )}
                          </div>
                          <p className="text-white font-black uppercase text-[10px] tracking-wider truncate mb-1" title={asset.name}>{asset.name}</p>
                          <p className="text-slate-500 text-[8px] font-bold uppercase tracking-widest">{asset.category || 'Other'}</p>
                        </div>
                      )
                    })}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-6 border-t border-[#1e2538] bg-[#121622] flex flex-col sm:flex-row justify-between items-center gap-3 shrink-0">
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-center sm:text-left">
                Missing something? Upload directly to <button onClick={() => navigate('/assets')} className="text-fuchsia-400 hover:underline">Asset Vault</button>
              </p>
              <button onClick={() => { setPickerType(null); if (pickerType === 'audio') setShowAudioManager(true); }} className="w-full sm:w-auto px-6 py-3 border border-[#1e2538] text-slate-400 hover:text-white font-black uppercase tracking-widest text-[10px] rounded-xl hover:bg-white/5 transition-colors">
                Cancel
              </button>
            </div>

          </div>
        </div>
      )}

      {/* NODE INSPECTOR MODAL */}
      {editingNodeId && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[150] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-[#080b13] border border-[#1e2538] p-6 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] w-full max-w-[320px]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-white font-black uppercase tracking-widest text-xs flex items-center gap-2">
                <Settings2 size={14} className="text-cyan-400" /> Inspect Entity
              </h3>
              <button onClick={() => setEditingNodeId(null)} className="text-slate-500 hover:text-white transition-colors">
                <X size={14} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Entity Name</label>
                <input
                  type="text"
                  value={editingNodeName}
                  onChange={(e) => setEditingNodeName(e.target.value)}
                  className="w-full bg-[#121622] border border-[#1e2538] text-white text-[11px] p-2.5 rounded-lg outline-none focus:border-cyan-500 font-bold placeholder:text-slate-600"
                  placeholder="e.g. Boss Platform"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => {
                    setCanvasItems(prev => prev.map(item => {
                      if (item.id === editingNodeId) {
                        const parsed = item.content ? JSON.parse(item.content) : {};
                        parsed.customName = editingNodeName;
                        return { ...item, content: JSON.stringify(parsed) };
                      }
                      return item;
                    }));
                    setEditingNodeId(null);
                  }}
                  className="flex-1 py-2.5 bg-cyan-500/20 hover:bg-cyan-500 text-cyan-400 hover:text-black border border-cyan-500/50 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all"
                >
                  Save Name
                </button>
                <button
                  onClick={() => {
                    setCanvasItems(prev => prev.filter(i => i.id !== editingNodeId));
                    setEditingNodeId(null);
                  }}
                  className="p-2.5 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/30 rounded-lg transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* GAME SETTINGS MODAL */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-2 sm:p-4 animate-in fade-in duration-200">
          <div className="bg-[#0b0f19] border border-[#1e2538] rounded-2xl sm:rounded-3xl max-w-4xl w-full max-h-[92vh] sm:max-h-[88vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-[#1e2538] flex justify-between items-center bg-[#0d121f]">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20">
                  <Sliders size={20} />
                </div>
                <div>
                  <h2 className="text-sm sm:text-base font-black text-white uppercase tracking-tight">Game Customization Settings</h2>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider hidden sm:block">Configure Title, Viewport Resolution & Audio Master</p>
                </div>
              </div>
              <button 
                onClick={() => setShowSettingsModal(false)}
                className="text-slate-500 hover:text-white p-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-4 sm:p-7 overflow-y-auto flex-1">
              <GameSettingsForm
                projectName={editorProjectName}
                setProjectName={setEditorProjectName}
                description={editorDescription}
                setDescription={setEditorDescription}
                settings={editorSettings}
                setSettings={setEditorSettings}
                audioAssets={audioAssets}
              />
            </div>

            <div className="p-4 sm:p-5 border-t border-[#1e2538] bg-[#0d121f] flex flex-col sm:flex-row justify-between items-center gap-3 shrink-0">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider text-center sm:text-left">
                Changes apply immediately to Play Test
              </span>
              <div className="flex gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setShowSettingsModal(false)}
                  className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:text-white text-xs font-black uppercase tracking-wider hover:bg-white/5 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={savingSettings}
                  onClick={async () => {
                    setSavingSettings(true);
                    try {
                      const res = await fetch(`http://localhost:4000/projects/${projectId}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          project_name: editorProjectName,
                          description: editorDescription,
                          thumbnail: project?.thumbnail,
                          settings: editorSettings
                        })
                      });
                      if (res.ok) {
                        setProject(prev => ({
                          ...prev,
                          project_name: editorProjectName,
                          description: editorDescription,
                          settings: editorSettings
                        }));
                        setShowSettingsModal(false);
                        setShowSuccess(true);
                        setTimeout(() => setShowSuccess(false), 2500);
                      }
                    } catch (err) {
                      console.error("Failed to save settings:", err);
                    } finally {
                      setSavingSettings(false);
                    }
                  }}
                  className="flex-1 sm:flex-initial px-7 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-400 hover:to-cyan-300 text-black text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-95 cursor-pointer disabled:opacity-50"
                >
                  {savingSettings ? 'Saving...' : 'Apply & Save'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Editor;
