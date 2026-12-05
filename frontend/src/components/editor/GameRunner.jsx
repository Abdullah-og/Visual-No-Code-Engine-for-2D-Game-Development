import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import * as Phaser from 'phaser';

// Bulletproof Arcade Physics StaticBody polyfill for processX and processY
if (Phaser.Physics && Phaser.Physics.Arcade && Phaser.Physics.Arcade.StaticBody) {
  if (!Phaser.Physics.Arcade.StaticBody.prototype.processX) {
    Phaser.Physics.Arcade.StaticBody.prototype.processX = function() {};
  }
  if (!Phaser.Physics.Arcade.StaticBody.prototype.processY) {
    Phaser.Physics.Arcade.StaticBody.prototype.processY = function() {};
  }
}
import { X, Play, Pause, RotateCcw, Volume2, VolumeX, ChevronDown, Gamepad2, Music } from 'lucide-react';
import { createPuzzleScene } from './PuzzleScene';
import { createMazeScene } from './MazeScene';
import { createRunnerScene } from './RunnerScene';
import { groundSvg } from '../../templates/CoinCollectorTemplate';


let sharedPhaserAudioContext = null;

const getSharedAudioContext = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedPhaserAudioContext || sharedPhaserAudioContext.state === 'closed') {
      sharedPhaserAudioContext = new AudioCtx();
    }
    return sharedPhaserAudioContext;
  } catch (e) {
    return null;
  }
};

const getSvgBlobUrl = (dataUri) => {
  try {
    const parts = dataUri.split(',');
    if (parts.length < 2) return dataUri;
    const header = parts[0];
    const data = parts[1];
    
    let svgText;
    if (header.includes('base64')) {
      svgText = atob(data);
    } else {
      svgText = decodeURIComponent(data);
    }
    
    if (svgText.includes('<svg') && !svgText.includes('preserveAspectRatio')) {
      svgText = svgText.replace('<svg', '<svg preserveAspectRatio="none"');
    }
    
    const blob = new Blob([svgText], { type: 'image/svg+xml' });
    return URL.createObjectURL(blob);
  } catch (e) {
    console.error("Failed to parse SVG Data URI", e);
    return dataUri;
  }
};

