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

export const createRunnerScene = (projectScenes, allComponents, audioAssets, onExit) => {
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
      this.scrollSpeed = 200; // Speed of the road and oncoming obstacles

      this.sceneData = projectScenes[this.currentSceneIndex];
      this.canvasItems = allComponents[this.sceneData.id] || [];

      // 3-lane layout configurations (x coordinates at player depth)
      this.lanesX = [200, 400, 600]; // Left, Center, Right
      this.currentLane = 1; // Start in Center lane
      
      // vanishing point (horizon coordinates)
      this.horizonX = 400;
      this.horizonY = 200;
      this.playerY = 485;

      this.isJumping = false;
      this.isDucking = false;
    }

    preload() {
      // Preload textures
      this.canvasItems.forEach(item => {
        const parsed = item.content ? JSON.parse(item.content) : {};
        if (parsed.image_url) {
          if (parsed.image_url.startsWith('data:image/svg+xml')) {
            const blobUrl = getSvgBlobUrl(parsed.image_url);
            this.load.svg(item.id, blobUrl, { width: item.width, height: item.height });
          } else {
            this.load.image(item.id, parsed.image_url);
          }
        }
      });

      // Preload interactions audio
      this.canvasItems.forEach(item => {
        const parsed = item.content ? JSON.parse(item.content) : {};
        const logic = parsed.logic || {};
        const interactions = logic.interactions || [];
        interactions.forEach(rule => {
          if (rule.audio) {
            const audioObj = audioAssets.find(a => a.id.toString() === rule.audio.toString());
            if (audioObj && audioObj.url) {
              const cacheBustUrl = audioObj.url + (audioObj.url.includes('?') ? '&' : '?') + 'cb=' + Date.now();
              this.load.audio(rule.audio, cacheBustUrl);
            }
          }
        });
      });
    }

    create() {
      this.isGameOver = false;
      this.scrollingSprites = [];

      // Generate particles
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      g.fillStyle(0xd946ef, 1); g.fillRect(0, 0, 6, 6); g.generateTexture('runner_particle_pink', 6, 6);
      g.clear(); g.fillStyle(0x06b6d4, 1); g.fillRect(0, 0, 6, 6); g.generateTexture('runner_particle_cyan', 6, 6);
      g.clear(); g.fillStyle(0xfacc15, 1); g.fillRect(0, 0, 6, 6); g.generateTexture('runner_particle_yellow', 6, 6);
      g.destroy();

      this.playParticle = (x, y, color = 'pink') => {
        const tex = color === 'pink' ? 'runner_particle_pink' : color === 'cyan' ? 'runner_particle_cyan' : 'runner_particle_yellow';
        const emitter = this.add.particles(x, y, tex, {
          speed: { min: -150, max: 150 },
          scale: { start: 1.5, end: 0 },
          lifespan: 600,
          quantity: 16,
          emitting: false
        }).setDepth(500);
        emitter.explode();
        this.time.delayedCall(800, () => emitter.destroy());
      };

      // ── Handle Background Grid ──
      const bgItem = this.canvasItems.find(i => i.type === "Background");
      if (bgItem) {
        this.bg = this.add.tileSprite(400, 300, 800, 600, bgItem.id);
        this.bg.setDepth(-100);
        this.bg.setAlpha(0.15); // Cosmic backdrop transparency
      }

      // ── Draw Minimalist Skyline Sky Backdrop ──
      this.skyGraphics = this.add.graphics().setDepth(-50);
      // Clean white/grey minimalist horizon sky
      this.skyGraphics.fillStyle(0xf1f5f9, 1);
      this.skyGraphics.fillRect(0, 0, 800, 200);

      // Horizon mist simulation (horizontal lines with gradient opacity)
      for (let y = 100; y <= 200; y += 2) {
        let opacity = (y - 100) / 100.0;
        this.skyGraphics.fillStyle(0xffffff, opacity);
        this.skyGraphics.fillRect(0, y, 800, 2);
      }

      // Distant mountains in faint grey silhouette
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

      // Draw perspective road graphics layer
      this.roadGraphics = this.add.graphics().setDepth(5);
      // Perspective line speed values (progress offsets)
      this.roadLines = [0.0, 0.2, 0.4, 0.6, 0.8];

      // Spawn canvas items in perspective
      this.canvasItems.forEach((item, idx) => {
        const parsed = item.content ? JSON.parse(item.content) : {};

        if (item.type === "Player") {
          this.player = this.physics.add.sprite(this.lanesX[this.currentLane], this.playerY, item.id);
          this.player.setDisplaySize(item.width, item.height);
          this.player.body.setAllowGravity(false);
          this.player.body.setSize(item.width * 0.7, item.height * 0.7);
          this.player.engineLogic = parsed.logic || {};
          this.player.itemType = item.type;
          this.player.originalWidth = item.width;
          this.player.originalHeight = item.height;
          this.player.setDepth(100);
        }
        else if (item.type === "Platform" || item.type === "Coin" || item.type === "Spike" || item.type === "Enemy") {
          const sprite = this.physics.add.sprite(this.horizonX, this.horizonY, item.id);
          sprite.setDisplaySize(1, 1); // Starts tiny at horizon
          sprite.body.setAllowGravity(false);
          sprite.originalWidth = item.width;
          sprite.originalHeight = item.height;
          sprite.engineLogic = parsed.logic || {};
          sprite.itemType = item.type;

          // Map X placement to one of the 3 lanes (Left < 300, Center 300-500, Right > 500)
          let lane = 1;
          if (item.x < 300) lane = 0;
          else if (item.x > 500) lane = 2;

          sprite.lane = lane;
          // Stagger starting progress along the horizon to spacing them out
          sprite.progress = (idx * 0.18) % 1.0;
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
        this.player.setDepth(100);
      }

      // Keyboard Controls for switching lanes
      this.keys = {
        left: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
        right: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
        a: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        d: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
        up: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
        space: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
        w: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        down: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN),
        s: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S)
      };

      // Set focus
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
      this.healthBarFill = this.add.rectangle(60, 58, 200 * (this.playerHealth / 100), 16, 0x06b6d4).setOrigin(0, 0.5).setScrollFactor(0).setDepth(200);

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

    getMatchingRule(sprite) {
      if (!this.player || !this.player.engineLogic) return null;
      const interactions = this.player.engineLogic.interactions || [];
      return interactions.find(r => 
        r.targetType === sprite.itemType || 
        r.targetType === sprite.texture.key
      );
    }

    slidePlayer() {
      // Smoothly slide the player to the selected lane's X coordinate
      this.tweens.add({
        targets: this.player,
        x: this.lanesX[this.currentLane],
        duration: 120,
        ease: 'Cubic.easeOut'
      });
    }

    hitHazard(player, hazard, isInstant = false) {
      if (this.isGameOver || this.isInvulnerable) return;

      const damage = isInstant ? 100 : 35;
      this.playerHealth -= damage;
      if (this.playerHealth < 0) this.playerHealth = 0;
      this.healthBarFill.width = 200 * (this.playerHealth / 100);

      this.playParticle(player.x, player.y, 'cyan');

      // Pop damage label
      const dmgText = this.add.text(player.x, player.y - 40, isInstant ? 'SYSTEM OVERLOAD' : '-35 HP', {
        fontSize: '20px', fill: '#f43f5e', fontStyle: 'bold', stroke: '#000000', strokeThickness: 4
      }).setOrigin(0.5).setDepth(400);
      this.tweens.add({
        targets: dmgText, y: dmgText.y - 30, alpha: 0, duration: 600, onComplete: () => dmgText.destroy()
      });

      // Play audio mapped in rules
      if (hazard) {
        const rule = this.getMatchingRule(hazard);
        if (rule && rule.audio) {
          try { this.sound.play(rule.audio); } catch(e) {}
        }
      }

      if (this.playerHealth <= 0) {
        this.isGameOver = true;
        this.player.setTint(0xff0000);
        if (this.survivalTimer) this.survivalTimer.destroy();

        const overText = this.add.text(400, 300, 'CRITICAL CRASH', {
          fontSize: '48px', fill: '#f43f5e', fontStyle: 'bold', stroke: '#ffffff', strokeThickness: 6
        }).setOrigin(0.5).setScrollFactor(0).setDepth(300);

        this.time.delayedCall(1500, () => {
          if (this.scene && this.sys) {
            this.scene.restart({
              globalCoins: 0,
              playerHealth: 100
            });
          }
        });
      } else {
        this.isInvulnerable = true;
        this.tweens.add({
          targets: this.player,
          alpha: 0.3,
          yoyo: true,
          repeat: 4,
          duration: 150,
          onComplete: () => {
            this.isInvulnerable = false;
            this.player.alpha = 1;
          }
        });
      }
    }

    update(time, delta) {
      if (this.isGameOver) return;

      // Accelerate overall scroll speed slightly over time (reaches max speed in ~70 seconds)
      this.scrollSpeed = Math.min(400, this.scrollSpeed + 0.003 * delta);

      // ── Background Parallax scrolling ──
      if (this.bg) {
        this.bg.tilePositionX += (this.scrollSpeed * 0.05) * (delta / 1000);
      }

      // ── Process Input Lane Switching ──
      const rawLogic = (this.player && this.player.engineLogic) || {};
      const logic = { ...rawLogic, ...(rawLogic.inputs || {}) };
      const hasInputs = rawLogic.inputs && Object.keys(rawLogic.inputs).length > 0;

      const canMoveLeft = hasInputs ? (logic['ArrowLeft'] === 'MoveLeft' || logic['KeyA'] === 'MoveLeft') : true;
      const canMoveRight = hasInputs ? (logic['ArrowRight'] === 'MoveRight' || logic['KeyD'] === 'MoveRight') : true;

      const leftPressed = canMoveLeft && (Phaser.Input.Keyboard.JustDown(this.keys.left) || Phaser.Input.Keyboard.JustDown(this.keys.a));
      const rightPressed = canMoveRight && (Phaser.Input.Keyboard.JustDown(this.keys.right) || Phaser.Input.Keyboard.JustDown(this.keys.d));
      const jumpPressed = Phaser.Input.Keyboard.JustDown(this.keys.up) || Phaser.Input.Keyboard.JustDown(this.keys.space) || Phaser.Input.Keyboard.JustDown(this.keys.w);
      const duckPressed = this.keys.down.isDown || this.keys.s.isDown;

      if (leftPressed && this.currentLane > 0) {
        this.currentLane--;
        this.slidePlayer();
      } else if (rightPressed && this.currentLane < 2) {
        this.currentLane++;
        this.slidePlayer();
      }

      // ── Process Jump Action ──
      if (jumpPressed && !this.isJumping && !this.isDucking) {
        this.isJumping = true;
        this.tweens.add({
          targets: this.player,
          y: this.playerY - 140, // Height of jump
          duration: 320,
          yoyo: true,
          ease: 'Cubic.easeOut',
          onComplete: () => {
            this.isJumping = false;
            this.player.y = this.playerY;
          }
        });
      }

      // ── Process Duck Action ──
      if (duckPressed && !this.isJumping) {
        this.isDucking = true;
        this.player.setDisplaySize(this.player.originalWidth, this.player.originalHeight * 0.5);
      } else if (this.isDucking) {
        this.isDucking = false;
        this.player.setDisplaySize(this.player.originalWidth, this.player.originalHeight);
      }

      // ── Render Pseudo-3D Perspective Road & Lines ──
      this.roadGraphics.clear();
      
      // Draw road polygon as a clean grey perspective trapezoid
      this.roadGraphics.fillStyle(0x0f172a, 0.95); // Deep slate-grey road fill
      this.roadGraphics.fillPoints([
        { x: 385, y: 200 },
        { x: 415, y: 200 },
        { x: 750, y: 600 },
        { x: 50, y: 600 }
      ]);
      
      // Draw thick 3D white guide rails on the left and right edges
      this.roadGraphics.lineStyle(6, 0xf1f5f9, 0.9); // White inner rail
      this.roadGraphics.strokeLineShape(new Phaser.Geom.Line(385, 200, 50, 600));
      this.roadGraphics.strokeLineShape(new Phaser.Geom.Line(415, 200, 750, 600));
      
      this.roadGraphics.lineStyle(3, 0x94a3b8, 0.7); // Slate-grey outer rail depth line
      this.roadGraphics.strokeLineShape(new Phaser.Geom.Line(380, 200, -10, 600));
      this.roadGraphics.strokeLineShape(new Phaser.Geom.Line(420, 200, 810, 600));

      // Draw interior lane borders dividing the 3 lanes (faint slate lines)
      this.roadGraphics.lineStyle(2.5, 0x475569, 0.55); // Slate divider lines
      this.roadGraphics.strokeLineShape(new Phaser.Geom.Line(395, 200, 283, 600));
      this.roadGraphics.strokeLineShape(new Phaser.Geom.Line(405, 200, 517, 600));

      // ── Draw Glowing Hit Zone Band & Lane Alignment Targets ──
      // Subtle transparent white highlight area
      this.roadGraphics.fillStyle(0xffffff, 0.06);
      this.roadGraphics.fillPoints([
        { x: 385 + (50 - 385) * Math.pow(0.84, 2.2), y: 200 + 340 * Math.pow(0.84, 2.2) },
        { x: 415 + (750 - 415) * Math.pow(0.84, 2.2), y: 200 + 340 * Math.pow(0.84, 2.2) },
        { x: 415 + (750 - 415) * Math.pow(0.98, 2.2), y: 200 + 340 * Math.pow(0.98, 2.2) },
        { x: 385 + (50 - 385) * Math.pow(0.98, 2.2), y: 200 + 340 * Math.pow(0.98, 2.2) }
      ]);

      // Cyan target threshold line for timing cues
      let playT = Math.pow(0.92, 2.2);
      let playLeftX = 385 + (50 - 385) * playT;
      let playRightX = 415 + (750 - 415) * playT;
      this.roadGraphics.lineStyle(3, 0x0ea5e9, 0.85); // Glowing cyan threshold
      this.roadGraphics.strokeLineShape(new Phaser.Geom.Line(playLeftX, 485, playRightX, 485));

      // Target rings on the road
      this.roadGraphics.fillStyle(0xf1f5f9, 0.95);
      this.roadGraphics.fillCircle(this.lanesX[0], 485, 9);
      this.roadGraphics.fillCircle(this.lanesX[1], 485, 9);
      this.roadGraphics.fillCircle(this.lanesX[2], 485, 9);

      this.roadGraphics.fillStyle(0x0ea5e9, 0.9); // Cyan core
      this.roadGraphics.fillCircle(this.lanesX[0], 485, 4);
      this.roadGraphics.fillCircle(this.lanesX[1], 485, 4);
      this.roadGraphics.fillCircle(this.lanesX[2], 485, 4);

      // Draw horizontal perspective speed lines on the road
      this.roadGraphics.lineStyle(3, 0xf1f5f9, 0.7); // Light segment lines for checkerboard feel
      for (let i = 0; i < this.roadLines.length; i++) {
        // Scroll each speed line forward (optimized for normal speed)
        this.roadLines[i] = (this.roadLines[i] + this.scrollSpeed * 0.00004 * (delta / 16)) % 1.0;
        
        // non-linear projection progress for depth perspective spacing
        let lineT = Math.pow(this.roadLines[i], 2.8);
        let lineY = 200 + 400 * lineT;
        
        // Dynamic line width matching the trapezoid scale
        let lineLeftX = 385 + (50 - 385) * lineT;
        let lineRightX = 415 + (750 - 415) * lineT;
        
        // Draw the speed line
        this.roadGraphics.strokeLineShape(new Phaser.Geom.Line(lineLeftX, lineY, lineRightX, lineY));
      }

      // ── Scroll and Project Obstacles and Items ──
      this.scrollingSprites.forEach(sprite => {
        // Increment progress from horizon (0) to bottom (1) (optimized for normal speed)
        sprite.progress += (this.scrollSpeed * 0.00003) * (delta / 16);

        // If it flies past the bottom of the screen, recycle it
        if (sprite.progress >= 1.05) {
          sprite.progress = 0.0;
          sprite.lane = Phaser.Math.Between(0, 2); // Randomize lane on recycle
        }

        // Calculate perspective coordinates
        let projT = Math.pow(sprite.progress, 2.2); // Acceleration ease
        let finalY = 200 + 340 * projT;
        
        // Horizontal projection based on its assigned lane
        let finalLaneX = this.lanesX[sprite.lane];
        let finalX = 400 + (finalLaneX - 400) * projT;

        // Apply scale, depth sorting, and positions
        sprite.x = finalX;
        sprite.y = finalY;
        
        let projScale = 0.05 + 0.95 * projT;
        sprite.setDisplaySize(sprite.originalWidth * projScale, sprite.originalHeight * projScale);
        sprite.setDepth(Math.floor(finalY));

        // ── Depth Collision Checking (at the Player line) ──
        if (sprite.progress >= 0.85 && sprite.progress <= 0.98) {
          // Check lane match
          if (sprite.lane === this.currentLane) {
            
            // Find logic builder rule matched to this target
            const rule = this.getMatchingRule(sprite);
            
            // Determine action (rule-defined takes priority, falls back to default)
            let action = rule ? rule.action : null;
            if (!action) {
              if (sprite.itemType === 'Coin') action = 'CollectCoin';
              else if (sprite.itemType === 'Spike') action = 'HitHazard';
              else if (sprite.itemType === 'Enemy') action = 'HitHazard';
            }

            if (action === 'CollectCoin' || action === 'AddScore') {
              const points = (rule && rule.value !== undefined) ? Number(rule.value) : (sprite.itemType === 'Coin' ? 10 : 1);
              this.globalCoins += points;
              if (this.scoreText) this.scoreText.setText('SCORE: ' + this.globalCoins);
              this.playParticle(sprite.x, sprite.y, 'yellow');

              // Float popup score label
              const pop = this.add.text(sprite.x, sprite.y - 25, `+${points}`, {
                fontSize: '18px', fill: '#facc15', fontStyle: 'bold', stroke: '#000000', strokeThickness: 3
              }).setDepth(500);
              this.tweens.add({
                targets: pop, y: pop.y - 30, alpha: 0, duration: 500, onComplete: () => pop.destroy()
              });

              // Trigger interaction audio
              if (rule && rule.audio) {
                try { this.sound.play(rule.audio); } catch(e) {}
              }

              // Recycle immediately
              sprite.progress = 0.0;
              sprite.lane = Phaser.Math.Between(0, 2);
            }
            else if (action === 'HitHazard' || action === 'GameOver') {
              // Check for jump/duck dodge condition
              let isDodged = false;
              if (sprite.itemType === 'Spike' && this.isJumping) {
                isDodged = true;
              }
              if (sprite.itemType === 'Enemy' && this.isDucking) {
                isDodged = true;
              }

              if (!isDodged) {
                const isInstant = action === 'GameOver';
                this.hitHazard(this.player, sprite, isInstant);
              }

              // Recycle item
              sprite.progress = 0.0;
              sprite.lane = Phaser.Math.Between(0, 2);
            }
            else if (sprite.itemType === 'Platform') {
              // Support custom platform collision interactions if set
              if (rule) {
                const isInstant = rule.action === 'GameOver';
                this.hitHazard(this.player, sprite, isInstant);
                sprite.progress = 0.0;
                sprite.lane = Phaser.Math.Between(0, 2);
              }
            }
          }
        }
      });
    }
  };
};
