import React, { useState, useEffect } from 'react';
import { Settings2, X, MoveUp, MoveDown, MoveLeft, MoveRight, Layers, Plus, Trash2, Zap, Bot } from 'lucide-react';

export const LogicBuilderPanel = ({ canvasItems, setCanvasItems, audioAssets = [], onClose }) => {
  const configurableItems = canvasItems.filter(item =>
    !['Background', 'Scenery', 'LogicRule', 'PuzzleFloor'].includes(item.type)
  );

  const [selectedItemId, setSelectedItemId] = useState(() => {
    const playerItem = canvasItems.find(i =>
      i.type === 'Player' || i.type === 'PuzzlePlayer' || i.type === 'MazePlayer' || i.type === 'RunnerPlayer'
    );
    return playerItem ? playerItem.id : (configurableItems[0]?.id || null);
  });

  const availableTargetTypes = Array.from(new Set(configurableItems.map(i => i.type)));

  const selectedItem = canvasItems.find(i => i.id === selectedItemId);
  const isPlayer = selectedItem?.type === 'Player';
  const isPuzzlePlayer = selectedItem?.type === 'PuzzlePlayer';
  const parsedItemContent = selectedItem && selectedItem.content
    ? (typeof selectedItem.content === 'string' ? JSON.parse(selectedItem.content) : selectedItem.content)
    : {};
  const rawLogic = parsedItemContent.logic || {};

  const hasGravity = parsedItemContent.physics?.gravity !== false;
  const defaultPlayerInputs = isPuzzlePlayer ? {
    ArrowLeft: 'MoveLeft',
    ArrowRight: 'MoveRight',
    ArrowUp: 'MoveUp',
    ArrowDown: 'MoveDown',
    Space: 'Fixed'
  } : hasGravity ? {
    ArrowLeft: 'MoveLeft',
    ArrowRight: 'MoveRight',
    ArrowUp: 'Jump',
    ArrowDown: 'Fixed',
    Space: 'Jump'
  } : {
    ArrowLeft: 'MoveLeft',
    ArrowRight: 'MoveRight',
    ArrowUp: 'MoveUp',
    ArrowDown: 'MoveDown',
    Space: 'Fixed'
  };

  const defaultPlayerInteractions = isPuzzlePlayer ? [
    { targetType: 'PuzzleGoal', action: 'NextScene' }
  ] : [
    { targetType: 'Coin', action: 'AddScore' },
    { targetType: 'Enemy', action: 'TakeDamage' },
    { targetType: 'Spike', action: 'GameOver' },
    { targetType: 'Portal', action: 'NextScene' },
    { targetType: 'Platform', action: 'Bounce' }
  ];

  // Resolve inputs: if custom inputs exist, use them. If it's Player without custom inputs, use defaultPlayerInputs.
  const rawInputs = rawLogic.inputs;
  const inputs = rawInputs && Object.keys(rawInputs).length > 0
    ? {
      Space: rawInputs.Space || ((isPlayer || isPuzzlePlayer) ? defaultPlayerInputs.Space : 'Fixed'),
      ArrowUp: rawInputs.ArrowUp || ((isPlayer || isPuzzlePlayer) ? defaultPlayerInputs.ArrowUp : 'Fixed'),
      ArrowDown: rawInputs.ArrowDown || ((isPlayer || isPuzzlePlayer) ? defaultPlayerInputs.ArrowDown : 'Fixed'),
      ArrowLeft: rawInputs.ArrowLeft || ((isPlayer || isPuzzlePlayer) ? defaultPlayerInputs.ArrowLeft : 'Fixed'),
      ArrowRight: rawInputs.ArrowRight || ((isPlayer || isPuzzlePlayer) ? defaultPlayerInputs.ArrowRight : 'Fixed')
    }
    : ((isPlayer || isPuzzlePlayer) ? defaultPlayerInputs : {
      Space: 'Fixed',
      ArrowUp: 'Fixed',
      ArrowDown: 'Fixed',
      ArrowLeft: 'Fixed',
      ArrowRight: 'Fixed'
    });

  const interactions = Array.isArray(rawLogic.interactions)
    ? rawLogic.interactions
    : ((isPlayer || isPuzzlePlayer) ? defaultPlayerInteractions : []);

  // Auto-sync default logic to player content if missing or if gravity mismatch
  useEffect(() => {
    if (selectedItem && (selectedItem.type === 'Player' || selectedItem.type === 'PuzzlePlayer')) {
      const parsed = selectedItem.content ? JSON.parse(selectedItem.content) : {};
      const needsInputs = !parsed.logic || !parsed.logic.inputs || Object.keys(parsed.logic.inputs).length === 0;
      const needsInteractions = !parsed.logic || !Array.isArray(parsed.logic.interactions);
      const hasGravityOn = selectedItem.type === 'Player' && parsed.physics?.gravity !== false;
      const hasInputMismatch = hasGravityOn && parsed.logic?.inputs?.ArrowUp === 'MoveUp';

      if (needsInputs || needsInteractions || hasInputMismatch) {
        parsed.logic = {
          inputs: (needsInputs || hasInputMismatch) ? defaultPlayerInputs : parsed.logic.inputs,
          interactions: needsInteractions ? defaultPlayerInteractions : parsed.logic.interactions
        };

        setCanvasItems(prev => prev.map(item =>
          item.id === selectedItem.id ? { ...item, content: JSON.stringify(parsed) } : item
        ));
      }
    }
  }, [selectedItemId]);

  const handleLogicChange = (key, action) => {
    if (!selectedItem) return;
    setCanvasItems(prev => prev.map(item => {
      if (item.id === selectedItem.id) {
        const parsed = item.content ? JSON.parse(item.content) : {};
        const oldLogic = parsed.logic || {};
        const isControlledPlayer = item.type === 'Player' || item.type === 'PuzzlePlayer';
        const currentInputs = (oldLogic.inputs && Object.keys(oldLogic.inputs).length > 0)
          ? oldLogic.inputs
          : (isControlledPlayer ? defaultPlayerInputs : {});

        parsed.logic = {
          inputs: { ...currentInputs, [key]: action },
          interactions: Array.isArray(oldLogic.interactions)
            ? oldLogic.interactions
            : (isControlledPlayer ? defaultPlayerInteractions : [])
        };
        parsed.physics = parsed.physics || { gravity: hasGravity, immovable: false, bounce: 0 };
        return { ...item, content: JSON.stringify(parsed) };
      }
      return item;
    }));
  };

  const handleAddInteraction = () => {
    if (!selectedItem) return;
    setCanvasItems(prev => prev.map(item => {
      if (item.id === selectedItem.id) {
        const parsed = item.content ? JSON.parse(item.content) : {};
        const oldLogic = parsed.logic || {};
        const isControlledPlayer = item.type === 'Player' || item.type === 'PuzzlePlayer';
        const currentInteractions = Array.isArray(oldLogic.interactions)
          ? oldLogic.interactions
          : (isControlledPlayer ? defaultPlayerInteractions : []);
        const currentInputs = (oldLogic.inputs && Object.keys(oldLogic.inputs).length > 0)
          ? oldLogic.inputs
          : (isControlledPlayer ? defaultPlayerInputs : {});
        const defaultTarget = availableTargetTypes.find(t => t !== item.type) || availableTargetTypes[0] || 'Any';

        parsed.logic = {
          inputs: currentInputs,
          interactions: [...currentInteractions, { targetType: defaultTarget, action: 'Bounce' }]
        };
        return { ...item, content: JSON.stringify(parsed) };
      }
      return item;
    }));
  };

  const handleInteractionChange = (index, field, value) => {
    if (!selectedItem) return;
    setCanvasItems(prev => prev.map(item => {
      if (item.id === selectedItem.id) {
        const parsed = item.content ? JSON.parse(item.content) : {};
        const oldLogic = parsed.logic || {};
        const newInteractions = [...(oldLogic.interactions || [])];
        newInteractions[index] = { ...newInteractions[index], [field]: value };
        parsed.logic = {
          inputs: oldLogic.inputs || {},
          interactions: newInteractions
        };
        return { ...item, content: JSON.stringify(parsed) };
      }
      return item;
    }));
  };

  const handleRemoveInteraction = (index) => {
    if (!selectedItem) return;
    setCanvasItems(prev => prev.map(item => {
      if (item.id === selectedItem.id) {
        const parsed = item.content ? JSON.parse(item.content) : {};
        const oldLogic = parsed.logic || {};
        const newInteractions = [...(oldLogic.interactions || [])];
        newInteractions.splice(index, 1);
        parsed.logic = {
          inputs: oldLogic.inputs || {},
          interactions: newInteractions
        };
        return { ...item, content: JSON.stringify(parsed) };
      }
      return item;
    }));
  };

  const actionOptions = [
    { value: 'Fixed', label: 'Fixed (Don\'t Move)' },
    { value: 'MoveLeft', label: 'Move Left' },
    { value: 'MoveRight', label: 'Move Right' },
    { value: 'MoveUp', label: 'Move Up' },
    { value: 'MoveDown', label: 'Move Down' },
    { value: 'Jump', label: 'Jump (Gravity applies)' },
    { value: 'Shoot', label: 'Shoot / Spawn Entity' }
  ];

  const interactionActions = [
    { value: 'AddScore', label: 'Add to Score (+1)' },
    { value: 'TakeDamage', label: 'Take Damage (Follows Attack Damage)' },
    { value: 'GameOver', label: 'Game Over (Instant Defeat)' },
    { value: 'NextScene', label: 'Next Scene / Win' },

    { value: 'DestroySelf', label: 'Destroy Self' },
    { value: 'Bounce', label: 'Solid / Block' },
    { value: 'Grow', label: 'Grow (Scale x2)' },


    { value: 'Explode', label: 'Explode & Destroy' },

  ];

  const handlePhysicsChange = (key, value) => {
    if (!selectedItem) return;
    setCanvasItems(prev => prev.map(item => {
      if (item.id === selectedItem.id) {
        const parsed = item.content ? JSON.parse(item.content) : {};
        const defaultIsSensor = (item.type === 'Coin' || item.type === 'Portal');
        parsed.physics = {
          gravity: true,
          immovable: false,
          bounce: 0,
          cameraFollow: false,
          collideWorldBounds: true,
          isSensor: defaultIsSensor,
          doubleJump: false,
          speed: 300,
          jumpForce: 650,
          ...(parsed.physics || {}),
          [key]: value
        };
        if (key === 'gravity' && item.type === 'Player') {
          parsed.logic = parsed.logic || {};
          if (value === true) {
            parsed.logic.inputs = {
              ArrowLeft: 'MoveLeft',
              ArrowRight: 'MoveRight',
              ArrowUp: 'Jump',
              ArrowDown: 'Fixed',
              Space: 'Jump'
            };
          } else {
            parsed.logic.inputs = {
              ArrowLeft: 'MoveLeft',
              ArrowRight: 'MoveRight',
              ArrowUp: 'MoveUp',
              ArrowDown: 'MoveDown',
              Space: 'Fixed'
            };
          }
        }
        return { ...item, content: JSON.stringify(parsed) };
      }
      return item;
    }));
  };

  const handleAiChange = (key, value) => {
    if (!selectedItem) return;
    setCanvasItems(prev => prev.map(item => {
      if (item.id === selectedItem.id) {
        const parsed = item.content ? JSON.parse(item.content) : {};
        parsed.ai = {
          aiMode: 'None',
          speed: 120,
          damage: 25,
          patrolDistance: 150,
          detectionRadius: 300,
          ...(parsed.ai || {}),
          [key]: value
        };
        return { ...item, content: JSON.stringify(parsed) };
      }
      return item;
    }));
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 animate-in fade-in duration-200 p-8 pointer-events-auto backdrop-blur-[2px]">

      <div className="w-full max-w-6xl h-[85vh] bg-slate-900 rounded-3xl border border-slate-700 shadow-2xl flex overflow-hidden relative">

        {/* LEFT COLUMN: Entity List */}
        <div className="w-[30%] border-r border-slate-700 flex flex-col bg-slate-800">
          <div className="p-5 border-b border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-black uppercase tracking-widest text-[11px] flex items-center gap-2">
                  <Layers size={14} className="text-cyan-400" /> Entities
                </h3>
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
            {configurableItems.length === 0 ? (
              <div className="text-center p-6 border border-dashed border-slate-700 rounded-2xl bg-white/5">
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black">No entities.</p>
              </div>
            ) : (
              configurableItems.map(item => (
                <div
                  key={item.id}
                  onClick={() => setSelectedItemId(item.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${selectedItemId === item.id
                    ? 'bg-cyan-500/10 border-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.1)]'
                    : 'bg-slate-800 border-slate-700 hover:border-cyan-500/30'
                    }`}
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-black text-white uppercase tracking-wider truncate">
                      {(item.content ? JSON.parse(item.content).customName : null) || item.type}
                    </span>
                    <span className="text-[8px] text-slate-400 font-mono">ID: {item.id.split('_')[1] || item.id}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Logic Configuration */}
        <div className="w-[70%] flex flex-col relative">
          <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-slate-800 border border-slate-700 hover:bg-red-500/20 hover:text-red-400 text-slate-400 rounded-xl transition-colors z-10">
            <X size={14} />
          </button>

          {selectedItem ? (
            <div className="flex-1 overflow-y-auto p-6 flex flex-col custom-scrollbar">
              <div className="mb-6 mt-2">
                <h3 className="text-white font-black text-lg uppercase tracking-tighter text-cyan-400">
                  {(selectedItem.content ? JSON.parse(selectedItem.content).customName : null) || selectedItem.type} Logic
                </h3>
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                  Configure physical properties, inputs and collisions
                </p>
              </div>

              <div className="mb-8">
                <h4 className="text-[10px] text-slate-300 font-black uppercase tracking-[0.2em] mb-4 border-b border-slate-700 pb-2 flex items-center gap-2">
                  <Settings2 size={12} className="text-emerald-400" /> Physical Properties
                </h4>
                <div className="grid grid-cols-4 gap-3">
                  <div className="bg-slate-800 border border-slate-700 p-3 rounded-xl flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Camera Follow</span>
                    <input
                      type="checkbox"
                      checked={JSON.parse(selectedItem.content || '{}').physics?.cameraFollow || false}
                      onChange={(e) => handlePhysicsChange('cameraFollow', e.target.checked)}
                      className="accent-emerald-500 w-4 h-4 cursor-pointer"
                    />
                  </div>
                  <div className="bg-slate-800 border border-slate-700 p-3 rounded-xl flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Gravity</span>
                    <input
                      type="checkbox"
                      checked={JSON.parse(selectedItem.content || '{}').physics?.gravity !== false}
                      onChange={(e) => handlePhysicsChange('gravity', e.target.checked)}
                      className="accent-emerald-500 w-4 h-4 cursor-pointer"
                    />
                  </div>

                  <div className="bg-slate-800 border border-slate-700 p-3 rounded-xl flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Pass-Through (Sensor)</span>
                    <input
                      type="checkbox"
                      checked={(() => {
                        const p = JSON.parse(selectedItem.content || '{}').physics;
                        if (p?.isSensor !== undefined) return p.isSensor;
                        return (selectedItem.type === 'Coin' || selectedItem.type === 'Portal');
                      })()}
                      onChange={(e) => handlePhysicsChange('isSensor', e.target.checked)}
                      className="accent-emerald-500 w-4 h-4 cursor-pointer"
                    />
                  </div>
                  <div className="bg-slate-800 border border-slate-700 p-3 rounded-xl flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Immovable (Solid)</span>
                    <input
                      type="checkbox"
                      checked={JSON.parse(selectedItem.content || '{}').physics?.immovable || false}
                      onChange={(e) => handlePhysicsChange('immovable', e.target.checked)}
                      className="accent-emerald-500 w-4 h-4 cursor-pointer"
                    />
                  </div>
                  <div className="bg-slate-800 border border-slate-700 p-3 rounded-xl flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Air Double Jump</span>
                    <input
                      type="checkbox"
                      checked={JSON.parse(selectedItem.content || '{}').physics?.doubleJump || false}
                      onChange={(e) => handlePhysicsChange('doubleJump', e.target.checked)}
                      className="accent-emerald-500 w-4 h-4 cursor-pointer"
                    />
                  </div>
                  <div className="bg-slate-800 border border-slate-700 p-3 rounded-xl flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Bounciness</span>
                    <select
                      value={JSON.parse(selectedItem.content || '{}').physics?.bounce || 0}
                      onChange={(e) => handlePhysicsChange('bounce', parseFloat(e.target.value))}
                      className="bg-slate-900 border border-slate-700 text-emerald-400 text-[10px] p-1 rounded font-bold outline-none cursor-pointer"
                    >
                      <option value={0}>0% </option>
                      <option value={0.5}>50% </option>
                      <option value={1}>100% </option>
                    </select>
                  </div>
                  <div className="bg-slate-800 border border-slate-700 p-3 rounded-xl flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Move Speed</span>
                    <input
                      type="number"
                      min="50"
                      max="1200"
                      step="25"
                      value={JSON.parse(selectedItem.content || '{}').physics?.speed ?? 300}
                      onChange={(e) => handlePhysicsChange('speed', parseInt(e.target.value) || 300)}
                      className="w-16 bg-slate-900 border border-slate-700 text-cyan-400 text-[10px] p-1 rounded font-bold outline-none text-right"
                    />
                  </div>
                  <div className="bg-slate-800 border border-slate-700 p-3 rounded-xl flex items-center justify-between col-span-2">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Jump Force</span>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="300"
                        max="1200"
                        step="50"
                        value={JSON.parse(selectedItem.content || '{}').physics?.jumpForce ?? 650}
                        onChange={(e) => handlePhysicsChange('jumpForce', parseInt(e.target.value) || 650)}
                        className="accent-cyan-400 h-1.5 bg-slate-900 rounded-lg cursor-pointer w-24"
                      />
                      <span className="text-cyan-400 font-mono text-[10px] font-bold min-w-[36px] text-right">
                        {JSON.parse(selectedItem.content || '{}').physics?.jumpForce ?? 650}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Behavior & Intelligence */}
              <div className="mb-8">
                <h4 className="text-[10px] text-slate-300 font-black uppercase tracking-[0.2em] mb-4 border-b border-slate-700 pb-2 flex items-center gap-2">
                  <Bot size={12} className="text-purple-400" /> AI Behavior & Intelligence
                </h4>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-slate-800 border border-slate-700 p-3 rounded-xl flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">AI Mode</span>
                    <select
                      value={JSON.parse(selectedItem.content || '{}').ai?.aiMode || 'None'}
                      onChange={(e) => handleAiChange('aiMode', e.target.value)}
                      className="bg-slate-900 border border-slate-700 text-purple-400 text-[10px] p-1 rounded font-bold outline-none cursor-pointer"
                    >
                      <option value="None">None (Manual)</option>
                      <option value="PatrolH">Patrol Horizontal</option>
                      <option value="PatrolV">Patrol Vertical</option>
                      <option value="FollowPlayer">Follow Player (Chase)</option>
                      <option value="Static">Static / Stationary</option>
                    </select>
                  </div>
                  <div className="bg-slate-800 border border-slate-700 p-3 rounded-xl flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Movement Speed</span>
                    <input
                      type="number"
                      min="30"
                      max="800"
                      step="10"
                      value={JSON.parse(selectedItem.content || '{}').ai?.speed ?? 120}
                      onChange={(e) => handleAiChange('speed', parseInt(e.target.value) || 120)}
                      className="w-16 bg-slate-900 border border-slate-700 text-purple-400 text-[10px] p-1 rounded font-bold outline-none text-right"
                    />
                  </div>
                  <div className="bg-slate-800 border border-slate-700 p-3 rounded-xl flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Attack Damage</span>
                    <input
                      type="number"
                      min="5"
                      max="100"
                      step="5"
                      value={JSON.parse(selectedItem.content || '{}').ai?.damage ?? 25}
                      onChange={(e) => handleAiChange('damage', parseInt(e.target.value) || 25)}
                      className="w-16 bg-slate-900 border border-slate-700 text-purple-400 text-[10px] p-1 rounded font-bold outline-none text-right"
                    />
                  </div>
                  <div className="bg-slate-800 border border-slate-700 p-3 rounded-xl flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Patrol Distance</span>
                    <input
                      type="number"
                      min="50"
                      max="800"
                      step="25"
                      value={JSON.parse(selectedItem.content || '{}').ai?.patrolDistance ?? 150}
                      onChange={(e) => handleAiChange('patrolDistance', parseInt(e.target.value) || 150)}
                      className="w-16 bg-slate-900 border border-slate-700 text-purple-400 text-[10px] p-1 rounded font-bold outline-none text-right"
                    />
                  </div>
                  <div className="bg-slate-800 border border-slate-700 p-3 rounded-xl flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Detection Radius</span>
                    <input
                      type="number"
                      min="100"
                      max="1000"
                      step="50"
                      value={JSON.parse(selectedItem.content || '{}').ai?.detectionRadius ?? 300}
                      onChange={(e) => handleAiChange('detectionRadius', parseInt(e.target.value) || 300)}
                      className="w-16 bg-slate-900 border border-slate-700 text-purple-400 text-[10px] p-1 rounded font-bold outline-none text-right"
                    />
                  </div>
                </div>
              </div>

              {/* Input Mapping Matrix */}
              <div className="mb-8">
                <h4 className="text-[10px] text-slate-300 font-black uppercase tracking-[0.2em] mb-4 border-b border-slate-700 pb-2 flex items-center gap-2">
                  <MoveUp size={12} className="text-cyan-400" /> Input Matrix
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { key: 'Space', icon: <div className="text-[8px] font-bold">SPACE</div>, label: 'Spacebar' },
                    { key: 'ArrowUp', icon: <MoveUp size={14} />, label: 'Up' },
                    { key: 'ArrowDown', icon: <MoveDown size={14} />, label: 'Down' },
                    { key: 'ArrowLeft', icon: <MoveLeft size={14} />, label: 'Left' },
                    { key: 'ArrowRight', icon: <MoveRight size={14} />, label: 'Right' }
                  ].map(arrow => (
                    <div key={arrow.key} className="bg-slate-800 border border-slate-700 p-3 rounded-xl flex items-center gap-3">
                      <div className="w-8 h-8 shrink-0 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300">
                        {arrow.icon}
                      </div>
                      <select
                        value={inputs[arrow.key] || 'Fixed'}
                        onChange={e => handleLogicChange(arrow.key, e.target.value)}
                        className="w-full bg-transparent text-cyan-400 text-[10px] outline-none font-bold uppercase tracking-wider cursor-pointer"
                      >
                        {actionOptions.map(opt => <option key={opt.value} value={opt.value} className="bg-slate-800">{opt.label}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interaction Matrix */}
              <div>
                <div className="flex items-center justify-between mb-4 border-b border-slate-700 pb-2">
                  <h4 className="text-[10px] text-slate-300 font-black uppercase tracking-[0.2em] flex items-center gap-2">
                    <Zap size={12} className="text-fuchsia-400" /> Interaction Matrix
                  </h4>
                  <button onClick={handleAddInteraction} className="text-[9px] font-black uppercase tracking-widest text-fuchsia-400 hover:text-fuchsia-300 flex items-center gap-1">
                    <Plus size={12} /> Add Rule
                  </button>
                </div>

                <div className="space-y-3">
                  {interactions.length === 0 ? (
                    <div className="text-center p-6 border border-dashed border-slate-700 rounded-2xl bg-white/5">
                      <p className="text-[9px] text-slate-400 uppercase tracking-widest font-bold leading-relaxed">
                        No interaction rules defined.<br />This entity will ignore collisions.
                      </p>
                    </div>
                  ) : (
                    interactions.map((rule, idx) => (
                      <div key={idx} className="bg-slate-800 border border-slate-700 p-3 rounded-xl flex items-center gap-3 relative group">

                        <div className="flex-1 flex flex-col gap-2">
                          <div className="flex-1 flex items-center gap-2 bg-slate-900 border border-slate-700 p-2 rounded-lg">
                            <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest whitespace-nowrap px-1">If Touches</span>
                            <select
                              value={rule.targetType}
                              onChange={(e) => handleInteractionChange(idx, 'targetType', e.target.value)}
                              className="w-full bg-transparent text-white text-[10px] outline-none font-bold uppercase tracking-wider cursor-pointer"
                            >
                              <option value="Any" className="bg-slate-800">Any Entity</option>
                              {availableTargetTypes
                                .filter(type => type !== selectedItem.type || rule.targetType === type)
                                .map(type => (
                                  <option key={type} value={type} className="bg-slate-800">{type}</option>
                                ))}
                            </select>
                          </div>
                        </div>

                        <MoveRight size={14} className="text-slate-600 shrink-0" />

                        <div className="flex-1 flex flex-col gap-2">
                          <div className="flex-1 flex items-center gap-2 bg-slate-900 border border-fuchsia-500/30 p-2 rounded-lg">
                            <span className="text-[9px] text-fuchsia-500/50 font-black uppercase tracking-widest whitespace-nowrap px-1">Action</span>
                            <select
                              value={rule.action}
                              onChange={(e) => handleInteractionChange(idx, 'action', e.target.value)}
                              className="w-full bg-transparent text-fuchsia-400 text-[10px] outline-none font-bold uppercase tracking-wider cursor-pointer"
                            >
                              {interactionActions.map(opt => (
                                <option key={opt.value} value={opt.value} className="bg-slate-800 text-fuchsia-400">{opt.label}</option>
                              ))}
                            </select>
                          </div>
                          <div className="flex-1 flex items-center gap-2 bg-slate-900 border border-cyan-500/30 p-2 rounded-lg">
                            <span className="text-[9px] text-cyan-500/50 font-black uppercase tracking-widest whitespace-nowrap px-1">Audio</span>
                            <select
                              value={rule.audio || ''}
                              onChange={(e) => handleInteractionChange(idx, 'audio', e.target.value)}
                              className="w-full bg-transparent text-cyan-400 text-[10px] outline-none font-bold uppercase tracking-wider cursor-pointer"
                            >
                              <option value="" className="bg-slate-800 text-cyan-400">None</option>
                              {audioAssets.map(audio => (
                                <option key={audio.id} value={audio.id} className="bg-slate-800 text-cyan-400">{audio.name || audio.id}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <button
                          onClick={() => handleRemoveInteraction(idx)}
                          className="w-8 h-8 shrink-0 bg-red-500/10 hover:bg-red-500 border border-red-500/30 rounded-lg flex items-center justify-center text-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
              <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-4 border border-slate-700">
                <Settings2 size={24} className="text-slate-600" />
              </div>
              <p className="text-[11px] text-slate-300 uppercase tracking-widest font-black mb-2">Matrix Ready</p>
              <p className="text-[9px] text-slate-400 uppercase tracking-widest leading-relaxed">Select an entity from the left panel to configure its input and collisions.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