export const GameRunner = ({ 
  projectScenes = [], 
  allComponents = {}, 
  audioAssets = [], 
  projectId, 
  templateId, 
  activeSceneId, 
  onExit,
  projectTitle,
  projectSettings 
}) => {
  const gameContainerRef = useRef(null);
  const gameInstanceRef = useRef(null);

  // Settings & Audio Master State
  const parsedSettings = useMemo(() => {
    let s = projectSettings;
    if (typeof s === 'string') {
      try { s = JSON.parse(s); } catch (e) { s = {}; }
    }
    const diff = (s?.difficulty || 'normal').toLowerCase();
    const difficultyMap = {
      easy: { id: 'easy', label: 'Easy', speedMult: 0.7, damageMult: 0.7 },
      normal: { id: 'normal', label: 'Normal', speedMult: 1.0, damageMult: 1.0 },
      hard: { id: 'hard', label: 'Hard', speedMult: 1.5, damageMult: 1.5 }
    };
    const difficultyConfig = difficultyMap[diff] || difficultyMap.normal;

    return {
      resolution: s?.resolution || '800x600',
      width: parseInt(s?.width, 10) || 800,
      height: parseInt(s?.height, 10) || 600,
      difficulty: difficultyConfig.id,
      difficultyConfig,
      bgmTrack: s?.bgmTrack || null,
      bgmVolume: s?.bgmVolume !== undefined ? Number(s.bgmVolume) : 70,
      sfxVolume: s?.sfxVolume !== undefined ? Number(s.sfxVolume) : 100
    };
  }, [projectSettings]);

  const bgmAudioRef = useRef(null);

  // Testing Simulation State
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [fps, setFps] = useState(60);
  const [currentSceneIdx, setCurrentSceneIdx] = useState(() => {
    const foundIdx = projectScenes.findIndex(s => s.id === activeSceneId);
    return foundIdx >= 0 ? foundIdx : 0;
  });

  const isPausedRef = useRef(isPaused);
  isPausedRef.current = isPaused;
  const isMutedRef = useRef(isMuted);
  isMutedRef.current = isMuted;
  const currentSceneIdxRef = useRef(currentSceneIdx);
  currentSceneIdxRef.current = currentSceneIdx;

  // Background Music (BGM) Engine
  useEffect(() => {
    if (parsedSettings.bgmTrack) {
      try {
        if (!bgmAudioRef.current) {
          bgmAudioRef.current = new Audio(parsedSettings.bgmTrack);
          bgmAudioRef.current.loop = true;
        } else if (bgmAudioRef.current.src !== parsedSettings.bgmTrack) {
          bgmAudioRef.current.src = parsedSettings.bgmTrack;
        }
        bgmAudioRef.current.volume = Math.max(0, Math.min(1, parsedSettings.bgmVolume / 100));
        bgmAudioRef.current.muted = isMuted;

        if (!isPaused && !isMuted) {
          bgmAudioRef.current.play().catch(() => {});
        } else {
          bgmAudioRef.current.pause();
        }
      } catch (err) {
        console.error("BGM init error:", err);
      }
    } else if (bgmAudioRef.current) {
      bgmAudioRef.current.pause();
    }

    return () => {
      if (bgmAudioRef.current) {
        bgmAudioRef.current.pause();
      }
    };
  }, [parsedSettings.bgmTrack, parsedSettings.bgmVolume, isMuted, isPaused]);

  // Synchronize Phaser SFX Master Volume
  useEffect(() => {
    if (gameInstanceRef.current && gameInstanceRef.current.sound) {
      const sfxVol = Math.max(0, Math.min(1, parsedSettings.sfxVolume / 100));
      gameInstanceRef.current.sound.volume = sfxVol;
    }
  }, [parsedSettings.sfxVolume]);

  const handleExitGame = useCallback(() => {
    if (bgmAudioRef.current) {
      bgmAudioRef.current.pause();
      bgmAudioRef.current = null;
    }
    if (onExit) onExit();
  }, [onExit]);

  const getActiveScene = useCallback(() => {
    if (!gameInstanceRef.current || !gameInstanceRef.current.scene) return null;
    const scenes = gameInstanceRef.current.scene.getScenes(false);
    if (!scenes || scenes.length === 0) return null;
    return scenes.find(s => s.sys && (s.sys.settings.active || s.sys.settings.isPaused)) || scenes[0];
  }, []);

  const togglePause = useCallback(() => {
    const activeScene = getActiveScene();
    if (!activeScene || !activeScene.scene) return;

    if (isPausedRef.current) {
      activeScene.scene.resume();
      if (activeScene.physics && activeScene.physics.world) {
        activeScene.physics.resume();
      }
      setIsPaused(false);
      if (bgmAudioRef.current && !isMutedRef.current) {
        bgmAudioRef.current.play().catch(() => {});
      }
      if (gameInstanceRef.current && gameInstanceRef.current.canvas) {
        gameInstanceRef.current.canvas.focus();
      }
    } else {
      activeScene.scene.pause();
      if (activeScene.physics && activeScene.physics.world) {
        activeScene.physics.pause();
      }
      setIsPaused(true);
      if (bgmAudioRef.current) {
        bgmAudioRef.current.pause();
      }
    }
  }, [getActiveScene]);

  const handleRestartLevel = useCallback(() => {
    const activeScene = getActiveScene();
    if (!activeScene || !activeScene.scene) return;

    if (activeScene.physics && activeScene.physics.world) {
      activeScene.physics.resume();
    }
    const targetIdx = activeScene.currentSceneIndex !== undefined 
      ? activeScene.currentSceneIndex 
      : currentSceneIdxRef.current;

    activeScene.scene.restart({
      currentSceneIndex: targetIdx,
      globalCoins: 0,
      totalMoves: 0,
      playerHealth: 100,
      templateId: templateId
    });
    setIsPaused(false);
    if (gameInstanceRef.current && gameInstanceRef.current.canvas) {
      setTimeout(() => gameInstanceRef.current?.canvas?.focus(), 50);
    }
  }, [getActiveScene, templateId]);

  const toggleMute = useCallback(() => {
    const nextMuted = !isMutedRef.current;
    setIsMuted(nextMuted);
    if (gameInstanceRef.current && gameInstanceRef.current.sound) {
      gameInstanceRef.current.sound.mute = nextMuted;
    }
    if (bgmAudioRef.current) {
      bgmAudioRef.current.muted = nextMuted;
    }
  }, []);

  const handleSwitchScene = useCallback((targetIdx) => {
    const activeScene = getActiveScene();
    if (!activeScene || !activeScene.scene) return;

    if (activeScene.physics && activeScene.physics.world) {
      activeScene.physics.resume();
    }

    activeScene.scene.restart({
      currentSceneIndex: targetIdx,
      globalCoins: 0,
      totalMoves: 0,
      playerHealth: 100,
      templateId: templateId
    });
    setCurrentSceneIdx(targetIdx);
    setIsPaused(false);
    if (gameInstanceRef.current && gameInstanceRef.current.canvas) {
      setTimeout(() => gameInstanceRef.current?.canvas?.focus(), 50);
    }
  }, [getActiveScene, templateId]);

  // Real-time FPS monitoring and active scene tracking
  useEffect(() => {
    const interval = setInterval(() => {
      if (gameInstanceRef.current) {
        if (gameInstanceRef.current.loop) {
          const actual = Math.round(gameInstanceRef.current.loop.actualFps || 0);
          setFps(actual);
        }
        const activeScene = getActiveScene();
        if (activeScene && activeScene.currentSceneIndex !== undefined && activeScene.currentSceneIndex !== currentSceneIdxRef.current) {
          setCurrentSceneIdx(activeScene.currentSceneIndex);
        }
      }
    }, 250);

    return () => clearInterval(interval);
  }, [getActiveScene]);

  // Simulation Keyboard Shortcuts: [P]/[Esc] Pause, [R] Restart, [M] Mute
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;

      if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
        e.preventDefault();
        togglePause();
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        handleRestartLevel();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        toggleMute();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePause, handleRestartLevel, toggleMute]);

  useEffect(() => {
    if (!gameContainerRef.current) return;
    if (projectScenes.length === 0) return;
    console.log('[GameRunner] projectScenes:', projectScenes.length, projectScenes.map(s => s.id));
    console.log('[GameRunner] allComponents keys:', Object.keys(allComponents));

    class MainScene extends Phaser.Scene {
      constructor() {
        super({ key: 'MainScene' });
      }

      init(data) {
        this.globalCoins = data.globalCoins || 0;
        this.initialGlobalCoins = this.globalCoins;
        this.timeRemaining = data.timeRemaining !== undefined ? data.timeRemaining : -1;
        this.currentSceneIndex = data.currentSceneIndex || 0;
        this.playerHealth = data.playerHealth !== undefined ? data.playerHealth : 100;
        this.templateId = data.templateId || this.templateId || templateId;
        this.isInvulnerable = false;
        this.isGameOver = false;
        
        if (this.timerEvent) {
            this.time.removeEvent(this.timerEvent);
        }
        
        // Fetch current scene data safely
        this.sceneData = projectScenes[this.currentSceneIndex] || projectScenes[0];
        this.canvasItems = (this.sceneData && allComponents[this.sceneData.id]) ? allComponents[this.sceneData.id] : [];
        console.log('[MainScene.init] sceneIndex:', this.currentSceneIndex, 'sceneId:', this.sceneData?.id, 'canvasItems:', this.canvasItems.length, 'totalScenes:', projectScenes.length);
        
        // Logic rules
        this.logicRules = this.canvasItems
            .filter(i => i.type === 'LogicRule' && i.content)
            .map(i => {
              try { return JSON.parse(i.content); } catch (e) { return {}; }
            });

        // Determine if timer should be set/resumed
        if (data.timeRemaining !== undefined) {
           this.timeRemaining = data.timeRemaining; // Resumed from death
        } else {
           // Look for SetTimer logic rule
           const timerRule = this.logicRules.find(r => r.action === 'SetTimer');
           if (timerRule && timerRule.value) {
               this.timeRemaining = parseInt(timerRule.value) * 60; // Convert mins to seconds
           } else {
               this.timeRemaining = -1; // No timer
           }
        }
      }

      preload() {
        // Collect ALL items across ALL scenes so all textures are preloaded upfront
        const allItems = [];
        if (allComponents) {
          Object.values(allComponents).forEach(items => {
            if (Array.isArray(items)) allItems.push(...items);
          });
        }
        if (Array.isArray(this.canvasItems)) {
          allItems.push(...this.canvasItems);
        }

        // Load textures for ALL scenes
        allItems.forEach(item => {
          if (!item || !item.id) return;
          if (this.textures.exists(item.id)) return;
          try {
            const parsed = item.content ? (typeof item.content === 'string' ? JSON.parse(item.content) : item.content) : {};
            if (parsed.image_url) {
               let imgUrl = parsed.image_url;
               if (item.type === 'Platform' && item.width >= 400 && imgUrl.includes('200 40')) {
                  imgUrl = groundSvg;
               }
               if (imgUrl.startsWith('data:image/svg+xml')) {
                  const blobUrl = getSvgBlobUrl(imgUrl);
                  this.load.svg(item.id, blobUrl, { width: item.width || 64, height: item.height || 64 });
               } else {
                  this.load.image(item.id, imgUrl);
               }
            }
          } catch(e) {
            console.error("Error preloading texture", item.id, e);
          }
        });

        // PRELOAD SOUNDS
        this.logicRules.forEach(rule => {
           if (rule.action === 'PlaySound' && rule.value) {
               const bustUrl = rule.value.includes('?') ? rule.value : `${rule.value}?cb=${Date.now()}`;
               this.load.audio(rule.value, bustUrl); // Use URL as key
           }
        });
        
        // PRELOAD AUDIO ASSETS ATTACHED TO INTERACTIONS
        allItems.forEach(item => {
           try {
             const parsed = item.content ? (typeof item.content === 'string' ? JSON.parse(item.content) : item.content) : {};
             const logic = parsed.logic || {};
             const interactions = logic.interactions || [];
             interactions.forEach(rule => {
                 const audioKey = rule.audio || rule.value;
                 if (audioKey) {
                     const audioObj = (audioAssets || []).find(a => a.id.toString() === audioKey.toString() || a.url === audioKey);
                     const url = audioObj ? audioObj.url : audioKey;
                     const isUrl = url && (url.startsWith('http') || url.includes('/') || url.includes('.'));
                     if (isUrl) {
                         const bustUrl = url.includes('?') ? url : `${url}?cb=${Date.now()}`;
                         this.load.audio(audioKey, bustUrl);
                     }
                 }
             });
           } catch (e) {
             console.error("Error preloading audio in MainScene", e);
           }
        });
      }

      create() {
        this.isGameOver = false;
        this.isInvulnerable = false;
        this.physics.resume(); // CRITICAL: Always resume physics on scene create/restart

        this.isEndless = this.templateId === 'endless_runner';
        if (this.isEndless) this.endlessBlueprints = [];
        this.interactiveSprites = [];
        this.player = null;

        this.platforms = this.physics.add.staticGroup();
        this.spikes = this.physics.add.group({ allowGravity: false, immovable: true });
        this.coins = this.physics.add.group();
        this.enemies = this.physics.add.group();
        this.portals = this.physics.add.staticGroup();

        const g = this.make.graphics({x: 0, y: 0, add: false});
        if (!this.textures.exists('particle_white')) {
          g.fillStyle(0xffffff, 1);
          g.fillRect(0, 0, 6, 6);
          g.generateTexture('particle_white', 6, 6);
        }

        // Predefine particle colors
        if (!this.textures.exists('particle_gold')) {
          g.clear(); g.fillStyle(0xfacc15, 1); g.fillRect(0, 0, 6, 6); g.generateTexture('particle_gold', 6, 6);
        }
        if (!this.textures.exists('particle_red')) {
          g.clear(); g.fillStyle(0xef4444, 1); g.fillRect(0, 0, 6, 6); g.generateTexture('particle_red', 6, 6);
        }

        // Robust procedural fallbacks if SVG/image textures fail or for empty scenes
        if (!this.textures.exists('fallback_player')) {
          g.clear(); g.fillStyle(0xfca5a5, 1); g.fillCircle(32, 32, 28);
          g.lineStyle(4, 0xef4444, 1); g.strokeCircle(32, 32, 28);
          g.generateTexture('fallback_player', 64, 64);
        }
        if (!this.textures.exists('fallback_platform')) {
          g.clear(); g.fillStyle(0x8b4513, 1); g.fillRect(0, 0, 200, 40);
          g.fillStyle(0x22c55e, 1); g.fillRect(0, 0, 200, 10);
          g.generateTexture('fallback_platform', 200, 40);
        }
        if (!this.textures.exists('fallback_coin')) {
          g.clear(); g.fillStyle(0xeab308, 1); g.fillCircle(16, 16, 14);
          g.fillStyle(0xfde047, 1); g.fillCircle(16, 16, 10);
          g.generateTexture('fallback_coin', 32, 32);
        }
        if (!this.textures.exists('fallback_portal')) {
          g.clear(); g.fillStyle(0xfacc15, 1); g.fillCircle(30, 30, 26);
          g.fillStyle(0xca8a04, 1); g.fillCircle(30, 30, 16);
          g.generateTexture('fallback_portal', 60, 60);
        }
        if (!this.textures.exists('fallback_enemy')) {
          g.clear(); g.fillStyle(0xa8a2be, 1); g.fillRect(0, 0, 50, 50);
          g.generateTexture('fallback_enemy', 50, 50);
        }
        if (!this.textures.exists('fallback_spike')) {
          g.clear(); g.fillStyle(0xd1d5db, 1); g.fillTriangle(0, 32, 32, 0, 64, 32);
          g.generateTexture('fallback_spike', 64, 32);
        }
        g.destroy();

        this.coinParticles = this.add.particles(0, 0, 'particle_white', {
            speed: { min: -50, max: 50 },
            scale: { start: 1, end: 0 },
            lifespan: 400,
            gravityY: 100,
            emitting: false
        });

        this.playParticle = (x, y, colorType = 'gold') => {
            const texture = colorType === 'gold' ? 'particle_gold' : colorType === 'red' ? 'particle_red' : 'particle_white';
            const emitter = this.add.particles(x, y, texture, {
                speed: { min: -150, max: 150 },
                scale: { start: 1, end: 0 },
                lifespan: 600,
                gravityY: 200,
                quantity: 15,
                emitting: false
            });
            emitter.explode();
            setTimeout(() => emitter.destroy(), 1000);
        };

        this.canvasItems.forEach(item => {
          let parsed = {};
          try {
            parsed = item.content ? (typeof item.content === 'string' ? JSON.parse(item.content) : item.content) : {};
          } catch (e) {
            console.error("Error parsing component JSON in create", item.id, e);
          }
          const centerX = item.x + (item.width / 2);
          const centerY = item.y + (item.height / 2);

          if (item.type === "Background" || item.type === "Scenery") {
            if (this.isEndless) return; // Ignore user-placed scenery/backgrounds in endless mode, we handle it procedurally
            if (this.textures.exists(item.id)) {
              const bg = this.add.image(centerX, centerY, item.id);
              bg.setDisplaySize(item.width, item.height);
              if (item.rotation) bg.setAngle(item.rotation);
              bg.setDepth(-100);
            }
          } 
          else if (item.type === "Platform") {
            if (this.isEndless) {
                this.endlessBlueprints.push({ item, parsed, type: 'Platform' });
                return; // Do not spawn as static in endless mode
            }
            const tex = this.textures.exists(item.id) ? item.id : 'fallback_platform';
            const plat = this.physics.add.sprite(centerX, centerY, tex);
            plat.setDisplaySize(item.width, item.height);
            if (item.rotation) plat.setAngle(item.rotation);
            plat.body.allowGravity = parsed.physics?.gravity || false;
            plat.body.immovable = parsed.physics?.immovable !== false ? true : false;
            plat.engineLogic = parsed.logic || {};
            plat.itemType = item.type;
            plat.parsedPhysics = parsed.physics || {};
            this.interactiveSprites.push(plat);
          }
          else if (item.type === "Coin") {
            if (this.isEndless) {
                this.endlessBlueprints.push({ item, parsed, type: 'Coin' });
                return; 
            }
            const tex = this.textures.exists(item.id) ? item.id : 'fallback_coin';
            const coin = this.coins.create(centerX, centerY, tex);
            coin.setDisplaySize(item.width, item.height);
            coin.body.allowGravity = false;
            if (item.rotation) coin.setAngle(item.rotation);
            coin.engineLogic = parsed.logic || {};
            coin.itemType = item.type;
            coin.parsedPhysics = parsed.physics || {};
            this.interactiveSprites.push(coin);
            
            this.tweens.add({
                targets: coin,
                y: coin.y - 10,
                duration: 800,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
          }
          else if (item.type === "Enemy") {
            if (this.isEndless) {
                this.endlessBlueprints.push({ item, parsed, type: 'Enemy' });
                return; 
            }
            const tex = this.textures.exists(item.id) ? item.id : 'fallback_enemy';
            // Spawn higher to prevent getting stuck in platform bounds
            const enemy = this.enemies.create(centerX, centerY - 20, tex);
            enemy.setDisplaySize(item.width, item.height);
            if (item.rotation) enemy.setAngle(item.rotation);
            enemy.startX = centerX;
            enemy.startY = centerY - 20;
            enemy.patrolRange = 100;
            enemy.direction = 1;
            enemy.body.allowGravity = parsed.physics?.gravity !== false;
            enemy.engineLogic = parsed.logic || {};
            enemy.itemType = item.type;
            enemy.parsedPhysics = parsed.physics || {};
            enemy.aiConfig = parsed.ai || {};
            this.interactiveSprites.push(enemy);
            
            // Texture bounds
            enemy.body.setSize(Math.min(item.width * 0.8, 70), Math.min(item.height * 0.8, 70));
          }
          else if (item.type === "Spike" || item.type === "Hazard" || item.type === "Trap") {
            const tex = this.textures.exists(item.id) ? item.id : 'fallback_spike';
            const spike = this.spikes.create(centerX, centerY, tex);
            spike.setDisplaySize(item.width, item.height);
            if (item.rotation) spike.setAngle(item.rotation);
            spike.engineLogic = parsed.logic || {};
            spike.itemType = item.type;
            spike.parsedPhysics = parsed.physics || {};
            spike.aiConfig = parsed.ai || {};
            this.interactiveSprites.push(spike);
            
            spike.body.setSize(item.width * 0.8, item.height * 0.6);
          }
          else if (item.type === "Obstacle") {
            // Static Obstacle: solid immovable blocker with configurable physics
            const tex = this.textures.exists(item.id) ? item.id : 'fallback_platform';
            const obstacle = this.physics.add.sprite(centerX, centerY, tex);
            obstacle.setDisplaySize(item.width, item.height);
            if (item.rotation) obstacle.setAngle(item.rotation);
            obstacle.body.allowGravity = parsed.physics?.gravity || false;
            obstacle.body.immovable = parsed.physics?.immovable !== false;
            obstacle.engineLogic = parsed.logic || {};
            obstacle.itemType = item.type;
            obstacle.parsedPhysics = parsed.physics || {};
            obstacle.aiConfig = parsed.ai || {};
            this.interactiveSprites.push(obstacle);
          }
          else if (item.type === "Portal") {
            const tex = this.textures.exists(item.id) ? item.id : 'fallback_portal';
            const portal = this.portals.create(centerX, centerY, tex);
            portal.setDisplaySize(item.width, item.height);
            if (item.rotation) portal.setAngle(item.rotation);
            portal.refreshBody();
            portal.engineLogic = parsed.logic || {};
            portal.itemType = item.type;
            portal.parsedPhysics = parsed.physics || {};
            portal.aiConfig = parsed.ai || {};
            this.interactiveSprites.push(portal);
            
            this.tweens.add({
                targets: portal,
                angle: 360,
                duration: 2000,
                repeat: -1,
                ease: 'Linear'
            });
          }
          else if (item.type === "Player") {
            const tex = this.textures.exists(item.id) ? item.id : 'fallback_player';
            // Spawn higher to prevent embedding in platforms
            this.player = this.physics.add.sprite(centerX, centerY - 20, tex);
            this.player.setDisplaySize(item.width, item.height);
            if (parsed.physics?.collideWorldBounds !== false) {
               this.physics.world.setBounds(0, 0, 800, 600);
               this.player.setCollideWorldBounds(true);
            }
            if (item.rotation) this.player.setAngle(item.rotation);
            this.player.engineLogic = parsed.logic || {};
            this.player.itemType = item.type;
            this.player.parsedPhysics = parsed.physics || {};
            this.player.aiConfig = parsed.ai || {};
            this.interactiveSprites.push(this.player);
            
            this.player.body.setSize(item.width * 0.7, item.height * 0.8);
            this.player.body.immovable = false;
            this.player.body.allowGravity = parsed.physics?.gravity !== false;
          }
          else if (item.type === "CustomSprite") {
            const tex = this.textures.exists(item.id) ? item.id : 'fallback_player';
            const sprite = this.physics.add.sprite(centerX, centerY, tex);
            sprite.setDisplaySize(item.width, item.height);
            if (item.rotation) sprite.setAngle(item.rotation);
            sprite.body.allowGravity = parsed.physics?.gravity !== false;
            sprite.body.immovable = parsed.physics?.immovable !== false;
            sprite.engineLogic = parsed.logic || {};
            sprite.itemType = item.type;
            sprite.parsedPhysics = parsed.physics || {};
            sprite.aiConfig = parsed.ai || {};
            this.interactiveSprites.push(sprite);
          }
        });

        // ── FALLBACK ENTITIES IF SCENE IS EMPTY OR MISSING CRITICAL PIECES ──
        if (!this.player && !this.isEndless) {
          const spawnX = 80;
          const spawnY = 380;
          this.player = this.physics.add.sprite(spawnX, spawnY, 'fallback_player');
          this.player.setDisplaySize(64, 64);
          this.physics.world.setBounds(0, 0, 800, 600);
          this.player.setCollideWorldBounds(true);
          this.player.body.immovable = false;
          this.player.engineLogic = {
            inputs: {
              ArrowLeft: "MoveLeft",
              ArrowRight: "MoveRight",
              ArrowUp: "Jump",
              Space: "Jump"
            },
            interactions: [
              { targetType: "Coin", action: "AddScore" },
              { targetType: "Enemy", action: "TakeDamage" },
              { targetType: "Spike", action: "GameOver" },
              { targetType: "Portal", action: "NextScene" },
              { targetType: "Platform", action: "Bounce" }
            ]
          };
          this.player.itemType = 'Player';
          this.player.parsedPhysics = { gravity: true, collideWorldBounds: true, cameraFollow: true };
          this.interactiveSprites.push(this.player);
        }

        const hasExistingPlatform = this.interactiveSprites.some(s => s.itemType === 'Platform');
        if (!hasExistingPlatform && !this.isEndless) {
          const ground = this.physics.add.sprite(400, 570, 'fallback_platform');
          ground.setDisplaySize(800, 60);
          ground.body.allowGravity = false;
          ground.body.immovable = true;
          ground.itemType = 'Platform';
          ground.parsedPhysics = { isStatic: true, immovable: true };
          this.interactiveSprites.push(ground);
        }

        const hasExistingPortal = this.interactiveSprites.some(s => s.itemType === 'Portal');
        if (!hasExistingPortal && !this.isEndless) {
          const portal = this.portals.create(720, 480, 'fallback_portal');
          portal.setDisplaySize(60, 60);
          portal.refreshBody();
          portal.itemType = 'Portal';
          this.interactiveSprites.push(portal);
          this.tweens.add({ targets: portal, angle: 360, duration: 2000, repeat: -1 });
        }

        // APPLY DYNAMIC PHYSICS PROPERTIES
        this.interactiveSprites.forEach(sprite => {
            const p = sprite.parsedPhysics || {};
            const defaultIsSensor = (sprite.itemType === 'Coin' || sprite.itemType === 'Portal');
            const isSensor = (p.isSensor !== undefined) ? (p.isSensor === true) : defaultIsSensor;
            sprite.isSensor = isSensor;

            // Dynamic body check in Phaser Arcade Physics (dynamic bodies have velocity)
            const isDynamic = Boolean(sprite.body && sprite.body.velocity);

            if (isDynamic) {
                sprite.body.isSensor = isSensor;
                if (sprite.itemType === 'Player') {
                    sprite.body.immovable = false;
                } else if (sprite.itemType === 'Platform' || sprite.itemType === 'Obstacle') {
                    sprite.body.immovable = true;
                } else {
                    sprite.body.immovable = (p.immovable !== undefined) ? Boolean(p.immovable) : false;
                }
                if (p.gravity !== undefined) sprite.body.allowGravity = p.gravity;
                if (p.bounce !== undefined) {
                    if (typeof sprite.setBounce === 'function') {
                        try { sprite.setBounce(p.bounce); } catch(e) {}
                    } else if (sprite.body.bounce) {
                        sprite.body.bounce.set(p.bounce);
                    }
                }
                if (p.collideWorldBounds !== undefined) {
                    if (typeof sprite.body.setCollideWorldBounds === 'function') {
                        sprite.body.setCollideWorldBounds(p.collideWorldBounds);
                    } else {
                        sprite.body.collideWorldBounds = !!p.collideWorldBounds;
                    }
                }
            } else if (sprite.body) {
                if (sprite.body.checkCollision) sprite.body.checkCollision.none = isSensor;
            }
        });

        // CAMERA FOLLOW BINDING
        this.interactiveSprites.forEach(sprite => {
            if (sprite.parsedPhysics && sprite.parsedPhysics.cameraFollow) {
                this.cameras.main.startFollow(sprite, true, 0.05, 0.05);
                // Adjust bounds if world bounds are set
                if (sprite.parsedPhysics.collideWorldBounds) {
                   this.cameras.main.setBounds(0, 0, 800, 600);
                }
            }
        });

        // Helper for hazard damage calculation and death
        this.executeHazardDamage = (hitTarget, hazardSprite) => {
            if (this.isInvulnerable || this.isGameOver) return;

            const configuredDamage = hazardSprite?.aiConfig?.damage !== undefined 
                ? Number(hazardSprite.aiConfig.damage) 
                : (hazardSprite?.parsedPhysics?.damage !== undefined
                    ? Number(hazardSprite.parsedPhysics.damage)
                    : 25);
            const baseDmg = isNaN(configuredDamage) ? 25 : configuredDamage;
            const dmgAmount = baseDmg === 0 ? 0 : Math.max(1, Math.round(baseDmg * parsedSettings.difficultyConfig.damageMult));

            if (this.playerHealth === undefined) this.playerHealth = 100;
            this.playerHealth -= dmgAmount;
            if (this.playerHealth < 0) this.playerHealth = 0;

            if (this.healthBarFill) {
                this.healthBarFill.width = 200 * (this.playerHealth / 100);
                if (this.playerHealth <= 30) this.healthBarFill.fillColor = 0xef4444;
            }

            if (hitTarget && hitTarget.active) {
                const dmgText = this.add.text(hitTarget.x, hitTarget.y - 20, `-${dmgAmount} HP`, { 
                    fontSize: '18px', 
                    fill: '#ef4444', 
                    fontStyle: 'bold',
                    stroke: '#000000',
                    strokeThickness: 4
                });
                this.tweens.add({
                    targets: dmgText,
                    y: dmgText.y - 40,
                    alpha: 0,
                    duration: 800,
                    onComplete: () => dmgText.destroy()
                });

                this.isInvulnerable = true;
                this.tweens.add({
                    targets: hitTarget,
                    alpha: 0.3,
                    yoyo: true,
                    repeat: 5,
                    duration: 100,
                    onComplete: () => {
                        if (hitTarget && hitTarget.active) hitTarget.setAlpha(1);
                        this.isInvulnerable = false;
                    }
                });

                // Physical knockback away from danger
                if (hitTarget.body && hazardSprite) {
                    const kx = hitTarget.x < hazardSprite.x ? -160 : 160;
                    hitTarget.setVelocityX(kx);
                    hitTarget.setVelocityY(-220);
                }
            }

            if (this.playerHealth <= 0) {
                this.hitHazard(hitTarget, hazardSprite, true);
            }
        };

        // DYNAMIC INTERACTION BINDING
        this.interactiveSprites.forEach(spriteA => {
            const logic = spriteA.engineLogic || {};
            const hasExplicitInteractions = Array.isArray(logic.interactions);
            const interactions = hasExplicitInteractions ? [...logic.interactions] : [];

            // Only inject defaults when the entity has no saved interaction matrix array
            if (!hasExplicitInteractions && spriteA.itemType === 'Player') {
                const defaultRules = [
                    { targetType: 'Coin', action: 'AddScore' },
                    { targetType: 'Enemy', action: 'TakeDamage' },
                    { targetType: 'Spike', action: 'GameOver' },
                    { targetType: 'Hazard', action: 'GameOver' },
                    { targetType: 'Trap', action: 'GameOver' },
                    { targetType: 'Portal', action: 'NextScene' },
                    { targetType: 'Platform', action: 'Bounce' },
                    { targetType: 'Obstacle', action: 'Bounce' }
                ];
                interactions.push(...defaultRules);
            } else if (!hasExplicitInteractions && spriteA.itemType === 'Enemy') {
                interactions.push({ targetType: 'Platform', action: 'Bounce' });
            }

            interactions.forEach(rule => {
                const targets = this.interactiveSprites.filter(s => s !== spriteA && (rule.targetType === 'Any' || s.itemType === rule.targetType));
                if (targets.length === 0) return;

                const executeAction = (source, target) => {
                    // 1. Play Audio (Sensory Matrix)
                    const audioKey = rule.audio || rule.value;
                    if (audioKey) {
                        try { this.sound.play(audioKey); } catch(e) {}
                    }

                    const handlePlayerDestroyed = () => {
                        this.isGameOver = true;
                        this.physics.pause();
                        this.add.text(400, 300, 'DEFEAT', {
                            fontSize: '64px', fill: '#ef4444', fontStyle: 'bold', stroke: '#ffffff', strokeThickness: 6
                        }).setOrigin(0.5).setScrollFactor(0).setDepth(200);

                        this.time.delayedCall(1500, () => {
                            if (this.scene && this.sys) {
                                this.scene.restart({
                                    currentSceneIndex: this.currentSceneIndex,
                                    globalCoins: this.globalCoins,
                                    templateId: this.templateId,
                                    playerHealth: 100
                                });
                            }
                        });
                    };

                    // 2. Perform Action (Core Actions or Property Modifiers)
                    if (rule.action === 'AddScore' || rule.action === 'CollectCoin') {
                        this.globalCoins += 1;
                        if (this.scoreText) this.scoreText.setText((this.isEndless ? 'SCORE: ' : 'COINS: ') + this.globalCoins);
                        
                        // Floating +1 indicator and particles for feedback
                        if (target && target.active) {
                            const popText = this.add.text(target.x, target.y - 20, '+1', { 
                                fontSize: '20px', 
                                fill: '#fbbf24', 
                                fontStyle: 'bold',
                                stroke: '#000000',
                                strokeThickness: 4
                            });
                            this.tweens.add({
                                targets: popText,
                                y: popText.y - 45,
                                alpha: 0,
                                duration: 600,
                                onComplete: () => popText.destroy()
                            });
                            
                            if (this.coinParticles) {
                                this.coinParticles.emitParticleAt(target.x, target.y, 6);
                            }
                        }
                        target.destroy();

                        // If all coins are collected and there are NO portals in the level, auto-clear level!
                        if (!this.isEndless && this.portals.getChildren().length === 0) {
                            const remaining = this.coins.getChildren().filter(c => c !== target && c.active).length;
                            if (remaining === 0 && !this.isGameOver) {
                                this.time.delayedCall(400, () => {
                                    if (!this.isGameOver) this.reachPortal(source, null);
                                });
                            }
                        }
                    }
                    else if (rule.action === 'GameOver') {
                        this.playerHealth = 0;
                        if (this.healthBarFill) this.healthBarFill.width = 0;
                        this.hitHazard(source, target, true);
                        return;
                    }
                    else if (rule.action === 'TakeDamage' || rule.action === 'HitHazard') {
                        const hazardSprite = (target && (target.itemType === 'Enemy' || target.itemType === 'Spike')) ? target : source;
                        const hitTarget = (source === this.player) ? source : (target === this.player) ? target : source;
                        this.executeHazardDamage(hitTarget, hazardSprite);
                    }
                    else if (rule.action === 'NextScene') this.reachPortal(source, target);
                    else if (rule.action === 'DestroyTarget') {
                        if (this.playParticle) this.playParticle(target.x, target.y, 'white');
                        const isPlayer = (target === this.player);
                        target.destroy();
                        if (isPlayer) handlePlayerDestroyed();
                    }
                    else if (rule.action === 'DestroySelf') {
                        if (this.playParticle) this.playParticle(source.x, source.y, 'white');
                        const isPlayer = (source === this.player);
                        source.destroy();
                        if (isPlayer) handlePlayerDestroyed();
                    }
                    else if (rule.action === 'Grow') {
                        source.setScale(source.scaleX * 1.5, source.scaleY * 1.5);
                        target.destroy();
                    }
                    else if (rule.action === 'SpeedBoost') {
                        if (source.body) source.body.setVelocityX(source.body.velocity.x > 0 ? 600 : -600);
                        target.destroy();
                    }
                    else if (rule.action === 'ReverseGravity') {
                        if (source.body) source.body.gravity.y = source.body.gravity.y > 0 ? -1500 : 1500;
                        target.destroy();
                    }
                    else if (rule.action === 'Explode') {
                        if (this.playParticle) this.playParticle(target.x, target.y, 'red');
                        const isPlayer = (source === this.player);
                        source.destroy();
                        target.destroy();
                        if (isPlayer) handlePlayerDestroyed();
                    }
                    else if (rule.action === 'SparkleCollect') {
                        if (this.playParticle) this.playParticle(target.x, target.y, 'gold');
                        this.globalCoins += 10;
                        if (this.scoreText) {
                           const prefix = this.isEndless ? 'SCORE: ' : 'COINS: ';
                           this.scoreText.setText(prefix + this.globalCoins);
                        }
                        target.destroy();
                    }
                };

                if (rule.action === 'Bounce') {
                    this.physics.add.collider(spriteA, targets);
                } else {
                    this.physics.add.overlap(spriteA, targets, executeAction, null, this);
                }
            });
        });

        // Fallback hazard damage for player with enemies and spikes if no explicit player rule exists
        if (this.player) {
            const playerLogic = this.player.engineLogic || {};
            const playerInteractions = playerLogic.interactions || [];
            const hasEnemyRule = playerInteractions.some(r => r.targetType === 'Enemy' || r.targetType === 'Any');
            const hasSpikeRule = playerInteractions.some(r => r.targetType === 'Spike' || r.targetType === 'Any');

            if (!hasEnemyRule && this.enemies) {
                this.physics.add.overlap(this.player, this.enemies, (p, enemy) => {
                    this.executeHazardDamage(p, enemy);
                }, null, this);
            }
            if (!hasSpikeRule && this.spikes) {
                this.physics.add.overlap(this.player, this.spikes, (p, spike) => {
                    this.executeHazardDamage(p, spike);
                }, null, this);
            }
        }

        this.keys = {
            up: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
            down: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN),
            left: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
            right: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
            space: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE)
        };

        // Ensure canvas focus so keyboard events fire immediately
        this.input.on('pointerdown', () => {
            this.sys.game.canvas.focus();
        });

        if (this.isEndless) {
            this.physics.world.gravity.y = 1500; // Snappier jumps for runner

            this.endlessGround = this.add.rectangle(400, 580, 800, 40, 0x0f172a);
            this.physics.add.existing(this.endlessGround, true);
            
            // Neon top line for ground
            const groundLine = this.add.graphics();
            groundLine.lineStyle(4, 0x22d3ee, 1); // Cyan
            groundLine.beginPath();
            groundLine.moveTo(0, 560);
            groundLine.lineTo(800, 560);
            groundLine.strokePath();

            // Moving grid lines for speed illusion
            this.gridLines = [];
            for (let i = 0; i < 9; i++) {
                let rect = this.add.rectangle(i * 100, 580, 4, 40, 0x22d3ee, 0.4);
                this.gridLines.push(rect);
            }

            // Fallback blueprints if user's canvas is empty
            if (this.endlessBlueprints.length === 0) {
                this.endlessBlueprints = [
                    { type: 'Platform', item: { id: 'spike_1', width: 40, height: 80 }, parsed: { image_url: true } }
                ];
            }

            // Fallback player if empty
            if (!this.player) {
                this.player = this.physics.add.sprite(100, 350, 'player_1');
                this.player.setDisplaySize(60, 60);
                this.player.body.setSize(48, 48);
                this.player.body.setOffset(6, 12);
            }

            if (this.player) {
                this.physics.add.collider(this.player, this.endlessGround);
                
                const playerLogic = this.player.engineLogic || {};
                const interactions = playerLogic.interactions || [
                    { targetType: 'Coin', action: 'AddScore' },
                    { targetType: 'Enemy', action: 'TakeDamage' },
                    { targetType: 'Spike', action: 'GameOver' }
                 ];
                 
                 interactions.forEach(rule => {
                     const group = rule.targetType === 'Coin' ? this.coins :
                                   rule.targetType === 'Enemy' ? this.enemies :
                                   rule.targetType === 'Spike' ? this.spikes : null;
                     if (!group) return;
                     
                     if (rule.action === 'CollectCoin' || rule.action === 'AddScore') this.physics.add.overlap(this.player, group, this.collectCoin, null, this);
                     if (rule.action === 'HitHazard' || rule.action === 'GameOver') this.physics.add.overlap(this.player, group, this.hitHazard, null, this);
                 });
            }
            this.lastSpawnTime = 0;
            this.lastScoreTime = 0;
            this.endlessSpeed = Math.round(400 * parsedSettings.difficultyConfig.speedMult);
            this.globalCoins = 0; // Score starts at 0
        }

        // UI
        const scoreStyle = { fontSize: '24px', fill: '#fbbf24', fontStyle: 'bold', stroke: '#000000', strokeThickness: 4 };
        const prefix = this.isEndless ? 'SCORE: ' : 'COINS: ';
        this.scoreText = this.add.text(16, 16, prefix + this.globalCoins, scoreStyle);
        this.scoreText.setScrollFactor(0);

        if (!this.isEndless) {
            this.add.text(16, 48, 'HP:', { fontSize: '20px', fill: '#ef4444', fontStyle: 'bold', stroke: '#000', strokeThickness: 4 }).setScrollFactor(0);
            this.healthBarBg = this.add.rectangle(60, 58, 200, 16, 0x333333).setOrigin(0, 0.5).setScrollFactor(0);
            this.healthBarFill = this.add.rectangle(60, 58, 200 * (this.playerHealth / 100), 16, 0x22c55e).setOrigin(0, 0.5).setScrollFactor(0);
            if (this.playerHealth <= 30) this.healthBarFill.fillColor = 0xef4444;
        }

        // Timer UI
        if (this.timeRemaining > 0) {
            const timeBg = this.add.graphics().setDepth(99);
            timeBg.fillStyle(0x1e3a8a, 1); 
            timeBg.fillRoundedRect(620, 20, 160, 40, 10);
            timeBg.lineStyle(4, 0xef4444, 1);
            timeBg.strokeRoundedRect(620, 20, 160, 40, 10);
            
            this.timerText = this.add.text(645, 28, this.formatTime(this.timeRemaining), { 
              fontSize: '22px', 
              fill: '#ffffff', 
              fontFamily: 'Arial, sans-serif',
              fontStyle: 'bold'
            }).setDepth(100);

            this.timerEvent = this.time.addEvent({ delay: 1000, callback: this.tickTimer, callbackScope: this, loop: true });
        }

        // Level Announce
        const levelText = this.add.text(400, 300, `LEVEL ${this.currentSceneIndex + 1}`, {
            fontSize: '72px', fill: '#facc15', fontFamily: 'Arial', fontStyle: 'bold', stroke: '#000', strokeThickness: 8
        }).setOrigin(0.5).setDepth(200);

        this.tweens.add({
            targets: levelText,
            alpha: 0,
            y: 250,
            duration: 2000,
            delay: 1000,
            ease: 'Power2',
            onComplete: () => levelText.destroy()
        });
      }

      formatTime(seconds) {
          const m = Math.floor(seconds / 60);
          const s = seconds % 60;
          return `${m}:${s < 10 ? '0' : ''}${s}`;
      }

      tickTimer() {
          if (this.isGameOver) return;
          this.timeRemaining--;
          if (this.timerText) this.timerText.setText(this.formatTime(this.timeRemaining));
          
          if (this.timeRemaining <= 0) {
              this.hitHazard(this.player, null); // Time up!
          }
      }

      spawnObstacle() {
          if (!this.endlessBlueprints || this.endlessBlueprints.length === 0 || this.isGameOver) return;
          
          const blueprint = Phaser.Utils.Array.GetRandom(this.endlessBlueprints);
          const { item, parsed, type } = blueprint;
          
          let obs;
          let spawnY = 560 - (item.height/2);

          if (type === 'Platform') {
              if (parsed.image_url) {
                  obs = this.spikes.create(850, spawnY, item.id);
                  obs.setDisplaySize(item.width, item.height);
              } else {
                  obs = this.add.rectangle(850, spawnY, item.width, item.height, 0xf43f5e); // Neon pink
                  this.physics.add.existing(obs, false);
                  this.spikes.add(obs);
              }
              obs.body.allowGravity = false;
              obs.body.immovable = true;
              obs.body.setSize(item.width * 0.8, item.height * 0.8);
              obs.body.setOffset(item.width * 0.1, item.height * 0.2);
              obs.isEndlessMover = true;
          }
      }

      update(time, delta) {
        if (!this.player || !this.player.active || !this.player.body || this.isGameOver) return;

        if (this.isEndless) {
              if (this.player && this.player.body) {
                  this.player.setX(100);
                  const isJump = Phaser.Input.Keyboard.JustDown(this.keys.up) || Phaser.Input.Keyboard.JustDown(this.keys.space);
                  if (isJump && (this.player.body.touching.down || this.player.body.blocked.down)) {
                      this.player.setVelocityY(-850); // Stronger jump to fight higher gravity
                  }
              }

              // Animate ground grid lines
              this.gridLines.forEach(line => {
                  line.x -= this.endlessSpeed * (delta / 1000);
                  if (line.x < -10) line.x = 810;
              });

              // Spawn obstacles
              if (time - this.lastSpawnTime > Phaser.Math.Between(800, 2000)) {
                  this.lastSpawnTime = time;
                  this.spawnObstacle();
                  this.endlessSpeed += 2; // Increase speed!
              }

              // Move obstacles
              const moveAndDestroy = (group) => {
                  group.getChildren().forEach(obs => {
                      if (obs.isEndlessMover) {
                          obs.x -= this.endlessSpeed * (delta / 1000);
                          if (obs.x < -100) obs.destroy();
                      }
                  });
              };
              
              moveAndDestroy(this.spikes);
              moveAndDestroy(this.enemies);
              moveAndDestroy(this.coins);

              // Increase Score
              if (time - this.lastScoreTime > 100) {
                  this.lastScoreTime = time;
                  this.globalCoins += 1;
                  this.scoreText.setText('SCORE: ' + this.globalCoins);
              }
              return; // Skip normal platformer controls
        }

        // Dynamic AI Behavior Processing for all NPCs/Enemies
        this.interactiveSprites.forEach(sprite => {
            if (!sprite || !sprite.body || sprite.itemType === 'Player') return;
            
            const ai = sprite.aiConfig || {};
            const aiMode = ai.aiMode || (sprite.itemType === 'Enemy' ? 'PatrolH' : 'None');
            if (aiMode === 'None') return;

            const baseAiSpeed = ai.speed || sprite.parsedPhysics?.speed || 120;
            const speed = Math.round(baseAiSpeed * parsedSettings.difficultyConfig.speedMult);
            const range = ai.patrolDistance ?? 150;
            const radius = ai.detectionRadius ?? 300;

            if (aiMode === 'PatrolH') {
                if (sprite.startX === undefined) sprite.startX = sprite.x;
                if (sprite.direction === undefined) sprite.direction = 1;

                if (sprite.body.blocked.right || sprite.body.touching.right || sprite.x > sprite.startX + range) {
                    sprite.direction = -1;
                    if (sprite.setFlipX) sprite.setFlipX(true);
                } else if (sprite.body.blocked.left || sprite.body.touching.left || sprite.x < sprite.startX - range) {
                    sprite.direction = 1;
                    if (sprite.setFlipX) sprite.setFlipX(false);
                }
                sprite.setVelocityX(speed * sprite.direction);
            } 
            else if (aiMode === 'PatrolV') {
                if (sprite.startY === undefined) sprite.startY = sprite.y;
                if (sprite.vDirection === undefined) sprite.vDirection = 1;

                if (sprite.body.blocked.down || sprite.body.touching.down || sprite.y > sprite.startY + range) {
                    sprite.vDirection = -1;
                } else if (sprite.body.blocked.up || sprite.body.touching.up || sprite.y < sprite.startY - range) {
                    sprite.vDirection = 1;
                }
                sprite.setVelocityY(speed * sprite.vDirection);
            } 
            else if (aiMode === 'FollowPlayer' && this.player && this.player.active) {
                const dist = Phaser.Math.Distance.Between(sprite.x, sprite.y, this.player.x, this.player.y);
                if (dist <= radius) {
                    if (sprite.body.allowGravity) {
                        // Ground chase logic: follow along platform and jump if stepped
                        const dir = this.player.x > sprite.x ? 1 : -1;
                        sprite.setVelocityX(speed * dir);
                        if (sprite.setFlipX) sprite.setFlipX(dir < 0);
                        if ((sprite.body.blocked.left || sprite.body.blocked.right) && (sprite.body.blocked.down || sprite.body.touching.down)) {
                            sprite.setVelocityY(-350);
                        }
                    } else {
                        // Flying / zero-gravity chase logic
                        const angle = Phaser.Math.Angle.Between(sprite.x, sprite.y, this.player.x, this.player.y);
                        this.physics.velocityFromRotation(angle, speed, sprite.body.velocity);
                        if (sprite.setFlipX) sprite.setFlipX(sprite.body.velocity.x < 0);
                    }
                } else {
                    sprite.setVelocity(0, 0);
                }
            }
            else if (aiMode === 'Static') {
                sprite.setVelocity(0, 0);
            }
        });

        // Dynamic Component-Centric Logic Processing
        this.interactiveSprites.forEach(sprite => {
            if (!sprite || !sprite.body || !sprite.body.velocity || typeof sprite.setVelocityY !== 'function') return;
            if (sprite.itemType === 'Platform' || sprite.itemType === 'Obstacle' || sprite.itemType === 'Portal' || sprite.itemType === 'Coin' || sprite.itemType === 'Spike') return;
            const rawLogic = sprite.engineLogic || {};
            const logic = { ...rawLogic, ...(rawLogic.inputs || {}) };
            const physProps = sprite.parsedPhysics || {};
            const speed = physProps.speed ?? 300;
            const jumpVelocity = -(physProps.jumpForce ?? 650);
            const allowDoubleJump = physProps.doubleJump || false;

            // Ground detection and jump counter reset
            const isGrounded = sprite.body.touching.down || sprite.body.blocked.down || (sprite.body.onFloor && sprite.body.onFloor());
            if (isGrounded) {
                sprite.jumpCount = 0;
            }

            const isZeroGravity = sprite.body && sprite.body.velocity && sprite.body.allowGravity === false;
            const dampZeroG = (vel) => (Math.abs(vel) < 5 ? 0 : vel * 0.92);

            // Check Horizontal Inputs
            let vx = 0;
            let controlHorizontal = false;
            const hasDefinedInputs = rawLogic.inputs && Object.keys(rawLogic.inputs).length > 0;

            if (hasDefinedInputs) {
                controlHorizontal = true;
                if (this.keys.left.isDown || (this.keys.a && this.keys.a.isDown)) {
                    const act = logic['ArrowLeft'] || logic['KeyA'];
                    if (act === 'MoveLeft') vx = -speed;
                    else if (act === 'MoveRight') vx = speed;
                    // If 'Fixed' or unmapped, vx remains 0
                } else if (this.keys.right.isDown || (this.keys.d && this.keys.d.isDown)) {
                    const act = logic['ArrowRight'] || logic['KeyD'];
                    if (act === 'MoveRight') vx = speed;
                    else if (act === 'MoveLeft') vx = -speed;
                    // If 'Fixed' or unmapped, vx remains 0
                } else if (this.keys.up.isDown || (this.keys.w && this.keys.w.isDown)) {
                    const act = logic['ArrowUp'] || logic['KeyW'];
                    if (act === 'MoveLeft') vx = -speed;
                    else if (act === 'MoveRight') vx = speed;
                } else if (this.keys.down.isDown || (this.keys.s && this.keys.s.isDown)) {
                    const act = logic['ArrowDown'] || logic['KeyS'];
                    if (act === 'MoveLeft') vx = -speed;
                    else if (act === 'MoveRight') vx = speed;
                }
            } else if (sprite.itemType === 'Player') {
                controlHorizontal = true;
                if (this.keys.left.isDown || (this.keys.a && this.keys.a.isDown)) vx = -speed;
                else if (this.keys.right.isDown || (this.keys.d && this.keys.d.isDown)) vx = speed;
            }

            if (controlHorizontal) {
                if (vx !== 0 || !isZeroGravity) {
                    // Always set velocity when moving or gravity is enabled so 'Fixed' halts movement
                    sprite.setVelocityX(vx);
                } else {
                    // Smooth floating deceleration in zero-gravity when horizontal keys are released
                    sprite.setVelocityX(dampZeroG(sprite.body.velocity.x));
                }
                if (vx < 0) sprite.setFlipX(true);
                else if (vx > 0) sprite.setFlipX(false);
            }

            // Check Jump Inputs with reliable ground & double jump logic
            let isJumpKeyDown = false;
            if (hasDefinedInputs) {
                isJumpKeyDown = (
                    (this.keys.up.isDown && logic['ArrowUp'] === 'Jump') ||
                    (this.keys.down.isDown && logic['ArrowDown'] === 'Jump') ||
                    (this.keys.left.isDown && logic['ArrowLeft'] === 'Jump') ||
                    (this.keys.right.isDown && logic['ArrowRight'] === 'Jump') ||
                    (this.keys.space.isDown && logic['Space'] === 'Jump') ||
                    (this.keys.w && this.keys.w.isDown && (logic['KeyW'] === 'Jump' || (!logic['KeyW'] && logic['ArrowUp'] === 'Jump')))
                );
            } else if (sprite.itemType === 'Player') {
                isJumpKeyDown = this.keys.up.isDown || this.keys.space.isDown || (this.keys.w && this.keys.w.isDown);
            }

            const justPressedJump = isJumpKeyDown && !sprite.wasJumpKeyDown;
            sprite.wasJumpKeyDown = isJumpKeyDown;

            if (isGrounded && isJumpKeyDown) {
                sprite.jumpCount = 1;
                sprite.setVelocityY(jumpVelocity);
            } else if (!isGrounded && allowDoubleJump && justPressedJump && (sprite.jumpCount || 0) < 2) {
                sprite.jumpCount = (sprite.jumpCount || 0) + 1;
                sprite.setVelocityY(jumpVelocity);
                if (this.playParticle) this.playParticle(sprite.x, sprite.y, 'gold');
            }

            // Check Vertical Movement Inputs (MoveUp / MoveDown)
            let vy = sprite.body.velocity.y; 
            let setY = false;

            if (this.keys.up.isDown && logic['ArrowUp'] === 'MoveUp') { vy = -speed; setY = true; }
            else if (this.keys.down.isDown && logic['ArrowDown'] === 'MoveUp') { vy = -speed; setY = true; }
            else if (this.keys.down.isDown && logic['ArrowDown'] === 'MoveDown') { vy = speed; setY = true; }
            else if (this.keys.up.isDown && logic['ArrowUp'] === 'MoveDown') { vy = speed; setY = true; }
            
            // In zero-gravity (allowGravity === false), allow Up/Space and Down to thrust vertically and float smoothly
            if (isZeroGravity) {
                if ((this.keys.up.isDown && (logic['ArrowUp'] === 'Jump' || logic['ArrowUp'] === 'MoveUp' || !hasDefinedInputs)) || 
                    (this.keys.space.isDown && (logic['Space'] === 'Jump' || !hasDefinedInputs))) {
                    vy = -speed;
                    setY = true;
                } else if (this.keys.down.isDown && (logic['ArrowDown'] === 'MoveDown' || logic['ArrowDown'] === 'Fixed' || !logic['ArrowDown'])) {
                    vy = speed;
                    setY = true;
                }
            }

            const canMoveVertically = hasDefinedInputs || sprite.itemType === 'Player';
            const mapsVertical = canMoveVertically && (Object.values(logic).some(v => v === 'MoveUp' || v === 'MoveDown') || isZeroGravity);
            if (mapsVertical) {
                if (setY) {
                    sprite.setVelocityY(vy);
                } else if (isZeroGravity) {
                    // Gently float back down toward the bottom instead of getting stuck in mid-air
                    const dt = Math.min(delta || 16.67, 50) / 1000;
                    const slowFallSpeed = 95;
                    const nextVy = Math.min(slowFallSpeed, sprite.body.velocity.y + 300 * dt);
                    sprite.setVelocityY(nextVy);
                }
            }

            // Check Shoot Input
            let tryShoot = false;
            if (Phaser.Input.Keyboard.JustDown(this.keys.space) && logic['Space'] === 'Shoot') tryShoot = true;
            else if (Phaser.Input.Keyboard.JustDown(this.keys.up) && logic['ArrowUp'] === 'Shoot') tryShoot = true;
            else if (Phaser.Input.Keyboard.JustDown(this.keys.down) && logic['ArrowDown'] === 'Shoot') tryShoot = true;
            else if (Phaser.Input.Keyboard.JustDown(this.keys.left) && logic['ArrowLeft'] === 'Shoot') tryShoot = true;
            else if (Phaser.Input.Keyboard.JustDown(this.keys.right) && logic['ArrowRight'] === 'Shoot') tryShoot = true;

            if (tryShoot && (!sprite.lastShootTime || this.time.now - sprite.lastShootTime > 300)) {
                sprite.lastShootTime = this.time.now;
                const dirX = sprite.flipX ? -1 : 1;
                // Create a basic generic projectile
                const proj = this.physics.add.sprite(sprite.x + (40 * dirX), sprite.y, null);
                // Instead of a texture, let's just make it a glowing rectangle or use a particle graphic
                const g = this.add.graphics();
                g.fillStyle(0x06b6d4, 1); // Cyan
                g.fillCircle(8, 8, 8);
                g.generateTexture('generic_projectile', 16, 16);
                g.destroy();
                
                proj.setTexture('generic_projectile');
                proj.body.allowGravity = false;
                proj.setVelocityX(600 * dirX);
                proj.itemType = 'Projectile';
                proj.engineLogic = {}; // Empty logic for now
                this.interactiveSprites.push(proj);
                
                // Destroy after 2 seconds
                this.time.delayedCall(2000, () => {
                    if (proj) proj.destroy();
                });
            }
        });
      }

      collectCoin(player, coin) {
        coin.disableBody(true, true); 
        this.globalCoins += 10;
        this.scoreText.setText('COINS: ' + this.globalCoins);
        this.coinParticles.emitParticleAt(coin.x, coin.y, 8);

        const popText = this.add.text(coin.x, coin.y - 20, '+10', { fontSize: '20px', fill: '#fbbf24', fontStyle: 'bold' });
        this.tweens.add({
            targets: popText, y: popText.y - 40, alpha: 0, duration: 600, onComplete: () => popText.destroy()
        });

        const soundRule = this.logicRules.find(r => r.event === 'Collision' && r.target === 'Coin' && r.action === 'PlaySound');
        if (soundRule && soundRule.value) {
            try { this.sound.play(soundRule.value); } catch(e) {}
        }
      }

      hitHazard(player, hazard, isInstantDeath = false) {
          if (this.isGameOver) return;
          if (this.isInvulnerable && this.playerHealth > 0 && !isInstantDeath) return;
          
          let targetStr = 'System';
          let damage = 25;
          const hazardSprite = (hazard && hazard.itemType) ? hazard : null;
          if (hazardSprite && hazardSprite.aiConfig && hazardSprite.aiConfig.damage !== undefined) {
              damage = Number(hazardSprite.aiConfig.damage);
          } else if (this.spikes && this.spikes.contains(hazard)) {
              targetStr = 'Spike';
              damage = (hazard?.aiConfig?.damage !== undefined) ? Number(hazard.aiConfig.damage) : 25;
          } else if (this.enemies && this.enemies.contains(hazard)) {
              targetStr = 'Enemy';
              damage = (hazard?.aiConfig?.damage !== undefined) ? Number(hazard.aiConfig.damage) : 25;
          } else if (hazard?.aiConfig?.damage !== undefined) {
              damage = Number(hazard.aiConfig.damage);
          }
          if (isNaN(damage)) damage = 25;
          
          const soundRule = this.logicRules.find(r => r.event === 'Collision' && (r.target === targetStr || r.target === 'Player') && r.action === 'PlaySound');
          if (soundRule && soundRule.value) {
              try { this.sound.play(soundRule.value); } catch(e) {}
          }

          if (isInstantDeath) {
              this.playerHealth = 0;
          } else if (this.playerHealth > 0) {
              this.playerHealth -= damage;
              if (this.playerHealth < 0) this.playerHealth = 0;
          }
          
          // Update Health UI
          this.healthBarFill.width = 200 * (this.playerHealth / 100);
          if (this.playerHealth <= 30) this.healthBarFill.fillColor = 0xef4444;

          // Damage floating text
          if (player && player.x !== undefined && !isInstantDeath) {
              const dmgText = this.add.text(player.x, player.y - 30, `-${damage} HP`, { fontSize: '24px', fill: '#ef4444', fontStyle: 'bold', stroke: '#000', strokeThickness: 4 }).setOrigin(0.5);
              this.tweens.add({ targets: dmgText, y: dmgText.y - 40, alpha: 0, duration: 800, onComplete: () => dmgText.destroy() });
          }

          if (this.playerHealth <= 0) {
              this.isGameOver = true;
              this.physics.pause();
              
              // Check Game Over Audio
              const gameOverSoundRule = this.logicRules.find(r => r.event === 'System' && r.target === 'GameOver' && r.action === 'PlaySound');
              if (gameOverSoundRule && gameOverSoundRule.value) {
                  try { this.sound.play(gameOverSoundRule.value); } catch(e) {}
              }
              
              if (player) {
                  player.setVelocityY(-400);
                  player.body.allowGravity = true;
                  this.physics.world.gravity.y = 800;
                  this.physics.resume();
                  player.body.checkCollision.none = true;
              }
              
              const textMsg = this.timeRemaining === 0 ? 'TIME OVER' : 'GAME OVER';
              this.add.text(400, 300, textMsg, {
                  fontSize: '64px', fill: '#ef4444', fontFamily: 'Arial', fontStyle: 'bold', stroke: '#ffffff', strokeThickness: 6
              }).setOrigin(0.5).setScrollFactor(0).setDepth(200);

              this.time.delayedCall(1500, () => {
                  if (this.scene && this.sys) {
                      this.physics.resume();
                      this.scene.restart({ 
                          currentSceneIndex: this.currentSceneIndex,
                          globalCoins: this.globalCoins,
                          templateId: this.templateId,
                          timeRemaining: this.timeRemaining > 0 ? this.timeRemaining : undefined,
                          playerHealth: 100 // Reset Health
                      });
                  }
              });
          } else {
              // Not dead, invulnerability frames
              this.isInvulnerable = true;
              this.tweens.add({
                  targets: player,
                  alpha: 0.2,
                  yoyo: true,
                  repeat: 5,
                  duration: 150,
                  onComplete: () => {
                      this.isInvulnerable = false;
                      player.alpha = 1;
                  }
              });
              
              // Knockback
              player.setVelocityY(-250);
              const knockbackX = player.x < hazard.x ? -150 : 150;
              player.setVelocityX(knockbackX);
          }
      }

      async saveCoinsToAssetStore() {
          try {
              const userStr = localStorage.getItem('user') || sessionStorage.getItem('user');
              if (!userStr) return;
              const parsed = JSON.parse(userStr);
              const user = parsed?.user || parsed;
              const coinsToAdd = Number(this.globalCoins) || 0;
              if (!user?.id || coinsToAdd <= 0) return;

              const res = await fetch('http://localhost:4000/users/update-coins', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ id: user.id, coins: coinsToAdd })
              });
              if (!res.ok) {
                  console.error('Failed to update coins:', res.status, await res.text());
              }
          } catch(e) {
              console.error("Failed to save coins to Asset Store", e);
          }
      }

      reachPortal(player, portal) {
          if (this.isGameOver) return;
          this.isGameOver = true;
          this.physics.pause();
          
          const soundRule = this.logicRules.find(r => r.event === 'Collision' && r.target === 'Portal' && r.action === 'PlaySound');
          if (soundRule && soundRule.value) {
              try { this.sound.play(soundRule.value); } catch(e) {}
          }
          
          const isFinalLevel = this.currentSceneIndex >= projectScenes.length - 1;
          const nextScene = (!isFinalLevel && projectScenes[this.currentSceneIndex + 1]) 
              ? projectScenes[this.currentSceneIndex + 1] 
              : null;
          const nextSceneName = nextScene ? (nextScene.name || `Scene ${this.currentSceneIndex + 2}`) : '';

          const msg = isFinalLevel ? 'GAME COMPLETE' : 'LEVEL CLEARED';
          const color = isFinalLevel ? '#facc15' : '#22c55e';

          this.add.text(400, 260, msg, {
              fontSize: '54px', fill: color, fontFamily: 'Arial', fontStyle: 'bold', stroke: '#000000', strokeThickness: 6
          }).setOrigin(0.5).setScrollFactor(0).setDepth(300);

          if (!isFinalLevel) {
              this.add.text(400, 330, `Loading ${nextSceneName}...`, {
                  fontSize: '22px', fill: '#ffffff', fontFamily: 'Arial', fontStyle: 'bold', stroke: '#000000', strokeThickness: 4
              }).setOrigin(0.5).setScrollFactor(0).setDepth(300);
          }
          
          if (player && player.active) {
              this.tweens.add({ targets: player, scaleX: 0, scaleY: 0, angle: 360, duration: 1000 });
          }

          this.time.delayedCall(1500, () => {
              if (this.scene && this.sys) {
                  if (isFinalLevel) {
                      this.saveCoinsToAssetStore().finally(() => {
                          onExit(); // Close runner and return to editor
                      });
                  } else {
                      // GO TO NEXT LEVEL
                      this.physics.resume();
                      this.scene.restart({ 
                          currentSceneIndex: this.currentSceneIndex + 1,
                          globalCoins: this.globalCoins,
                          templateId: this.templateId,
                          timeRemaining: undefined // Reset timer for new level
                      });
                  }
              }
          });
      }
    }

    // ── Determine which scene to use based on template ──
    const isPuzzle = templateId === 'puzzle';
    const isMaze = templateId === 'maze';
    const isRunner = templateId === 'endless_runner';
    const ActiveScene = isPuzzle
      ? createPuzzleScene(projectScenes, allComponents, audioAssets, onExit, parsedSettings.difficultyConfig)
      : isMaze
      ? createMazeScene(projectScenes, allComponents, audioAssets, onExit, parsedSettings.difficultyConfig)
      : isRunner
      ? createRunnerScene(projectScenes, allComponents, audioAssets, onExit, parsedSettings.difficultyConfig)
      : MainScene;
    const sceneKey = isPuzzle ? 'PuzzleScene' : isMaze ? 'MazeScene' : isRunner ? 'RunnerScene' : 'MainScene';

    const sharedAudioCtx = getSharedAudioContext();

    const config = {
      type: Phaser.AUTO,
      width: parsedSettings.width || 800,
      height: parsedSettings.height || 600,
      parent: gameContainerRef.current,
      backgroundColor: isPuzzle ? '#0f172a' : isRunner ? '#0a0a16' : '#3b82f6', 
      scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
      audio: sharedAudioCtx ? { context: sharedAudioCtx } : undefined,
      physics: {
        default: 'arcade',
        arcade: { gravity: { y: (isPuzzle || isMaze) ? 0 : 1000 }, debug: false }
      },
      callbacks: {
        postBoot: function (game) {
          // Immediately focus the game canvas so keyboard inputs work without needing to click
          game.canvas.focus();
          if (game.sound) {
            game.sound.mute = isMutedRef.current;
            game.sound.volume = Math.max(0, Math.min(1, parsedSettings.sfxVolume / 100));
          }
        }
      },
      scene: [ActiveScene]
    };

    gameInstanceRef.current = new Phaser.Game(config);

    // Initial Start with initialSceneIndex from activeSceneId
    const initialIndex = Math.max(0, projectScenes.findIndex(s => s.id === activeSceneId));
    gameInstanceRef.current.scene.start(sceneKey, { 
        currentSceneIndex: initialIndex, 
        globalCoins: 0,
        totalMoves: 0,
        templateId: templateId
    });

    const resizeTimeout = setTimeout(() => {
      if (gameInstanceRef.current && gameInstanceRef.current.scale) {
        gameInstanceRef.current.scale.refresh();
        window.dispatchEvent(new Event('resize'));
      }
    }, 400); 

    return () => {
      clearTimeout(resizeTimeout);
      if (gameInstanceRef.current) {
        try {
          gameInstanceRef.current.destroy(true);
        } catch (e) {
          console.warn("Phaser destroy warning:", e);
        }
        gameInstanceRef.current = null;
      }
    };
  }, [projectScenes, allComponents, parsedSettings.difficulty, parsedSettings.width, parsedSettings.height]);

  const isPuzzleMode = templateId === 'puzzle';

  return (
    <div className="absolute inset-0 z-[150] bg-[#080b13] flex flex-col select-none overflow-hidden font-sans">
      {/* TESTING SIMULATION TOP BAR */}
      <div className="min-h-14 py-2 bg-[#0c101a] border-b border-[#1e2538] px-3 sm:px-5 flex flex-wrap items-center justify-between gap-2 shadow-2xl z-20 shrink-0">
        {/* Left Side: Game Title, Resolution & Scene Picker */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
          <div className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#0d121f] border border-[#1e2538] text-cyan-300 font-bold text-xs truncate max-w-[140px] sm:max-w-[220px]" title={projectTitle || "Game Simulation"}>
            <Gamepad2 size={14} className="text-cyan-400 shrink-0" />
            <span className="truncate">{projectTitle || "Game Simulation"}</span>
            <span className="hidden sm:inline-block text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-950/60 text-cyan-400 border border-cyan-800/40 shrink-0">
              {parsedSettings.width}×{parsedSettings.height}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-md bg-black/40 border border-white/5">
            <div className={`w-2.5 h-2.5 rounded-full ${
              isPaused ? 'bg-amber-400' : 'bg-cyan-400'
            } shadow-sm animate-pulse`}></div>
            <span className="text-white font-bold tracking-wider uppercase text-[10px]">
              {isPaused ? 'Paused' : 'Active'}
            </span>
          </div>

          <div className={`hidden md:flex items-center px-2.5 py-1 rounded-md border text-[10px] font-black uppercase tracking-wider ${
            parsedSettings.difficulty === 'easy'
              ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
              : parsedSettings.difficulty === 'hard'
              ? 'bg-rose-950/40 border-rose-500/30 text-rose-300'
              : 'bg-cyan-950/40 border-cyan-500/30 text-cyan-300'
          }`}>
            {parsedSettings.difficulty}
          </div>

          {parsedSettings.bgmTrack && (
            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-950/30 border border-purple-500/30 text-purple-300 text-[10px] font-bold">
              <Music size={11} className={isPaused || isMuted ? 'opacity-40' : 'animate-bounce text-purple-400'} />
              <span>BGM {isMuted ? 'Muted' : `${parsedSettings.bgmVolume}%`}</span>
            </div>
          )}

          {/* Level / Scene Selector Dropdown */}
          {projectScenes.length > 1 && (
            <div className="relative flex items-center">
              <select
                value={currentSceneIdx}
                onChange={(e) => handleSwitchScene(Number(e.target.value))}
                className="bg-[#0f1422] text-cyan-300 text-[11px] sm:text-xs font-bold py-1 px-2 sm:px-2.5 pr-6 rounded-lg border border-[#1e2538] hover:border-cyan-500/50 focus:outline-none focus:border-cyan-400 transition-colors cursor-pointer appearance-none max-w-[130px] sm:max-w-none truncate"
              >
                {projectScenes.map((sc, idx) => (
                  <option key={sc.id || idx} value={idx}>
                    Scene {idx + 1}: {sc.name || `Level ${idx + 1}`}
                  </option>
                ))}
              </select>
              <ChevronDown size={12} className="absolute right-2 text-cyan-400 pointer-events-none" />
            </div>
          )}
        </div>

        {/* Center: Quick Simulation Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Pause / Resume Button */}
          <button
            onClick={togglePause}
            title={isPaused ? "Resume Gameplay (P / Esc)" : "Pause Gameplay (P / Esc)"}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
              isPaused
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30 shadow-[0_0_12px_rgba(245,158,11,0.2)]'
                : 'bg-[#121622] text-slate-300 border-[#1e2538] hover:bg-[#1a2033] hover:text-white'
            }`}
          >
            {isPaused ? <Play size={13} className="fill-amber-300 text-amber-300" /> : <Pause size={13} />}
            <span className="hidden xs:inline sm:inline">{isPaused ? 'Resume' : 'Pause'}</span>
            <span className="hidden md:inline text-[9px] font-mono opacity-60 ml-0.5">[P]</span>
          </button>

          {/* Restart Level Button */}
          <button
            onClick={handleRestartLevel}
            title="Restart Current Level (R)"
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-[#121622] hover:bg-[#1a2033] text-slate-300 hover:text-white rounded-lg text-xs font-bold transition-all border border-[#1e2538] hover:border-slate-600 group"
          >
            <RotateCcw size={13} className="group-hover:-rotate-90 transition-transform duration-200" />
            <span className="hidden sm:inline">Restart</span>
            <span className="hidden md:inline text-[9px] font-mono opacity-60 ml-0.5">[R]</span>
          </button>

          {/* Mute / Unmute Button */}
          <button
            onClick={toggleMute}
            title={isMuted ? "Unmute Audio (M)" : "Mute Audio (M)"}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
              isMuted
                ? 'bg-red-500/20 text-red-300 border-red-500/40 hover:bg-red-500/30'
                : 'bg-[#121622] text-slate-300 border-[#1e2538] hover:bg-[#1a2033] hover:text-white'
            }`}
          >
            {isMuted ? <VolumeX size={13} className="text-red-400" /> : <Volume2 size={13} className="text-cyan-400" />}
            <span className="hidden sm:inline">{isMuted ? 'Muted' : 'Audio On'}</span>
            <span className="hidden md:inline text-[9px] font-mono opacity-60 ml-0.5">[M]</span>
          </button>
        </div>

        {/* Right Side: Real-time FPS & Terminate */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* FPS Counter Badge */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-[#0d121f] rounded-lg border border-[#1e2538] font-mono text-[11px] shadow-inner">
            <span className={`w-2 h-2 rounded-full ${
              isPaused ? 'bg-amber-400' :
              fps >= 50 ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' :
              fps >= 30 ? 'bg-amber-400 shadow-[0_0_8px_#fbbf24]' :
              'bg-red-500 shadow-[0_0_8px_#ef4444]'
            } animate-pulse`}></span>
            <span className="font-bold text-slate-200">
              {isPaused ? 'PAUSED' : `${fps} FPS`}
            </span>
          </div>

          {/* Terminate Game Button */}
          <button
            onClick={handleExitGame}
            title="Terminate Test Simulation"
            className="px-2.5 sm:px-3.5 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded-lg text-xs font-bold uppercase transition-all flex items-center gap-1.5 border border-red-500/30 hover:border-red-500/50 cursor-pointer"
          >
            <X size={14} />
            <span>Exit</span>
          </button>
        </div>
      </div>
      
      {/* GAME CANVAS CONTAINER & PAUSE OVERLAY */}
      <div className="flex-1 w-full relative overflow-hidden" ref={gameContainerRef}>
        {/* PAUSED MODAL OVERLAY */}
        {isPaused && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md animate-in fade-in duration-150">
            <div className="bg-[#0b0f19]/95 border border-cyan-500/30 rounded-2xl p-8 max-w-sm w-full mx-4 shadow-2xl shadow-cyan-500/10 text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4 shadow-inner">
                <Pause size={28} />
              </div>

              <h2 className="text-xl font-black text-white uppercase tracking-wider mb-1">
                Simulation Paused
              </h2>
              <p className="text-xs text-slate-400 mb-6">
                Game physics, update ticks, and audio timers are suspended.
              </p>

              <div className="w-full flex flex-col gap-2.5">
                <button
                  onClick={togglePause}
                  className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black font-black rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
                >
                  <Play size={14} className="fill-black" />
                  <span>Resume Gameplay</span>
                  <span className="text-[10px] font-mono opacity-70 ml-1">[P / Esc]</span>
                </button>

                <button
                  onClick={handleRestartLevel}
                  className="w-full py-2.5 bg-[#121622] hover:bg-[#1a2033] border border-[#1e2538] text-slate-200 hover:text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                >
                  <RotateCcw size={14} />
                  <span>Restart Level</span>
                  <span className="text-[10px] font-mono text-slate-400 ml-1">[R]</span>
                </button>

                <button
                  onClick={handleExitGame}
                  className="w-full py-2.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 hover:text-red-300 font-bold rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <X size={14} />
                  <span>Exit to Editor</span>
                </button>
              </div>

              <div className="mt-6 pt-4 border-t border-[#1e2538] w-full flex items-center justify-around text-[10px] font-mono text-slate-400">
                <span><b className="text-cyan-400">P</b> Pause</span>
                <span>•</span>
                <span><b className="text-cyan-400">R</b> Restart</span>
                <span>•</span>
                <span><b className="text-cyan-400">M</b> Mute</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
