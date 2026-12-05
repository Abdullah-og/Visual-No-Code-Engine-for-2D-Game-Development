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
    console.error("Failed to parse SVG Data URI in MazeScene", e);
    return dataUri;
  }
};

export const createMazeScene = (projectScenes, allComponents, audioAssets, onExit, difficultyConfig = { id: 'normal', speedMult: 1, damageMult: 1 }) => {
  return class MazeScene extends Phaser.Scene {
    constructor() {
      super({ key: 'MazeScene' });
    }

    init(data) {
      this.globalCoins = data.globalCoins || 0;
      this.currentSceneIndex = data.currentSceneIndex || 0;
      this.playerHealth = data.playerHealth !== undefined ? data.playerHealth : 100;
      this.isGameOver = false;
      this.isInvulnerable = false;

      this.sceneData = projectScenes[this.currentSceneIndex];
      this.canvasItems = allComponents[this.sceneData.id] || [];

      // Logic rules for level clear sound, timer, etc.
      this.logicRules = this.canvasItems
        .filter(i => i.type === 'LogicRule' && i.content)
        .map(i => JSON.parse(i.content));
      
      const timerRule = this.logicRules.find(r => r.action === 'SetTimer');
      if (timerRule && timerRule.value) {
        this.timeRemaining = parseInt(timerRule.value) * 60;
      } else {
        this.timeRemaining = -1;
      }
    }

    preload() {
      // Preload textures for all scenes
      const allItems = [];
      if (allComponents) {
        Object.values(allComponents).forEach(items => {
          if (Array.isArray(items)) allItems.push(...items);
        });
      }
      if (Array.isArray(this.canvasItems)) {
        allItems.push(...this.canvasItems);
      }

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
          console.error("Error preloading texture in MazeScene", item.id, e);
        }
      });

      // Preload level sounds
      this.logicRules.forEach(rule => {
        if (rule.action === 'PlaySound' && rule.value) {
          const cacheBustUrl = rule.value + (rule.value.includes('?') ? '&' : '?') + 'cb=' + Date.now();
          this.load.audio(rule.value, cacheBustUrl);
        }
      });

      // Preload interaction sounds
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
                const cacheBustUrl = url + (url.includes('?') ? '&' : '?') + 'cb=' + Date.now();
                this.load.audio(audioKey, cacheBustUrl);
              }
            }
          });
        } catch(e) {
          console.error("Error preloading audio in MazeScene", e);
        }
      });
    }

    create() {
      this.isGameOver = false;
      this.physics.resume();
      this.interactiveSprites = [];

      this.platforms = this.physics.add.staticGroup();
      this.spikes = this.physics.add.group({ allowGravity: false, immovable: true });
      this.coins = this.physics.add.group({ allowGravity: false });
      this.enemies = this.physics.add.group({ allowGravity: false });
      this.portals = this.physics.add.staticGroup();

      // Create white particle texture
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      g.fillStyle(0xffffff, 1);
      g.fillRect(0, 0, 6, 6);
      g.generateTexture('maze_particle_white', 6, 6);

      // Gold particles
      g.clear(); g.fillStyle(0xfacc15, 1); g.fillRect(0, 0, 6, 6); g.generateTexture('maze_particle_gold', 6, 6);
      // Red particles
      g.clear(); g.fillStyle(0xef4444, 1); g.fillRect(0, 0, 6, 6); g.generateTexture('maze_particle_red', 6, 6);
      g.destroy();

      this.coinParticles = this.add.particles(0, 0, 'maze_particle_gold', {
        speed: { min: -60, max: 60 },
        scale: { start: 1, end: 0 },
        lifespan: 500,
        emitting: false
      });

      this.playParticle = (x, y, colorType = 'gold') => {
        const tex = colorType === 'gold' ? 'maze_particle_gold' : colorType === 'red' ? 'maze_particle_red' : 'maze_particle_white';
        const emitter = this.add.particles(x, y, tex, {
          speed: { min: -120, max: 120 },
          scale: { start: 1, end: 0 },
          lifespan: 500,
          quantity: 12,
          emitting: false
        }).setDepth(50);
        emitter.explode();
        this.time.delayedCall(800, () => emitter.destroy());
      };

      // Spawn canvas items
      this.canvasItems.forEach(item => {
        const parsed = item.content ? JSON.parse(item.content) : {};
        const centerX = item.x + (item.width / 2);
        const centerY = item.y + (item.height / 2);

        if (item.type === "Background" || item.type === "Scenery") {
          const bg = this.add.image(centerX, centerY, item.id);
          bg.setDisplaySize(item.width, item.height);
          if (item.rotation) bg.setAngle(item.rotation);
          bg.setDepth(-100);
        }
        else if (item.type === "Platform") {
          const wall = this.platforms.create(centerX, centerY, item.id);
          wall.setDisplaySize(item.width, item.height);
          if (item.rotation) wall.setAngle(item.rotation);
          wall.refreshBody();
          wall.engineLogic = parsed.logic || {};
          wall.itemType = item.type;
          wall.parsedPhysics = parsed.physics || {};
          this.interactiveSprites.push(wall);
        }
        else if (item.type === "Coin") {
          const coin = this.coins.create(centerX, centerY, item.id);
          coin.setDisplaySize(item.width, item.height);
          coin.body.setSize(item.width * 0.8, item.height * 0.8);
          coin.engineLogic = parsed.logic || {};
          coin.itemType = item.type;
          coin.parsedPhysics = parsed.physics || {};
          this.interactiveSprites.push(coin);

          this.tweens.add({
            targets: coin,
            scale: { from: 1, to: 1.15 },
            duration: 800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
          });
        }
        else if (item.type === "Enemy") {
          const enemy = this.enemies.create(centerX, centerY, item.id);
          enemy.setDisplaySize(item.width, item.height);
          enemy.body.setSize(item.width * 0.8, item.height * 0.8);
          enemy.body.setCollideWorldBounds(true);
          enemy.startX = centerX;
          enemy.startY = centerY;
          enemy.patrolRange = 100;
          enemy.direction = 1;
          enemy.patrolAxis = parsed.physics?.patrolAxis || (Math.random() > 0.5 ? 'X' : 'Y'); // Horizontal or Vertical patrol
          enemy.engineLogic = parsed.logic || {};
          enemy.itemType = item.type;
          enemy.parsedPhysics = parsed.physics || {};
          enemy.aiConfig = parsed.ai || {};
          this.interactiveSprites.push(enemy);
        }
        else if (item.type === "Spike" || item.type === "Hazard" || item.type === "Trap") {
          const spike = this.spikes.create(centerX, centerY, item.id);
          spike.setDisplaySize(item.width, item.height);
          spike.body.setSize(item.width * 0.8, item.height * 0.8);
          spike.engineLogic = parsed.logic || {};
          spike.itemType = item.type;
          spike.parsedPhysics = parsed.physics || {};
          spike.aiConfig = parsed.ai || {};
          this.interactiveSprites.push(spike);
        }
        else if (item.type === "Obstacle") {
          const obstacle = this.platforms.create(centerX, centerY, item.id);
          obstacle.setDisplaySize(item.width, item.height);
          if (item.rotation) obstacle.setAngle(item.rotation);
          obstacle.refreshBody();
          obstacle.engineLogic = parsed.logic || {};
          obstacle.itemType = item.type;
          obstacle.parsedPhysics = parsed.physics || {};
          obstacle.aiConfig = parsed.ai || {};
          this.interactiveSprites.push(obstacle);
        }
        else if (item.type === "Portal") {
          const portal = this.portals.create(centerX, centerY, item.id);
          portal.setDisplaySize(item.width, item.height);
          if (item.rotation) portal.setAngle(item.rotation);
          portal.refreshBody();
          portal.engineLogic = parsed.logic || {};
          portal.itemType = item.type;
          portal.parsedPhysics = parsed.physics || {};
          this.interactiveSprites.push(portal);
        }
        else if (item.type === "Player") {
          this.player = this.physics.add.sprite(centerX, centerY, item.id);
          this.player.setDisplaySize(item.width, item.height);
          this.player.body.setCollideWorldBounds(true);
          this.player.body.setSize(item.width * 0.7, item.height * 0.7);
          this.player.body.immovable = false;
          this.player.engineLogic = parsed.logic || {};
          this.player.itemType = item.type;
          this.player.parsedPhysics = parsed.physics || {};
          this.interactiveSprites.push(this.player);
        }
      });

      // If player wasn't placed, spawn a default one
      if (!this.player) {
        this.player = this.physics.add.sprite(100, 100, null);
        this.player.setDisplaySize(50, 50);
        this.player.body.setCollideWorldBounds(true);
        this.player.body.immovable = false;
        this.player.itemType = "Player";
        this.player.engineLogic = {};
        this.interactiveSprites.push(this.player);
      }

      // Configure body physics properties (isSensor, immovable, gravity, bounce)
      this.interactiveSprites.forEach(sprite => {
        if (!sprite || !sprite.body) return;
        const p = sprite.parsedPhysics || {};
        const defaultIsSensor = (sprite.itemType === 'Coin' || sprite.itemType === 'Portal');
        const isSensor = (p.isSensor !== undefined) ? (p.isSensor === true) : defaultIsSensor;
        sprite.isSensor = isSensor;

        // Dynamic body check in Phaser Arcade Physics (dynamic bodies have velocity)
        const isDynamic = Boolean(sprite.body.velocity);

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
        } else {
          // Static body (Platform, Wall, Portal)
          if (sprite.body && sprite.body.checkCollision) {
            sprite.body.checkCollision.none = isSensor;
          }
        }
      });

      // Collide enemies and player with static platforms
      this.physics.add.collider(this.enemies, this.platforms);
      if (this.player) {
        this.physics.add.collider(this.player, this.platforms);
      }

      // Helper for hazard damage calculation and death
      this.executeHazardDamage = (hitTarget, hazardSprite) => {
        if (this.isInvulnerable || this.isGameOver) return;

        const configuredDamage = hazardSprite?.aiConfig?.damage !== undefined
          ? Number(hazardSprite.aiConfig.damage)
          : (hazardSprite?.parsedPhysics?.damage !== undefined
              ? Number(hazardSprite.parsedPhysics.damage)
              : 25);
        const baseDmg = isNaN(configuredDamage) ? 25 : configuredDamage;
        const dmgMult = difficultyConfig?.damageMult ?? 1;
        const dmgAmount = baseDmg === 0 ? 0 : Math.max(1, Math.round(baseDmg * dmgMult));

        this.playerHealth -= dmgAmount;
        if (this.playerHealth < 0) this.playerHealth = 0;
        if (this.healthBarFill) this.healthBarFill.width = 200 * (this.playerHealth / 100);

        if (hitTarget && hitTarget.active) {
          const dmgText = this.add.text(hitTarget.x, hitTarget.y - 20, `-${dmgAmount} HP`, { 
            fontSize: '18px', fill: '#ef4444', fontStyle: 'bold', stroke: '#000000', strokeThickness: 4
          });
          this.tweens.add({
            targets: dmgText, y: dmgText.y - 40, alpha: 0, duration: 800, onComplete: () => dmgText.destroy()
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

          // Top-down knockback away from hazard
          if (hitTarget.body && hazardSprite) {
            const angle = Phaser.Math.Angle.Between(hazardSprite.x, hazardSprite.y, hitTarget.x, hitTarget.y);
            this.physics.velocityFromRotation(angle, 200, hitTarget.body.velocity);
          }
        }

        if (this.playerHealth <= 0) {
          this.isGameOver = true;
          if (this.player && this.player.active && this.player.body) this.player.setVelocity(0, 0);
          this.physics.pause();

          this.add.text(400, 300, 'DEFEAT', {
            fontSize: '64px', fill: '#ef4444', fontStyle: 'bold', stroke: '#ffffff', strokeThickness: 6
          }).setOrigin(0.5).setScrollFactor(0).setDepth(200);

          this.time.delayedCall(1500, () => {
            if (this.scene && this.sys) {
              this.scene.restart({
                currentSceneIndex: this.currentSceneIndex,
                globalCoins: this.globalCoins,
                playerHealth: 100
              });
            }
          });
        }
      };

      // Physics colliders and overlaps
      this.interactiveSprites.forEach(spriteA => {
        const logic = spriteA.engineLogic || {};
        const interactions = logic.interactions || [];

        // Apply default rules if none are customized
        if (spriteA.itemType === 'Player') {
          const defaultRules = [
            { targetType: 'Coin', action: 'AddScore' },
            { targetType: 'Enemy', action: 'TakeDamage' },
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
        }

        interactions.forEach(rule => {
          const targets = this.interactiveSprites.filter(s => s !== spriteA && (rule.targetType === 'Any' || s.itemType === rule.targetType));
          if (targets.length === 0) return;

          const executeAction = (source, target) => {
            if (!source || !source.active || !target || !target.active) return;

            const audioKey = rule.audio || rule.value;
            if (audioKey) {
              try { this.sound.play(audioKey); } catch(e) {}
            }

            if (rule.action === 'AddScore' || rule.action === 'CollectCoin') {
              this.globalCoins += 1;
              if (this.scoreText) this.scoreText.setText('SCORE: ' + this.globalCoins);
              
              if (target && target.active) {
                const popText = this.add.text(target.x, target.y - 20, '+1', { 
                  fontSize: '20px', fill: '#fbbf24', fontStyle: 'bold', stroke: '#000000', strokeThickness: 4 
                });
                this.tweens.add({
                  targets: popText, y: popText.y - 45, alpha: 0, duration: 600, onComplete: () => popText.destroy()
                });
                if (this.coinParticles) {
                  this.coinParticles.emitParticleAt(target.x, target.y, 6);
                }
              }
              target.destroy();
            }
            if (rule.action === 'GameOver') {
              this.isGameOver = true;
              this.playerHealth = 0;
              if (this.healthBarFill) this.healthBarFill.width = 0;
              if (this.player && this.player.active && this.player.body) this.player.setVelocity(0, 0);
              this.physics.pause();

              if (this.playParticle && this.player) this.playParticle(this.player.x, this.player.y, 'red');

              this.add.text(400, 300, 'DEFEAT', {
                fontSize: '64px', fill: '#ef4444', fontStyle: 'bold', stroke: '#ffffff', strokeThickness: 6
              }).setOrigin(0.5).setScrollFactor(0).setDepth(200);

              this.time.delayedCall(1500, () => {
                if (this.scene && this.sys) {
                  this.scene.restart({
                    currentSceneIndex: this.currentSceneIndex,
                    globalCoins: this.globalCoins,
                    playerHealth: 100
                  });
                }
              });
              return;
            }
            else if (rule.action === 'TakeDamage' || rule.action === 'HitHazard' || (target && (target.itemType === 'Enemy' || target.itemType === 'Spike')) || (source && (source.itemType === 'Enemy' || source.itemType === 'Spike'))) {
              const hazardSprite = (target && (target.itemType === 'Enemy' || target.itemType === 'Spike')) ? target : source;
              const hitTarget = (source === this.player) ? source : (target === this.player) ? target : source;
              this.executeHazardDamage(hitTarget, hazardSprite);
            }
            else if (rule.action === 'NextScene') {
              this.reachPortal(source, target);
            }
            else if (rule.action === 'DestroyTarget') {
              if (this.playParticle) this.playParticle(target.x, target.y, 'white');
              const isPlayer = (target === this.player);
              target.destroy();
              if (isPlayer) {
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
                      playerHealth: 100
                    });
                  }
                });
              }
            }
            else if (rule.action === 'DestroySelf') {
              if (this.playParticle) this.playParticle(source.x, source.y, 'white');
              const isPlayer = (source === this.player);
              source.destroy();
              if (isPlayer) {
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
                      playerHealth: 100
                    });
                  }
                });
              }
            }
            else if (rule.action === 'Grow') {
              source.setScale(source.scaleX * 1.5, source.scaleY * 1.5);
              target.destroy();
            }
            else if (rule.action === 'SpeedBoost') {
              source.speedBoostActive = true;
              this.time.delayedCall(3000, () => source.speedBoostActive = false);
              target.destroy();
            }
            else if (rule.action === 'ReverseGravity') {
              if (source.body) source.body.gravity.y = source.body.gravity.y > 0 ? -1000 : 1000;
              target.destroy();
            }
            else if (rule.action === 'Explode') {
              if (this.playParticle) this.playParticle(target.x, target.y, 'red');
              const isPlayer = (source === this.player);
              source.destroy();
              target.destroy();
              if (isPlayer) {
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
                      playerHealth: 100
                    });
                  }
                });
              }
            }
            else if (rule.action === 'SparkleCollect') {
              if (this.playParticle) this.playParticle(target.x, target.y, 'gold');
              this.globalCoins += 10;
              if (this.scoreText) this.scoreText.setText('SCORE: ' + this.globalCoins);
              target.destroy();
            }
          };

          if (rule.action === 'Bounce') {
            if (rule.targetType === 'Platform' || rule.targetType === 'Obstacle') {
              if (spriteA !== this.player) {
                this.physics.add.collider(spriteA, this.platforms);
              }
            } else {
              this.physics.add.collider(spriteA, targets);
            }
          } else {
            this.physics.add.overlap(spriteA, targets, (source, target) => {
              executeAction(source, target);
            }, null, this);
          }
        });
      });

      // Fallback hazard damage for player with enemies and spikes if no explicit player rule exists
      if (this.player) {
        const playerInteractions = (this.player.engineLogic && this.player.engineLogic.interactions) || [];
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

      // Camera settings
      this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
      this.cameras.main.setBounds(0, 0, 800, 600);

      // Keyboard input mappings
      this.keys = {
        up: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
        down: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN),
        left: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
        right: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
        space: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
        w: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        s: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
        a: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        d: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D)
      };

      // Set focus to canvas
      this.input.on('pointerdown', () => {
        this.sys.game.canvas.focus();
      });

      // UI
      this.scoreText = this.add.text(16, 16, 'SCORE: ' + this.globalCoins, {
        fontSize: '24px', fill: '#fbbf24', fontStyle: 'bold', stroke: '#000000', strokeThickness: 4
      }).setScrollFactor(0).setDepth(100);

      this.add.text(16, 48, 'HP:', {
        fontSize: '20px', fill: '#ef4444', fontStyle: 'bold', stroke: '#000000', strokeThickness: 4
      }).setScrollFactor(0).setDepth(100);

      this.healthBarBg = this.add.rectangle(60, 58, 200, 16, 0x333333).setOrigin(0, 0.5).setScrollFactor(0).setDepth(100);
      this.healthBarFill = this.add.rectangle(60, 58, 200 * (this.playerHealth / 100), 16, 0x22c55e).setOrigin(0, 0.5).setScrollFactor(0).setDepth(100);

      if (this.timeRemaining > 0) {
        this.timerText = this.add.text(660, 16, this.formatTime(this.timeRemaining), {
          fontSize: '24px', fill: '#ffffff', fontStyle: 'bold', stroke: '#000000', strokeThickness: 4
        }).setScrollFactor(0).setDepth(100);
        this.timerEvent = this.time.addEvent({ delay: 1000, callback: this.tickTimer, callbackScope: this, loop: true });
      }

      // Level Announce Text
      const levelText = this.add.text(400, 300, `MAZE STAGE ${this.currentSceneIndex + 1}`, {
        fontSize: '48px', fill: '#38bdf8', fontStyle: 'bold', stroke: '#000000', strokeThickness: 6
      }).setOrigin(0.5).setDepth(200);

      this.tweens.add({
        targets: levelText,
        alpha: 0,
        y: 250,
        duration: 2000,
        delay: 800,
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
        this.hitHazard(this.player, null);
      }
    }

    hitHazard(player, hazard) {
      if (this.isGameOver || this.isInvulnerable) return;

      let targetStr = 'System';
      let damage = 0;
      if (this.spikes && this.spikes.contains(hazard)) { targetStr = 'Spike'; damage = (hazard?.aiConfig?.damage !== undefined) ? hazard.aiConfig.damage : 35; }
      else if (this.enemies && this.enemies.contains(hazard)) { targetStr = 'Enemy'; damage = (hazard?.aiConfig?.damage !== undefined) ? hazard.aiConfig.damage : 25; }
      else if (hazard?.aiConfig?.damage !== undefined) { damage = hazard.aiConfig.damage; }
      else { damage = 25; }

      const soundRule = this.logicRules.find(r => r.event === 'Collision' && (r.target === targetStr || r.target === 'Player') && r.action === 'PlaySound');
      if (soundRule && soundRule.value) {
        try { this.sound.play(soundRule.value); } catch(e) {}
      }

      this.playerHealth -= damage;
      if (this.playerHealth < 0) this.playerHealth = 0;
      if (this.healthBarFill) this.healthBarFill.width = 200 * (this.playerHealth / 100);

      if (player && player.active) {
        const dmgText = this.add.text(player.x, player.y - 30, `-${damage}`, {
          fontSize: '22px', fill: '#ef4444', fontStyle: 'bold', stroke: '#000', strokeThickness: 4
        }).setOrigin(0.5);
        this.tweens.add({ targets: dmgText, y: dmgText.y - 40, alpha: 0, duration: 800, onComplete: () => dmgText.destroy() });
      }

      if (this.playerHealth <= 0) {
        this.isGameOver = true;
        if (this.player && this.player.active && this.player.body) this.player.setVelocity(0, 0);
        this.physics.pause();

        const textMsg = this.timeRemaining === 0 ? 'TIME EXPIRED' : 'DEFEAT';
        this.add.text(400, 300, textMsg, {
          fontSize: '64px', fill: '#ef4444', fontStyle: 'bold', stroke: '#ffffff', strokeThickness: 6
        }).setOrigin(0.5).setScrollFactor(0).setDepth(200);

        this.time.delayedCall(1500, () => {
          if (this.scene && this.sys) {
            this.scene.restart({
              currentSceneIndex: this.currentSceneIndex,
              globalCoins: this.globalCoins,
              playerHealth: 100
            });
          }
        });
      } else {
        this.isInvulnerable = true;
        if (player && player.active) {
          this.tweens.add({
            targets: player,
            alpha: 0.3,
            yoyo: true,
            repeat: 4,
            duration: 150,
            onComplete: () => {
              this.isInvulnerable = false;
              if (player && player.active) player.alpha = 1;
            }
          });

          // Knockback (reflect movement direction)
          if (player.body) {
            player.setVelocity(-player.body.velocity.x * 1.5, -player.body.velocity.y * 1.5);
          }
        }
      }
    }

    reachPortal(player, portal) {
      if (this.isGameOver) return;
      this.isGameOver = true;
      if (this.player && this.player.active && this.player.body) this.player.setVelocity(0, 0);
      this.physics.pause();

      const soundRule = this.logicRules.find(r => r.event === 'Collision' && r.target === 'Portal' && r.action === 'PlaySound');
      if (soundRule && soundRule.value) {
        try { this.sound.play(soundRule.value); } catch(e) {}
      }

      const isFinalLevel = this.currentSceneIndex >= projectScenes.length - 1;
      const nextScene = (!isFinalLevel && projectScenes[this.currentSceneIndex + 1]) 
        ? projectScenes[this.currentSceneIndex + 1] 
        : null;
      const nextSceneName = nextScene ? (nextScene.name || `Stage ${this.currentSceneIndex + 2}`) : '';

      const msg = isFinalLevel ? 'MAZE ESCAPED!' : 'STAGE CLEAR!';
      const color = isFinalLevel ? '#facc15' : '#22c55e';

      this.add.text(400, 260, msg, {
        fontSize: '54px', fill: color, fontStyle: 'bold', stroke: '#000000', strokeThickness: 6
      }).setOrigin(0.5).setDepth(200);

      if (!isFinalLevel) {
        this.add.text(400, 330, `Loading ${nextSceneName}...`, {
          fontSize: '22px', fill: '#ffffff', fontStyle: 'bold', stroke: '#000000', strokeThickness: 4
        }).setOrigin(0.5).setDepth(200);
      }

      this.tweens.add({ targets: player, scaleX: 0, scaleY: 0, angle: 360, duration: 1000 });

      this.time.delayedCall(1500, () => {
        if (this.scene && this.sys) {
          if (isFinalLevel) {
            onExit();
          } else {
            this.physics.resume();
            this.scene.restart({
              currentSceneIndex: this.currentSceneIndex + 1,
              globalCoins: this.globalCoins
            });
          }
        }
      });
    }

    update(time, delta) {
      if (!this.player || !this.player.active || !this.player.body || this.isGameOver) return;

      // ── Handle Enemy Patrols & Dynamic AI ──
      this.enemies.getChildren().forEach(enemy => {
        if (!enemy || !enemy.active || !enemy.body) return;

        const rawEnemyLogic = enemy.engineLogic || {};
        const enemyLogic = { ...rawEnemyLogic, ...(rawEnemyLogic.inputs || {}) };
        const hasInputOverride = Object.keys(enemyLogic).some(k => k !== 'inputs' && k !== 'interactions' && enemyLogic[k] !== 'Fixed');
        if (hasInputOverride) return;

        const ai = enemy.aiConfig || {};
        const aiMode = ai.aiMode || (enemy.patrolAxis === 'Y' ? 'PatrolV' : (enemy.itemType === 'Enemy' ? 'PatrolH' : 'None'));
        if (aiMode === 'None') return;

        const baseAiSpeed = ai.speed !== undefined ? ai.speed : (enemy.parsedPhysics?.speed || 100);
        const speed = Math.round(baseAiSpeed * (difficultyConfig?.speedMult ?? 1));
        const range = ai.patrolDistance ?? 150;
        const radius = ai.detectionRadius ?? 300;

        if (aiMode === 'PatrolH') {
          if (enemy.startX === undefined) enemy.startX = enemy.x;
          if (enemy.direction === undefined) enemy.direction = 1;

          if (enemy.body.blocked.right || enemy.body.touching.right || enemy.x >= enemy.startX + range) {
            enemy.direction = -1;
            if (enemy.setFlipX) enemy.setFlipX(true);
          } else if (enemy.body.blocked.left || enemy.body.touching.left || enemy.x <= enemy.startX - range) {
            enemy.direction = 1;
            if (enemy.setFlipX) enemy.setFlipX(false);
          }
          enemy.setVelocityX(speed * enemy.direction);
          enemy.setVelocityY(0);
        } else if (aiMode === 'PatrolV') {
          if (enemy.startY === undefined) enemy.startY = enemy.y;
          if (enemy.vDirection === undefined) enemy.vDirection = 1;

          if (enemy.body.blocked.down || enemy.body.touching.down || enemy.y >= enemy.startY + range) {
            enemy.vDirection = -1;
          } else if (enemy.body.blocked.up || enemy.body.touching.up || enemy.y <= enemy.startY - range) {
            enemy.vDirection = 1;
          }
          enemy.setVelocityY(speed * enemy.vDirection);
          enemy.setVelocityX(0);
        } else if (aiMode === 'FollowPlayer') {
          if (this.player && this.player.active && this.player.body) {
            const dist = Phaser.Math.Distance.Between(enemy.x, enemy.y, this.player.x, this.player.y);
            if (dist <= radius) {
              const angle = Phaser.Math.Angle.Between(enemy.x, enemy.y, this.player.x, this.player.y);
              this.physics.velocityFromRotation(angle, speed, enemy.body.velocity);
              if (enemy.setFlipX) enemy.setFlipX(enemy.body.velocity.x < 0);
            } else {
              enemy.setVelocity(0, 0);
            }
          } else {
            enemy.setVelocity(0, 0);
          }
        } else if (aiMode === 'Static') {
          enemy.setVelocity(0, 0);
        }
      });

      // ── Handle Top-Down Player 4-Way/8-Way Controls ──
      if (!this.player || !this.player.active || !this.player.body || this.isGameOver) return;

      const rawLogic = this.player.engineLogic || {};
      const logic = { ...rawLogic, ...(rawLogic.inputs || {}) };
      
      const physProps = this.player.parsedPhysics || {};
      const normalSpeed = physProps.speed ?? 220;
      const speed = this.player.speedBoostActive ? normalSpeed * 1.5 : normalSpeed;

      let vx = 0;
      let vy = 0;

      const hasDefinedInputs = rawLogic.inputs && Object.keys(rawLogic.inputs).length > 0;

      if (hasDefinedInputs) {
        // Left
        if (this.keys.left.isDown || this.keys.a.isDown) {
          const act = logic['ArrowLeft'] || logic['KeyA'];
          if (act === 'MoveLeft') vx = -speed;
          else if (act === 'MoveRight') vx = speed;
          else if (act === 'MoveUp') vy = -speed;
          else if (act === 'MoveDown') vy = speed;
          // If 'Fixed' or unmapped, vx remains 0
        }
        // Right
        if (this.keys.right.isDown || this.keys.d.isDown) {
          const act = logic['ArrowRight'] || logic['KeyD'];
          if (act === 'MoveRight') vx = speed;
          else if (act === 'MoveLeft') vx = -speed;
          else if (act === 'MoveUp') vy = -speed;
          else if (act === 'MoveDown') vy = speed;
          // If 'Fixed' or unmapped, vx remains 0
        }
        // Up
        if (this.keys.up.isDown || this.keys.w.isDown) {
          const act = logic['ArrowUp'] || logic['KeyW'];
          if (act === 'MoveUp') vy = -speed;
          else if (act === 'MoveDown') vy = speed;
          else if (act === 'MoveLeft') vx = -speed;
          else if (act === 'MoveRight') vx = speed;
          // If 'Fixed' or unmapped, vy remains 0
        }
        // Down
        if (this.keys.down.isDown || this.keys.s.isDown) {
          const act = logic['ArrowDown'] || logic['KeyS'];
          if (act === 'MoveDown') vy = speed;
          else if (act === 'MoveUp') vy = -speed;
          else if (act === 'MoveLeft') vx = -speed;
          else if (act === 'MoveRight') vx = speed;
          // If 'Fixed' or unmapped, vy remains 0
        }
        // Space
        if (this.keys.space && this.keys.space.isDown) {
          const act = logic['Space'];
          if (act === 'MoveUp') vy = -speed;
          else if (act === 'MoveDown') vy = speed;
          else if (act === 'MoveLeft') vx = -speed;
          else if (act === 'MoveRight') vx = speed;
        }
      } else {
        // Fallback default controls only if no logic inputs are defined
        if (this.keys.left.isDown || this.keys.a.isDown) vx = -speed;
        else if (this.keys.right.isDown || this.keys.d.isDown) vx = speed;

        if (this.keys.up.isDown || this.keys.w.isDown) vy = -speed;
        else if (this.keys.down.isDown || this.keys.s.isDown) vy = speed;
      }

      if (this.player && this.player.active && this.player.body) {
        this.player.setVelocity(vx, vy);

        // ── Player Sprite Rotation ──
        // Default SVG direction faces UP (0 degrees angle).
        // Map movement vectors to angles:
        if (vx !== 0 || vy !== 0) {
          let angle = 0;
          if (vy < 0) {
            if (vx < 0) angle = 315;      // Up-Left
            else if (vx > 0) angle = 45;   // Up-Right
            else angle = 0;                // Up
          } else if (vy > 0) {
            if (vx < 0) angle = 225;      // Down-Left
            else if (vx > 0) angle = 135;   // Down-Right
            else angle = 180;              // Down
          } else {
            if (vx < 0) angle = 270;      // Left
            else if (vx > 0) angle = 90;   // Right
          }
          this.player.setAngle(angle);
        }
      }
    }
  };
};
