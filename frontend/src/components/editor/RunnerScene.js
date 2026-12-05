import * as Phaser from 'phaser';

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
    console.error("Failed to parse SVG Data URI in RunnerScene", e);
    return dataUri;
  }
};

export const createRunnerScene = (projectScenes, allComponents, audioAssets, onExit, difficultyConfig = { id: 'normal', speedMult: 1, damageMult: 1 }) => {
  return class RunnerScene extends Phaser.Scene {
    constructor() {
      super({ key: 'RunnerScene' });
    }

    init(data) {
      this.globalCoins = data.globalCoins || 0;
      this.currentSceneIndex = data.currentSceneIndex || 0;
      this.playerHealth = data.playerHealth !== undefined ? data.playerHealth : 100;

      this.isGameOver = false;
      this.isInvulnerable = false;
      const speedMult = difficultyConfig?.speedMult ?? 1;
      this.baseScrollSpeed = Math.round(200 * speedMult);
      this.scrollSpeed = this.baseScrollSpeed;
      this.maxScrollSpeed = Math.round(420 * speedMult);
      this.speedBoostMultiplier = 1;
      this.speedBoostTimer = null;

      this.sceneData = projectScenes[this.currentSceneIndex] || projectScenes[0];
      this.canvasItems = (this.sceneData && allComponents[this.sceneData.id]) ? allComponents[this.sceneData.id] : [];

      // 3-lane layout configurations (x coordinates at player depth)
      this.lanesX = [200, 400, 600]; // Left, Center, Right
      this.currentLane = 1; // Start in Center lane

      // Vanishing point (horizon coordinates) & vertical jump state
      this.horizonX = 400;
      this.horizonY = 200;
      this.playerY = 485;
      this.playerVy = 0;
      this.jumpCount = 0;
      this.isJumping = false;
      this.isDucking = false;
      this.wasJumpPressed = false;
      this.playerScaleMult = 1;
      this.reverseControls = false;
      this.lastShootTime = 0;
      this.projectiles = [];
    }

    preload() {
      const allItems = [];
      if (allComponents) {
        Object.values(allComponents).forEach(items => {
          if (Array.isArray(items)) allItems.push(...items);
        });
      }
      if (Array.isArray(this.canvasItems)) {
        allItems.push(...this.canvasItems);
      }

      // Preload textures across all scenes so NextScene transitions load cleanly
      allItems.forEach(item => {
        if (!item || !item.id || this.textures.exists(item.id)) return;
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
        } catch (e) {
          console.error("Failed to preload texture in RunnerScene", item.id, e);
        }
      });

      // Preload audio from interaction rules across scenes
      allItems.forEach(item => {
        try {
          const parsed = item?.content ? (typeof item.content === 'string' ? JSON.parse(item.content) : item.content) : {};
          const interactions = parsed.logic?.interactions || [];
          interactions.forEach(rule => {
            const audioKey = rule?.audio || rule?.value;
            if (!audioKey || this.cache.audio.exists(audioKey)) return;
            const audioObj = (audioAssets || []).find(a => a.id.toString() === audioKey.toString() || a.url === audioKey);
            const url = audioObj ? audioObj.url : audioKey;
            if (url && (url.startsWith('http') || url.includes('/') || url.includes('.'))) {
              const cacheBustUrl = url + (url.includes('?') ? '&' : '?') + 'cb=' + Date.now();
              this.load.audio(audioKey, cacheBustUrl);
            }
          });
        } catch (e) {
          console.error("Failed to preload audio in RunnerScene", e);
        }
      });
    }

    create() {
      this.isGameOver = false;
      this.scrollingSprites = [];
      this.projectiles = [];

      // Generate particles & projectile texture
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      g.fillStyle(0xd946ef, 1); g.fillRect(0, 0, 6, 6); g.generateTexture('runner_particle_pink', 6, 6);
      g.clear(); g.fillStyle(0x06b6d4, 1); g.fillRect(0, 0, 6, 6); g.generateTexture('runner_particle_cyan', 6, 6);
      g.clear(); g.fillStyle(0xfacc15, 1); g.fillRect(0, 0, 6, 6); g.generateTexture('runner_particle_yellow', 6, 6);
      g.clear(); g.fillStyle(0x22c55e, 1); g.fillRect(0, 0, 6, 6); g.generateTexture('runner_particle_green', 6, 6);
      g.clear(); g.fillStyle(0xffffff, 1); g.fillRect(0, 0, 6, 6); g.generateTexture('runner_particle_white', 6, 6);
      g.clear(); g.fillStyle(0x22d3ee, 1); g.fillCircle(8, 8, 8); g.generateTexture('runner_projectile', 16, 16);
      g.destroy();

      this.playParticle = (x, y, color = 'pink') => {
        const texMap = {
          pink: 'runner_particle_pink',
          cyan: 'runner_particle_cyan',
          yellow: 'runner_particle_yellow',
          green: 'runner_particle_green',
          white: 'runner_particle_white'
        };
        const tex = texMap[color] || 'runner_particle_pink';
        try {
          const emitter = this.add.particles(x, y, tex, {
            speed: { min: -150, max: 150 },
            scale: { start: 1.5, end: 0 },
            lifespan: 600,
            quantity: 16,
            emitting: false
          }).setDepth(500);
          emitter.explode();
          this.time.delayedCall(800, () => { try { emitter.destroy(); } catch (e) {} });
        } catch (e) {}
      };

      // ── Handle Background Grid ──
      const bgItem = this.canvasItems.find(i => i.type === "Background");
      if (bgItem) {
        this.bg = this.add.tileSprite(400, 300, 800, 600, bgItem.id);
        this.bg.setDepth(-100);
        this.bg.setAlpha(0.15);
      }

      // ── Draw Minimalist Skyline Sky Backdrop ──
      this.skyGraphics = this.add.graphics().setDepth(-50);
      this.skyGraphics.fillStyle(0xf1f5f9, 1);
      this.skyGraphics.fillRect(0, 0, 800, 200);

      for (let y = 100; y <= 200; y += 2) {
        const opacity = (y - 100) / 100.0;
        this.skyGraphics.fillStyle(0xffffff, opacity);
        this.skyGraphics.fillRect(0, y, 800, 2);
      }

      this.skyGraphics.lineStyle(2, 0xcbd5e1, 0.45);
      this.skyGraphics.strokePoints([
        { x: 0, y: 200 },
        { x: 120, y: 165 },
        { x: 220, y: 190 },
        { x: 300, y: 150 },
        { x: 410, y: 200 },
        { x: 490, y: 200 },
        { x: 570, y: 155 },
        { x: 650, y: 180 },
        { x: 730, y: 140 },
        { x: 800, y: 200 }
      ]);

      // Perspective road graphics layer
      this.roadGraphics = this.add.graphics().setDepth(5);
      this.roadLines = [0.0, 0.2, 0.4, 0.6, 0.8];

      // Spawn canvas items in perspective
      this.canvasItems.forEach((item, idx) => {
        if (!item || item.type === 'Background' || item.type === 'Scenery' || item.type === 'LogicRule') return;
        const parsed = item.content ? (typeof item.content === 'string' ? JSON.parse(item.content) : item.content) : {};

        if (item.type === "Player") {
          this.player = this.physics.add.sprite(this.lanesX[this.currentLane], this.playerY, item.id);
          this.player.setDisplaySize(item.width || 60, item.height || 60);
          this.player.body.setAllowGravity(false);
          this.player.body.setSize((item.width || 60) * 0.7, (item.height || 60) * 0.7);
          this.player.engineLogic = parsed.logic || {};
          this.player.parsedPhysics = parsed.physics || {};
          this.player.aiConfig = parsed.ai || {};
          this.player.itemType = item.type;
          this.player.originalWidth = item.width || 60;
          this.player.originalHeight = item.height || 60;
          this.player.setDepth(100);

          const moveSpeed = Math.max(50, Number(this.player.parsedPhysics.speed) || 300);
          const speedMult = difficultyConfig?.speedMult ?? 1;
          this.baseScrollSpeed = Math.max(80, Math.min(650, Math.round(200 * (moveSpeed / 300) * speedMult)));
          this.scrollSpeed = this.baseScrollSpeed;
          this.maxScrollSpeed = Math.max(this.baseScrollSpeed + 180, Math.round(this.baseScrollSpeed * 2));
        } else {
          const sprite = this.physics.add.sprite(this.horizonX, this.horizonY, item.id);
          sprite.setDisplaySize(1, 1);
          sprite.body.setAllowGravity(false);
          sprite.originalWidth = item.width || 40;
          sprite.originalHeight = item.height || 40;
          sprite.engineLogic = parsed.logic || {};
          sprite.parsedPhysics = parsed.physics || {};
          sprite.aiConfig = parsed.ai || {};
          sprite.itemType = item.type;
          sprite.hitThisPass = false;

          // Map X placement to Left (0), Center (1), Right (2)
          let lane = 1;
          if (item.x < 300) lane = 0;
          else if (item.x > 500) lane = 2;

          sprite.lane = lane;
          // Stagger initial progress below the hit zone so items never ambush frame 1
          sprite.progress = (idx * 0.16) % 0.78;
          this.scrollingSprites.push(sprite);
        }
      });

      // Default player fallback
      if (!this.player) {
        this.player = this.physics.add.sprite(this.lanesX[this.currentLane], this.playerY, null);
        this.player.setDisplaySize(60, 60);
        this.player.body.setAllowGravity(false);
        this.player.itemType = "Player";
        this.player.originalWidth = 60;
        this.player.originalHeight = 60;
        this.player.engineLogic = {};
        this.player.parsedPhysics = {};
        this.player.aiConfig = {};
        this.player.setDepth(100);
      }

      // Keyboard Controls
      this.keys = {
        left: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
        right: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
        a: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        d: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
        up: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
        space: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
        w: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        down: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN),
        s: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
        reset: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R)
      };

      this.input.on('pointerdown', () => {
        this.sys.game.canvas.focus();
      });

      // UI
      this.scoreText = this.add.text(16, 16, 'SCORE: ' + this.globalCoins, {
        fontSize: '24px', fill: '#00ffff', fontStyle: 'bold', stroke: '#000000', strokeThickness: 4
      }).setScrollFactor(0).setDepth(200);

      this.add.text(16, 48, 'HP:', {
        fontSize: '20px', fill: '#f43f5e', fontStyle: 'bold', stroke: '#000000', strokeThickness: 4
      }).setScrollFactor(0).setDepth(200);

      this.healthBarBg = this.add.rectangle(60, 58, 200, 16, 0x333333).setOrigin(0, 0.5).setScrollFactor(0).setDepth(200);
      this.healthBarFill = this.add.rectangle(
        60, 58, 200 * (this.playerHealth / 100), 16,
        this.playerHealth <= 30 ? 0xef4444 : 0x06b6d4
      ).setOrigin(0, 0.5).setScrollFactor(0).setDepth(200);

      this.add.text(400, 14, `LEVEL ${this.currentSceneIndex + 1}`, {
        fontSize: '15px', fill: '#334155', fontStyle: 'bold'
      }).setOrigin(0.5, 0).setScrollFactor(0).setDepth(200);

      const restartHint = this.add.text(784, 16, '[ R ] RESTART', {
        fontSize: '12px', fill: '#334155', fontStyle: 'bold'
      }).setOrigin(1, 0).setScrollFactor(0).setDepth(200).setInteractive({ useHandCursor: true });
      restartHint.on('pointerdown', () => {
        this.scene.restart({
          currentSceneIndex: this.currentSceneIndex,
          globalCoins: 0,
          playerHealth: 100
        });
      });

      // Survival timer
      this.survivalTimer = this.time.addEvent({
        delay: 1000,
        callback: () => {
          if (!this.isGameOver) {
            this.globalCoins += 1;
            if (this.scoreText) this.scoreText.setText('SCORE: ' + this.globalCoins);
          }
        },
        loop: true
      });

      // Intro text
      const introText = this.add.text(400, 300, 'RUN!', {
        fontSize: '64px', fill: '#d946ef', fontStyle: 'bold', stroke: '#000000', strokeThickness: 6
      }).setOrigin(0.5).setDepth(300);
      this.tweens.add({
        targets: introText, alpha: 0, scale: 1.5, duration: 1500, onComplete: () => introText.destroy()
      });
    }

    getMatchingRules(sprite) {
      if (!this.player || !this.player.engineLogic) return [];
      const interactions = this.player.engineLogic.interactions;
      if (!Array.isArray(interactions)) {
        // Legacy fallback only when interactions array does not exist at all
        if (sprite.itemType === 'Coin') return [{ targetType: 'Coin', action: 'AddScore' }];
        if (sprite.itemType === 'Enemy') return [{ targetType: 'Enemy', action: 'TakeDamage' }];
        if (sprite.itemType === 'Spike') return [{ targetType: 'Spike', action: 'GameOver' }];
        return [];
      }
      const exact = interactions.filter(r =>
        r && (r.targetType === sprite.itemType || r.targetType === sprite.texture?.key)
      );
      return exact.length > 0 ? exact : interactions.filter(r => r && r.targetType === 'Any');
    }

    playRuleAudio(rule) {
      const audioKey = rule?.audio || rule?.value;
      if (!audioKey) return;
      try { this.sound.play(audioKey); } catch (e) {}
    }

    updateHealthHud() {
      const clamped = Math.max(0, Math.min(100, this.playerHealth ?? 100));
      if (this.healthBarFill) {
        this.healthBarFill.width = 200 * (clamped / 100);
        this.healthBarFill.setFillStyle(clamped <= 30 ? 0xef4444 : 0x06b6d4);
      }
    }

    recycleSprite(sprite) {
      if (!sprite) return;
      sprite.progress = 0.0;
      sprite.lane = Phaser.Math.Between(0, 2);
      sprite.hitThisPass = false;
    }

    slidePlayer() {
      const moveSpeed = Math.max(50, Number(this.player?.parsedPhysics?.speed) || 300);
      const slideDuration = Math.max(40, Math.min(260, Math.round(120 * (300 / moveSpeed))));
      this.tweens.killTweensOf(this.player);
      this.tweens.add({
        targets: this.player,
        x: this.lanesX[this.currentLane],
        duration: slideDuration,
        ease: 'Cubic.easeOut'
      });
    }

    triggerGameOver(labelText = 'CRITICAL CRASH', hidePlayer = false) {
      if (this.isGameOver) return;
      this.isGameOver = true;
      this.playerHealth = 0;
      this.updateHealthHud();
      if (this.survivalTimer) this.survivalTimer.destroy();

      if (this.player) {
        this.playParticle(this.player.x, this.player.y, 'pink');
        if (hidePlayer) this.player.setVisible(false);
        else this.player.setTint(0xff0000);
      }

      this.add.text(400, 300, labelText, {
        fontSize: '48px', fill: '#f43f5e', fontStyle: 'bold', stroke: '#ffffff', strokeThickness: 6
      }).setOrigin(0.5).setScrollFactor(0).setDepth(300);

      this.time.delayedCall(1500, () => {
        if (this.scene && this.sys) {
          this.scene.restart({
            currentSceneIndex: this.currentSceneIndex,
            globalCoins: 0,
            playerHealth: 100
          });
        }
      });
    }

    triggerNextScene() {
      if (this.isGameOver) return;
      this.isGameOver = true;
      if (this.survivalTimer) this.survivalTimer.destroy();

      const isFinalLevel = this.currentSceneIndex >= projectScenes.length - 1;
      const msg = isFinalLevel ? 'RUN COMPLETE!' : 'STAGE CLEAR!';
      this.playParticle(this.player.x, this.player.y, 'green');
      this.cameras.main.flash(350, 34, 211, 238, true);

      this.add.text(400, 290, msg, {
        fontSize: '48px', fill: isFinalLevel ? '#facc15' : '#22d3ee',
        fontStyle: 'bold', stroke: '#000000', strokeThickness: 6
      }).setOrigin(0.5).setScrollFactor(0).setDepth(300);

      this.time.delayedCall(1500, () => {
        if (isFinalLevel) {
          onExit();
        } else if (this.scene && this.sys) {
          this.scene.restart({
            currentSceneIndex: this.currentSceneIndex + 1,
            globalCoins: this.globalCoins,
            playerHealth: 100
          });
        }
      });
    }

    hitHazard(player, hazard, isInstant = false) {
      if (this.isGameOver) return;
      if (this.isInvulnerable && !isInstant) return;

      const rawDmg = hazard?.aiConfig?.damage ?? hazard?.parsedPhysics?.damage;
      const parsedDmg = rawDmg !== undefined && rawDmg !== null ? Number(rawDmg) : NaN;
      const baseDamage = Number.isFinite(parsedDmg) && parsedDmg >= 0 ? parsedDmg : 25;
      const dmgMult = difficultyConfig?.damageMult ?? 1;
      const scaledDamage = baseDamage === 0 ? 0 : Math.max(1, Math.round(baseDamage * dmgMult));
      const damage = isInstant ? 100 : scaledDamage;

      this.playerHealth = Math.max(0, this.playerHealth - damage);
      this.updateHealthHud();
      this.playParticle(player.x, player.y, 'cyan');

      const dmgText = this.add.text(player.x, player.y - 40, isInstant ? 'SYSTEM OVERLOAD' : `-${damage} HP`, {
        fontSize: '20px', fill: '#f43f5e', fontStyle: 'bold', stroke: '#000000', strokeThickness: 4
      }).setOrigin(0.5).setDepth(400);
      this.tweens.add({
        targets: dmgText, y: dmgText.y - 30, alpha: 0, duration: 600, onComplete: () => dmgText.destroy()
      });

      if (this.playerHealth <= 0) {
        this.triggerGameOver(isInstant ? 'GAME OVER' : 'CRITICAL CRASH', false);
      } else {
        this.isInvulnerable = true;
        this.tweens.add({
          targets: this.player,
          alpha: 0.3,
          yoyo: true,
          repeat: 4,
          duration: 120,
          onComplete: () => {
            this.isInvulnerable = false;
            if (this.player && this.player.active) this.player.alpha = 1;
          }
        });
      }
    }

    executeRulesList(rules, sprite) {
      if (!rules || rules.length === 0) return;

      const hazardActions = new Set(['TakeDamage', 'HitHazard', 'GameOver', 'DestroySelf', 'Bounce']);
      const isDodgedHazard = (action) => {
        if (!hazardActions.has(action)) return false;
        if (sprite.itemType === 'Spike' && this.player.y < this.playerY - 35) return true;
        if (sprite.itemType === 'Enemy' && this.isDucking) return true;
        return false;
      };

      for (const rule of rules) {
        if (this.isGameOver) return;
        const action = rule.action;
        if (isDodgedHazard(action)) continue;

        this.playRuleAudio(rule);

        switch (action) {
          case 'AddScore':
          case 'CollectCoin':
          case 'SparkleCollect': {
            const defaultPts = (action === 'CollectCoin' || action === 'SparkleCollect') ? 10 : 1;
            const points = rule.value !== undefined && !isNaN(Number(rule.value)) ? Number(rule.value) : defaultPts;
            this.globalCoins += points;
            if (this.scoreText) this.scoreText.setText('SCORE: ' + this.globalCoins);
            this.playParticle(sprite.x, sprite.y, action === 'SparkleCollect' ? 'green' : 'yellow');

            const pop = this.add.text(sprite.x, sprite.y - 25, `+${points}`, {
              fontSize: '18px', fill: '#facc15', fontStyle: 'bold', stroke: '#000000', strokeThickness: 3
            }).setOrigin(0.5).setDepth(500);
            this.tweens.add({
              targets: pop, y: pop.y - 30, alpha: 0, duration: 500, onComplete: () => pop.destroy()
            });
            this.recycleSprite(sprite);
            break;
          }

          case 'TakeDamage':
          case 'HitHazard':
            this.hitHazard(this.player, sprite, false);
            this.recycleSprite(sprite);
            break;

          case 'GameOver':
            this.hitHazard(this.player, sprite, true);
            this.recycleSprite(sprite);
            return;

          case 'NextScene':
            this.recycleSprite(sprite);
            this.triggerNextScene();
            return;

          case 'DestroySelf':
            this.recycleSprite(sprite);
            this.triggerGameOver('GAME OVER', true);
            return;

          case 'Bounce': {
            const jumpForce = Number(this.player?.parsedPhysics?.jumpForce) || 650;
            this.playerVy = -Math.max(420, Math.round(jumpForce * 0.78));
            this.isJumping = true;
            this.isDucking = false;
            this.jumpCount = 1;
            this.playParticle(this.player.x, this.player.y + 15, 'cyan');
            this.recycleSprite(sprite);
            break;
          }

          case 'Grow':
            this.playerScaleMult = Math.min(2.2, this.playerScaleMult * 1.25);
            this.player.setDisplaySize(
              this.player.originalWidth * this.playerScaleMult,
              this.player.originalHeight * (this.isDucking ? 0.5 : 1) * this.playerScaleMult
            );
            this.playParticle(this.player.x, this.player.y, 'green');
            this.recycleSprite(sprite);
            break;

          case 'Explode':
          case 'DestroyTarget':
            this.playParticle(sprite.x, sprite.y, action === 'Explode' ? 'pink' : 'white');
            if (action === 'Explode') this.cameras.main.shake(120, 0.008);
            this.recycleSprite(sprite);
            break;

          case 'SpeedBoost':
            this.speedBoostMultiplier = 1.55;
            if (this.speedBoostTimer) this.speedBoostTimer.remove(false);
            this.speedBoostTimer = this.time.delayedCall(3000, () => {
              this.speedBoostMultiplier = 1;
            });
            this.playParticle(this.player.x, this.player.y, 'cyan');
            this.recycleSprite(sprite);
            break;

          case 'ReverseGravity':
            this.reverseControls = !this.reverseControls;
            this.playParticle(this.player.x, this.player.y, 'pink');
            this.recycleSprite(sprite);
            break;

          case 'PlaySound':
          default:
            break;
        }
      }
    }

    drawRoad(delta, effectiveSpeed) {
      this.roadGraphics.clear();

      this.roadGraphics.fillStyle(0x0f172a, 0.95);
      this.roadGraphics.fillPoints([
        { x: 385, y: 200 },
        { x: 415, y: 200 },
        { x: 750, y: 600 },
        { x: 50, y: 600 }
      ]);

      this.roadGraphics.lineStyle(6, 0xf1f5f9, 0.9);
      this.roadGraphics.strokeLineShape(new Phaser.Geom.Line(385, 200, 50, 600));
      this.roadGraphics.strokeLineShape(new Phaser.Geom.Line(415, 200, 750, 600));

      this.roadGraphics.lineStyle(3, 0x94a3b8, 0.7);
      this.roadGraphics.strokeLineShape(new Phaser.Geom.Line(380, 200, -10, 600));
      this.roadGraphics.strokeLineShape(new Phaser.Geom.Line(420, 200, 810, 600));

      this.roadGraphics.lineStyle(2.5, 0x475569, 0.55);
      this.roadGraphics.strokeLineShape(new Phaser.Geom.Line(395, 200, 283, 600));
      this.roadGraphics.strokeLineShape(new Phaser.Geom.Line(405, 200, 517, 600));

      this.roadGraphics.fillStyle(0xffffff, 0.06);
      this.roadGraphics.fillPoints([
        { x: 385 + (50 - 385) * Math.pow(0.84, 2.2), y: 200 + 340 * Math.pow(0.84, 2.2) },
        { x: 415 + (750 - 415) * Math.pow(0.84, 2.2), y: 200 + 340 * Math.pow(0.84, 2.2) },
        { x: 415 + (750 - 415) * Math.pow(0.98, 2.2), y: 200 + 340 * Math.pow(0.98, 2.2) },
        { x: 385 + (50 - 385) * Math.pow(0.98, 2.2), y: 200 + 340 * Math.pow(0.98, 2.2) }
      ]);

      const playT = Math.pow(0.92, 2.2);
      const playLeftX = 385 + (50 - 385) * playT;
      const playRightX = 415 + (750 - 415) * playT;
      this.roadGraphics.lineStyle(3, 0x0ea5e9, 0.85);
      this.roadGraphics.strokeLineShape(new Phaser.Geom.Line(playLeftX, 485, playRightX, 485));

      this.roadGraphics.fillStyle(0xf1f5f9, 0.95);
      this.roadGraphics.fillCircle(this.lanesX[0], 485, 9);
      this.roadGraphics.fillCircle(this.lanesX[1], 485, 9);
      this.roadGraphics.fillCircle(this.lanesX[2], 485, 9);

      this.roadGraphics.fillStyle(0x0ea5e9, 0.9);
      this.roadGraphics.fillCircle(this.lanesX[0], 485, 4);
      this.roadGraphics.fillCircle(this.lanesX[1], 485, 4);
      this.roadGraphics.fillCircle(this.lanesX[2], 485, 4);

      this.roadGraphics.lineStyle(3, 0xf1f5f9, 0.7);
      for (let i = 0; i < this.roadLines.length; i++) {
        this.roadLines[i] = (this.roadLines[i] + effectiveSpeed * 0.00004 * (delta / 16)) % 1.0;
        const lineT = Math.pow(this.roadLines[i], 2.8);
        const lineY = 200 + 400 * lineT;
        const lineLeftX = 385 + (50 - 385) * lineT;
        const lineRightX = 415 + (750 - 415) * lineT;
        this.roadGraphics.strokeLineShape(new Phaser.Geom.Line(lineLeftX, lineY, lineRightX, lineY));
      }
    }

    updateProjectiles(dt) {
      if (!this.projectiles || this.projectiles.length === 0) return;

      const remaining = [];
      for (const proj of this.projectiles) {
        if (!proj.sprite || !proj.sprite.active) continue;
        proj.progress -= 1.35 * dt;

        if (proj.progress <= 0.03) {
          proj.sprite.destroy();
          continue;
        }

        const projT = Math.pow(proj.progress, 2.2);
        const finalX = 400 + (this.lanesX[proj.lane] - 400) * projT;
        const finalY = 200 + 340 * projT;
        proj.sprite.setPosition(finalX, finalY);
        proj.sprite.setScale(Math.max(0.2, 0.35 + 0.65 * projT));
        proj.sprite.setDepth(Math.floor(finalY) + 10);

        const targetHit = this.scrollingSprites.find(spr =>
          spr.lane === proj.lane &&
          spr.itemType !== 'Coin' &&
          spr.itemType !== 'Portal' &&
          Math.abs(spr.progress - proj.progress) < 0.08
        );

        if (targetHit) {
          this.playParticle(targetHit.x, targetHit.y, 'pink');
          this.recycleSprite(targetHit);
          this.globalCoins += 1;
          if (this.scoreText) this.scoreText.setText('SCORE: ' + this.globalCoins);
          proj.sprite.destroy();
        } else {
          remaining.push(proj);
        }
      }
      this.projectiles = remaining;
    }

    update(time, delta) {
      if (this.isGameOver || !this.player) return;

      if (this.keys.reset && Phaser.Input.Keyboard.JustDown(this.keys.reset)) {
        this.scene.restart({
          currentSceneIndex: this.currentSceneIndex,
          globalCoins: 0,
          playerHealth: 100
        });
        return;
      }

      const dt = Math.min(delta || 16.67, 50) / 1000;
      const physProps = this.player.parsedPhysics || {};
      const rawLogic = this.player.engineLogic || {};
      const rawInputs = rawLogic.inputs || {};
      const hasInputs = Object.keys(rawInputs).length > 0;

      const inputMap = hasInputs ? rawInputs : {
        ArrowLeft: 'MoveLeft',
        ArrowRight: 'MoveRight',
        ArrowUp: 'Jump',
        ArrowDown: 'MoveDown',
        Space: 'Jump'
      };

      const bindings = [
        [inputMap['ArrowLeft'], this.keys.left, this.keys.a, rawInputs['KeyA']],
        [inputMap['ArrowRight'], this.keys.right, this.keys.d, rawInputs['KeyD']],
        [inputMap['ArrowUp'], this.keys.up, this.keys.w, rawInputs['KeyW']],
        [inputMap['ArrowDown'], this.keys.down, this.keys.s, rawInputs['KeyS']],
        [inputMap['Space'], this.keys.space, null, null]
      ];

      const justPressedAction = (targetAction) => bindings.some(([act, primary, alt, altAct]) => {
        const altAction = altAct || act;
        return (
          (act === targetAction && primary && Phaser.Input.Keyboard.JustDown(primary)) ||
          (altAction === targetAction && alt && Phaser.Input.Keyboard.JustDown(alt))
        );
      });

      const heldAction = (targetAction) => bindings.some(([act, primary, alt, altAct]) => {
        const altAction = altAct || act;
        return (
          (act === targetAction && primary && primary.isDown) ||
          (altAction === targetAction && alt && alt.isDown)
        );
      });

      // Accelerate overall scroll speed gradually (scaled by player Move Speed)
      this.scrollSpeed = Math.min(this.maxScrollSpeed, this.scrollSpeed + 0.003 * delta);
      const effectiveSpeed = this.scrollSpeed * this.speedBoostMultiplier;

      if (this.bg) {
        this.bg.tilePositionX += (effectiveSpeed * 0.05) * dt;
      }

      // ── Lane Switching (MoveLeft / MoveRight) ──
      let laneDelta = 0;
      if (justPressedAction('MoveLeft')) laneDelta -= 1;
      if (justPressedAction('MoveRight')) laneDelta += 1;
      if (this.reverseControls) laneDelta = -laneDelta;

      if (laneDelta !== 0) {
        const nextLane = Math.max(0, Math.min(2, this.currentLane + laneDelta));
        if (nextLane !== this.currentLane) {
          this.currentLane = nextLane;
          this.slidePlayer();
        }
      }

      // ── Vertical Physics: Gravity, Jump Force, Air Double Jump, Duck & Float ──
      const hasGravity = physProps.gravity !== false;
      const allowDoubleJump = Boolean(physProps.doubleJump);
      const jumpForce = Math.max(200, Number(physProps.jumpForce) || 650);
      const moveSpeed = Math.max(50, Number(physProps.speed) || 300);
      const bounceFactor = Number(physProps.bounce) || 0;
      const collideBounds = physProps.collideWorldBounds !== false;
      const gravityY = hasGravity ? 1600 : 420;

      const isOnGround = this.player.y >= this.playerY - 1 && this.playerVy >= 0;
      if (isOnGround) {
        this.player.y = this.playerY;
        this.isJumping = false;
        this.jumpCount = 0;
      }

      if (justPressedAction('Jump')) {
        if (isOnGround) {
          this.playerVy = -jumpForce;
          this.isJumping = true;
          this.isDucking = false;
          this.jumpCount = 1;
        } else if (allowDoubleJump && this.jumpCount < 2) {
          this.playerVy = -jumpForce;
          this.isJumping = true;
          this.isDucking = false;
          this.jumpCount = 2;
          this.playParticle(this.player.x, this.player.y + 20, 'yellow');
        }
      }

      if (heldAction('MoveUp')) {
        this.playerVy = -Math.min(550, Math.max(240, Math.round(moveSpeed * 1.1)));
        this.isJumping = true;
        this.isDucking = false;
      }

      const duckHeld = heldAction('MoveDown') || heldAction('Duck');
      if (duckHeld && isOnGround && !this.isJumping) {
        this.isDucking = true;
        this.player.setDisplaySize(
          this.player.originalWidth * this.playerScaleMult,
          this.player.originalHeight * 0.5 * this.playerScaleMult
        );
      } else if (duckHeld && this.isJumping) {
        this.isDucking = false;
        this.playerVy = Math.max(this.playerVy, hasGravity ? 520 : moveSpeed);
        this.player.setDisplaySize(
          this.player.originalWidth * this.playerScaleMult,
          this.player.originalHeight * this.playerScaleMult
        );
      } else if (this.isDucking) {
        this.isDucking = false;
        this.player.setDisplaySize(
          this.player.originalWidth * this.playerScaleMult,
          this.player.originalHeight * this.playerScaleMult
        );
      }

      if (this.player.y < this.playerY || this.playerVy < 0) {
        const prevVy = this.playerVy;
        this.playerVy += gravityY * dt;
        this.player.y += this.playerVy * dt;

        if (collideBounds && this.player.y < 55) {
          this.player.y = 55;
          if (this.playerVy < 0) this.playerVy = 0;
        }

        if (this.player.y >= this.playerY) {
          this.player.y = this.playerY;
          if (bounceFactor > 0.1 && prevVy > 180) {
            this.playerVy = -Math.round(prevVy * Math.min(0.9, bounceFactor));
            this.isJumping = true;
          } else {
            this.playerVy = 0;
            this.isJumping = false;
            this.jumpCount = 0;
          }
        } else {
          this.isJumping = true;
        }
      }

      // ── Shoot Input ──
      if (justPressedAction('Shoot') && time - this.lastShootTime > 280) {
        this.lastShootTime = time;
        const projSprite = this.add.image(this.lanesX[this.currentLane], this.player.y - 10, 'runner_projectile').setDepth(200);
        this.projectiles.push({ sprite: projSprite, lane: this.currentLane, progress: 0.88 });
      }

      this.drawRoad(delta, effectiveSpeed);
      this.updateProjectiles(dt);

      // ── Scroll, Project & Resolve Interaction Matrix ──
      this.scrollingSprites.forEach(sprite => {
        sprite.progress += (effectiveSpeed * 0.00003) * (delta / 16);

        if (sprite.progress >= 1.05) {
          this.recycleSprite(sprite);
        } else if (sprite.progress < 0.85) {
          sprite.hitThisPass = false;
        }

        const projT = Math.pow(sprite.progress, 2.2);
        const finalY = 200 + 340 * projT;
        const finalLaneX = this.lanesX[sprite.lane];
        const finalX = 400 + (finalLaneX - 400) * projT;

        sprite.x = finalX;
        sprite.y = finalY;

        const projScale = 0.05 + 0.95 * projT;
        sprite.setDisplaySize(sprite.originalWidth * projScale, sprite.originalHeight * projScale);
        sprite.setDepth(Math.floor(finalY));

        if (sprite.progress >= 0.85 && sprite.progress <= 0.98 && sprite.lane === this.currentLane && !sprite.hitThisPass) {
          sprite.hitThisPass = true;
          const rules = this.getMatchingRules(sprite);
          if (rules.length > 0) {
            this.executeRulesList(rules, sprite);
          } else if (sprite.itemType === 'Enemy' || sprite.itemType === 'Spike' || Number(sprite.aiConfig?.damage) > 0) {
            const isDodged = (sprite.itemType === 'Spike' && this.player.y < this.playerY - 35) ||
              (sprite.itemType === 'Enemy' && this.isDucking);
            if (!isDodged) {
              this.hitHazard(this.player, sprite, false);
            }
            this.recycleSprite(sprite);
          }
        }
      });
    }
  };
};
