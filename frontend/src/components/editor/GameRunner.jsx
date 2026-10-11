import React, { useEffect, useRef } from 'react';
import * as Phaser from 'phaser';
import { X } from 'lucide-react';
import { createPuzzleScene } from './PuzzleScene';
import { createMazeScene } from './MazeScene';
import { createRunnerScene } from './RunnerScene';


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
    
    const blob = new Blob([svgText], { type: 'image/svg+xml' });
    return URL.createObjectURL(blob);
  } catch (e) {
    console.error("Failed to parse SVG Data URI", e);
    return dataUri;
  }
};

export const GameRunner = ({ projectScenes = [], allComponents = {}, audioAssets = [], projectId, templateId, onExit }) => {
  const gameContainerRef = useRef(null);
  const gameInstanceRef = useRef(null);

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
               if (parsed.image_url.startsWith('data:image/svg+xml')) {
                  const blobUrl = getSvgBlobUrl(parsed.image_url);
                  this.load.svg(item.id, blobUrl, { width: item.width || 64, height: item.height || 64 });
               } else {
                  this.load.image(item.id, parsed.image_url);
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
          else if (item.type === "Spike") {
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
          this.player.engineLogic = {
            inputs: {
              ArrowLeft: "MoveLeft",
              ArrowRight: "MoveRight",
              ArrowUp: "Jump",
              Space: "Jump"
            },
            interactions: [
              { targetType: "Coin", action: "AddScore" },
              { targetType: "Enemy", action: "GameOver" },
              { targetType: "Spike", action: "GameOver" },
              { targetType: "Portal", action: "NextScene" },
              { targetType: "Platform", action: "Bounce" }
            ]
          };
          this.player.itemType = 'Player';
          this.player.parsedPhysics = { gravity: true, collideWorldBounds: true, cameraFollow: true };
          this.interactiveSprites.push(this.player);
        }

        if (this.platforms.getChildren().length === 0 && !this.isEndless) {
          const ground = this.platforms.create(400, 560, 'fallback_platform');
          ground.setDisplaySize(800, 60);
          ground.refreshBody();
          ground.itemType = 'Platform';
          ground.parsedPhysics = { isStatic: true };
          this.interactiveSprites.push(ground);
        }

        if (this.portals.getChildren().length === 0 && !this.isEndless) {
          const portal = this.portals.create(720, 480, 'fallback_portal');
          portal.setDisplaySize(60, 60);
          portal.refreshBody();
          portal.itemType = 'Portal';
          this.interactiveSprites.push(portal);
          this.tweens.add({ targets: portal, angle: 360, duration: 2000, repeat: -1 });
        }

        // APPLY DYNAMIC PHYSICS PROPERTIES
        this.interactiveSprites.forEach(sprite => {
            if (sprite.body && sprite.body.type !== Phaser.Physics.Arcade.STATIC_BODY) {
                const p = sprite.parsedPhysics || {};
                if (p.gravity !== undefined) sprite.body.allowGravity = p.gravity;
                if (p.immovable !== undefined) sprite.body.immovable = p.immovable;
                if (p.bounce !== undefined) sprite.setBounce(p.bounce);
                if (p.collideWorldBounds !== undefined) sprite.setCollideWorldBounds(p.collideWorldBounds);
                if (p.isSensor !== undefined) sprite.body.isSensor = p.isSensor;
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

        // DYNAMIC INTERACTION BINDING
        this.interactiveSprites.forEach(spriteA => {
            const logic = spriteA.engineLogic || {};
            const interactions = logic.interactions || [];

            // Granular Fallback: if there are no custom rules for these specific target types,
            // we apply the default behaviors so the game behaves as expected.
            if (spriteA.itemType === 'Player') {
                const defaultRules = [
                    { targetType: 'Coin', action: 'AddScore' },
                    { targetType: 'Enemy', action: 'GameOver' },
                    { targetType: 'Spike', action: 'GameOver' },
                    { targetType: 'Portal', action: 'NextScene' },
                    { targetType: 'Platform', action: 'Bounce' }
                ];
                defaultRules.forEach(defRule => {
                    const hasCustom = interactions.some(r => r.targetType === defRule.targetType);
                    if (!hasCustom) {
                        interactions.push(defRule);
                    }
                });
            } else if (spriteA.itemType === 'Enemy') {
                const hasCustom = interactions.some(r => r.targetType === 'Platform');
                if (!hasCustom) {
                    interactions.push({ targetType: 'Platform', action: 'Bounce' });
                }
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
                    else if (rule.action === 'TakeDamage') {
                        if (this.isInvulnerable) return;

                        if (this.playerHealth === undefined) this.playerHealth = 100;
                        this.playerHealth -= 25;
                        if (this.playerHealth < 0) this.playerHealth = 0;

                        // Update health bar UI
                        if (this.healthBarFill) {
                            this.healthBarFill.width = 200 * (this.playerHealth / 100);
                            if (this.playerHealth <= 30) this.healthBarFill.fillColor = 0xef4444;
                        }

                        if (source && source.active) {
                            const dmgText = this.add.text(source.x, source.y - 20, '-25 HP', { 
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
                                targets: source,
                                alpha: 0.3,
                                yoyo: true,
                                repeat: 5,
                                duration: 100,
                                onComplete: () => {
                                    if (source && source.active) source.setAlpha(1);
                                    this.isInvulnerable = false;
                                }
                            });
                        }

                        if (this.playerHealth <= 0) {
                            this.hitHazard(source, target);
                        }
                    }
                    else if (rule.action === 'GameOver' || rule.action === 'HitHazard') this.hitHazard(source, target);
                    else if (rule.action === 'NextScene') this.reachPortal(source, target);
                    else if (rule.action === 'DestroyTarget') {
                        if (this.playParticle) this.playParticle(target.x, target.y, 'white');
                        target.destroy();
                    }
                    else if (rule.action === 'DestroySelf') {
                        if (this.playParticle) this.playParticle(source.x, source.y, 'white');
                        source.destroy();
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
                        source.destroy();
                        target.destroy();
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
                    { targetType: 'Enemy', action: 'GameOver' },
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
            this.endlessSpeed = 400;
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
        if (!this.player || this.isGameOver) return;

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

            const speed = sprite.parsedPhysics?.speed ?? 120;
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
                    const angle = Phaser.Math.Angle.Between(sprite.x, sprite.y, this.player.x, this.player.y);
                    this.physics.velocityFromRotation(angle, speed, sprite.body.velocity);
                    if (sprite.setFlipX) sprite.setFlipX(sprite.body.velocity.x < 0);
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
            if (!sprite || !sprite.body) return;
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
            
            // Check Horizontal Inputs
            let vx = 0;
            let hasHorizontalOverride = false;

            if (this.keys.left.isDown) {
                if (logic['ArrowLeft'] === 'MoveLeft') { vx = -speed; hasHorizontalOverride = true; }
                else if (logic['ArrowLeft'] === 'MoveRight') { vx = speed; hasHorizontalOverride = true; }
            } else if (this.keys.right.isDown) {
                if (logic['ArrowRight'] === 'MoveRight') { vx = speed; hasHorizontalOverride = true; }
                else if (logic['ArrowRight'] === 'MoveLeft') { vx = -speed; hasHorizontalOverride = true; }
            } else if (this.keys.up.isDown) {
                if (logic['ArrowUp'] === 'MoveLeft') { vx = -speed; hasHorizontalOverride = true; }
                else if (logic['ArrowUp'] === 'MoveRight') { vx = speed; hasHorizontalOverride = true; }
            } else if (this.keys.down.isDown) {
                if (logic['ArrowDown'] === 'MoveLeft') { vx = -speed; hasHorizontalOverride = true; }
                else if (logic['ArrowDown'] === 'MoveRight') { vx = speed; hasHorizontalOverride = true; }
            }
            
            // Apply horizontal velocity only if this sprite has ANY horizontal action mapped
            const mapsHorizontal = Object.values(logic).some(v => v === 'MoveLeft' || v === 'MoveRight');
            if (mapsHorizontal) {
                sprite.setVelocityX(vx);
                if (vx < 0) sprite.setFlipX(true);
                else if (vx > 0) sprite.setFlipX(false);
            }

            // Check Jump Inputs with reliable ground & double jump logic
            let isJumpKeyDown = (
                (this.keys.up.isDown && logic['ArrowUp'] === 'Jump') ||
                (this.keys.down.isDown && logic['ArrowDown'] === 'Jump') ||
                (this.keys.left.isDown && logic['ArrowLeft'] === 'Jump') ||
                (this.keys.right.isDown && logic['ArrowRight'] === 'Jump') ||
                (this.keys.space.isDown && (logic['Space'] === 'Jump' || logic['ArrowUp'] === 'Jump'))
            );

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
            
            const mapsVertical = Object.values(logic).some(v => v === 'MoveUp' || v === 'MoveDown');
            if (mapsVertical) {
                if (setY) sprite.setVelocityY(vy);
                else sprite.setVelocityY(0); // hover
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

      hitHazard(player, hazard) {
          if (this.isGameOver || this.isInvulnerable) return;
          
          let targetStr = 'System';
          let damage = 0;
          if (this.spikes && this.spikes.contains(hazard)) { targetStr = 'Spike'; damage = 30; }
          else if (this.enemies && this.enemies.contains(hazard)) { targetStr = 'Enemy'; damage = 50; }
          
          const soundRule = this.logicRules.find(r => r.event === 'Collision' && (r.target === targetStr || r.target === 'Player') && r.action === 'PlaySound');
          if (soundRule && soundRule.value) {
              try { this.sound.play(soundRule.value); } catch(e) {}
          }

          this.playerHealth -= damage;
          if (this.playerHealth < 0) this.playerHealth = 0;
          
          // Update Health UI
          this.healthBarFill.width = 200 * (this.playerHealth / 100);
          if (this.playerHealth <= 30) this.healthBarFill.fillColor = 0xef4444;

          // Damage floating text
          const dmgText = this.add.text(player.x, player.y - 30, `-${damage}`, { fontSize: '24px', fill: '#ef4444', fontStyle: 'bold', stroke: '#000', strokeThickness: 4 }).setOrigin(0.5);
          this.tweens.add({ targets: dmgText, y: dmgText.y - 40, alpha: 0, duration: 800, onComplete: () => dmgText.destroy() });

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

              this.time.delayedCall(2000, () => {
                  if (this.sys && this.sys.isActive() && this.sys.sceneManager) {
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
              const userStr = localStorage.getItem('user');
              if (userStr) {
                  const user = JSON.parse(userStr);
                  await fetch('http://localhost:4000/users/update-coins', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ id: user.id, coins: this.globalCoins })
                  });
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

          this.time.delayedCall(2000, () => {
              if (this.sys && this.sys.isActive() && this.sys.sceneManager) {
                  if (isFinalLevel) {
                      this.saveCoinsToAssetStore().then(() => {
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
      ? createPuzzleScene(projectScenes, allComponents, audioAssets, onExit)
      : isMaze
      ? createMazeScene(projectScenes, allComponents, audioAssets, onExit)
      : isRunner
      ? createRunnerScene(projectScenes, allComponents, audioAssets, onExit)
      : MainScene;
    const sceneKey = isPuzzle ? 'PuzzleScene' : isMaze ? 'MazeScene' : isRunner ? 'RunnerScene' : 'MainScene';

    const config = {
      type: Phaser.AUTO,
      width: 800,
      height: 600,
      parent: gameContainerRef.current,
      backgroundColor: isPuzzle ? '#0f172a' : isRunner ? '#0a0a16' : '#3b82f6', 
      scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
      physics: {
        default: 'arcade',
        arcade: { gravity: { y: (isPuzzle || isMaze) ? 0 : 1000 }, debug: false }
      },
      callbacks: {
        postBoot: function (game) {
          // Immediately focus the game canvas so keyboard inputs work without needing to click
          game.canvas.focus();
        }
      },
      scene: [ActiveScene]
    };

    gameInstanceRef.current = new Phaser.Game(config);

    // Initial Start
    gameInstanceRef.current.scene.start(sceneKey, { 
        currentSceneIndex: 0, 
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
      if (gameInstanceRef.current) gameInstanceRef.current.destroy(true);
    };
  }, [projectScenes, allComponents]);

  const isPuzzleMode = templateId === 'puzzle';

  return (
    <div className={`absolute inset-0 z-[150] ${isPuzzleMode ? 'bg-[#0f172a]' : 'bg-[#3b82f6]'} flex flex-col`}>
      <div className={`h-14 ${isPuzzleMode ? 'bg-[#1e1b4b] border-b border-[#a78bfa]' : 'bg-[#1e3a8a] border-b border-[#facc15]'} px-6 flex items-center justify-between shadow-lg`}>
         <div className="flex items-center gap-3">
            <div className={`w-3 h-3 ${isPuzzleMode ? 'bg-[#a78bfa]' : 'bg-[#facc15]'} rounded-full shadow-sm animate-pulse`}></div>
            <span className="text-white font-bold tracking-widest uppercase text-xs">
              {isPuzzleMode ? 'Puzzle Execution Active' : 'Game Execution Active'}
            </span>
         </div>
         <button onClick={onExit} className="px-5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold uppercase transition-colors flex items-center gap-2 border border-white/30">
            <X size={16}/> Terminate Game
         </button>
      </div>
      
      <div className="flex-1 w-full relative overflow-hidden" ref={gameContainerRef}></div>
    </div>
  );
};
