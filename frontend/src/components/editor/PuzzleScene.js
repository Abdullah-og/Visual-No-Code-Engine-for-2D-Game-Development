// ================================================
// PUZZLE SCENE — Grid-Based Block Puzzle (Sokoban)
// ================================================
// A dedicated Phaser scene for puzzle template logic.
// Completely separate from the platformer MainScene.
// Uses grid-based movement, block pushing, and
// switch/pressure plate win conditions.
// ================================================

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
    console.error("Failed to parse SVG Data URI", e);
    return dataUri;
  }
};

/**
 * Factory function that creates a PuzzleScene class with access
 * to the project data via closure (same pattern as MainScene in GameRunner).
 */
export const createPuzzleScene = (projectScenes, allComponents, audioAssets, onExit, difficultyConfig = { id: 'normal', speedMult: 1, damageMult: 1 }) => {

  class PuzzleScene extends Phaser.Scene {
    constructor() {
      super({ key: 'PuzzleScene' });
    }

    updateTextSafe(textObj, newText) {
      if (textObj && textObj.context) {
        try {
          textObj.setText(newText);
        } catch (e) {
          console.warn("Failed to set text safely:", e);
        }
      }
    }

    // ── INIT ──────────────────────────────────────────
    init(data) {
      this.currentSceneIndex = data.currentSceneIndex || 0;
      this.totalMoves = data.totalMoves || 0;
      this.score = data.score || 0;
      this.playerHealth = data.playerHealth !== undefined ? data.playerHealth : 100;
      this.isInvulnerable = false;
      this.CELL_SIZE = 80;
      this.COLS = 10;   // 800 / 80
      this.ROWS = 8;    // ceil(600 / 80) — rows 0-6 fully visible, row 7 partial
      this.isMoving = false;
      this.isGameOver = false;
      this.baseMoveDuration = 140;
      this.moveDuration = 140;
      this.reverseControls = false;

      // Fetch current scene data
      this.sceneData = projectScenes[this.currentSceneIndex];
      this.canvasItems = allComponents[this.sceneData.id] || [];

      // Extract custom interactions & speed from the PuzzlePlayer component
      this.logicRules = [{ targetType: 'PuzzleGoal', action: 'NextScene' }];
      const playerItem = this.canvasItems.find(i => i.type === 'PuzzlePlayer');
      if (playerItem && playerItem.content) {
        try {
          const parsed = typeof playerItem.content === 'string' ? JSON.parse(playerItem.content) : playerItem.content;
          if (parsed.logic && Array.isArray(parsed.logic.interactions)) {
            this.logicRules = parsed.logic.interactions;
          }
          const speedSetting = Number(parsed.physics?.speed);
          if (!isNaN(speedSetting) && speedSetting > 0) {
            this.baseMoveDuration = Math.max(50, Math.min(350, Math.round(140 * (300 / speedSetting))));
            this.moveDuration = this.baseMoveDuration;
          }
        } catch (e) {
          console.error("Failed to parse player interactions in init", e);
        }
      }
    }

    // ── PRELOAD ───────────────────────────────────────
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
          console.error("Error preloading texture in PuzzleScene", item.id, e);
        }
      });

      // Preload any audio from player logic rules
      this.logicRules.forEach(rule => {
        const audioKey = rule.audio || rule.value;
        if (audioKey) {
          // Resolve database ID to the actual file URL from audioAssets list
          const asset = (audioAssets || []).find(a => a.id.toString() === audioKey.toString() || a.url === audioKey);
          const url = asset ? asset.url : audioKey;

          const isUrl = url && (url.startsWith('http') || url.includes('/') || url.includes('.'));
          if (isUrl && !this.cache.audio.exists(audioKey)) {
            const bustUrl = url.includes('?') ? url : `${url}?cb=${Date.now()}`;
            this.load.audio(audioKey, bustUrl);
          }
        }
      });
    }

    // ── CREATE ─────────────────────────────────────────
    create() {
      // Data structures
      this.grid = {};           // "col,row" → { type: 'wall'|'block', sprite, wallRef?, blockRef? }
      this.walls = [];          // { col, row, sprite, itemType, aiConfig, parsedPhysics, active }
      this.switches = [];       // { col, row, sprite, activated, itemType, aiConfig, parsedPhysics, active }
      this.blocks = [];         // { col, row, sprite, initialCol, initialRow, itemType, aiConfig, parsedPhysics, active }
      this.otherEntities = [];  // { col, row, initialCol, initialRow, sprite, itemType, aiConfig, parsedPhysics, active }
      this.playerData = null;   // { col, row, sprite, initialCol, initialRow, baseScaleX, baseScaleY }
      this.goalData = null;     // { col, row, sprite, itemType, aiConfig, parsedPhysics, active }
      this.allSwitchesWereActive = false;
      this.switchText = null;
      this.moveText = null;
      this.scoreText = null;
      this.healthBarBg = null;
      this.healthBarFill = null;

      // Background — dark slate
      this.cameras.main.setBackgroundColor('#0f172a');

      // Subtle grid overlay
      const gridGfx = this.add.graphics().setDepth(0).setAlpha(0.15);
      gridGfx.lineStyle(1, 0x334155, 1);
      for (let x = 0; x <= 800; x += this.CELL_SIZE) {
        gridGfx.moveTo(x, 0);
        gridGfx.lineTo(x, 600);
      }
      for (let y = 0; y <= 600; y += this.CELL_SIZE) {
        gridGfx.moveTo(0, y);
        gridGfx.lineTo(800, y);
      }
      gridGfx.strokePath();

      // Sort items by render depth: floors → switches/goals → walls → other → blocks → player
      const depthOrder = {
        PuzzleFloor: 0, PuzzleSwitch: 1, PuzzleGoal: 1,
        PuzzleWall: 2, PushBlock: 5, PuzzlePlayer: 10
      };
      const sortedItems = [...this.canvasItems]
        .filter(item => item.type !== 'LogicRule')
        .sort((a, b) => (depthOrder[a.type] ?? 3) - (depthOrder[b.type] ?? 3));

      // ── Place all entities ──
      sortedItems.forEach(item => {
        const parsed = item.content ? (typeof item.content === 'string' ? JSON.parse(item.content) : item.content) : {};

        // Floor tiles (background decoration)
        if (item.type === 'PuzzleFloor') {
          const cx = item.x + item.width / 2;
          const cy = item.y + item.height / 2;
          const spr = this.add.image(cx, cy, item.id);
          spr.setDisplaySize(item.width, item.height);
          spr.setDepth(0);
          return;
        }

        // Snap to grid
        const col = Math.max(0, Math.min(this.COLS - 1, Math.floor(item.x / this.CELL_SIZE)));
        const row = Math.max(0, Math.min(this.ROWS - 1, Math.floor(item.y / this.CELL_SIZE)));
        const cx = col * this.CELL_SIZE + this.CELL_SIZE / 2;
        const cy = row * this.CELL_SIZE + this.CELL_SIZE / 2;

        if (item.type === 'PuzzleWall') {
          const spr = this.add.image(cx, cy, item.id);
          spr.setDisplaySize(this.CELL_SIZE, this.CELL_SIZE);
          spr.setDepth(2);
          const wallData = {
            col, row, sprite: spr, itemType: item.type,
            aiConfig: parsed.ai || {}, parsedPhysics: parsed.physics || {}, active: true
          };
          this.walls.push(wallData);
          this.grid[`${col},${row}`] = { type: 'wall', sprite: spr, wallRef: wallData };
        }
        else if (item.type === 'PuzzleSwitch') {
          const spr = this.add.image(cx, cy, item.id);
          spr.setDisplaySize(this.CELL_SIZE, this.CELL_SIZE);
          spr.setDepth(1);
          this.switches.push({
            col, row, sprite: spr, activated: false, itemType: item.type,
            aiConfig: parsed.ai || {}, parsedPhysics: parsed.physics || {}, active: true
          });

          // Subtle pulse animation on inactive switches
          this.tweens.add({
            targets: spr,
            alpha: 0.6,
            duration: 1200,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
          });
        }
        else if (item.type === 'PuzzleGoal') {
          const spr = this.add.image(cx, cy, item.id);
          spr.setDisplaySize(this.CELL_SIZE, this.CELL_SIZE);
          spr.setDepth(1);
          this.goalData = {
            col, row, sprite: spr, itemType: item.type,
            aiConfig: parsed.ai || {}, parsedPhysics: parsed.physics || {}, active: true
          };

          // Pulsing glow
          this.tweens.add({
            targets: spr,
            scaleX: spr.scaleX * 1.15,
            scaleY: spr.scaleY * 1.15,
            duration: 900,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
          });
        }
        else if (item.type === 'PushBlock') {
          const spr = this.add.image(cx, cy, item.id);
          spr.setDisplaySize(this.CELL_SIZE - 4, this.CELL_SIZE - 4);
          spr.setDepth(5);
          const blockData = {
            col, row, sprite: spr, initialCol: col, initialRow: row,
            itemType: item.type, aiConfig: parsed.ai || {}, parsedPhysics: parsed.physics || {}, active: true
          };
          this.blocks.push(blockData);
          this.grid[`${col},${row}`] = { type: 'block', sprite: spr, blockRef: blockData };
        }
        else if (item.type === 'PuzzlePlayer') {
          const spr = this.add.image(cx, cy, item.id);
          spr.setDisplaySize(this.CELL_SIZE * 0.8, this.CELL_SIZE * 0.8);
          spr.setDepth(10);
          const engineLogic = parsed.logic ? { ...parsed.logic } : {};
          engineLogic.interactions = this.logicRules;
          spr.engineLogic = engineLogic;
          this.playerData = {
            col, row, sprite: spr, initialCol: col, initialRow: row,
            baseScaleX: spr.scaleX, baseScaleY: spr.scaleY
          };
        }
        else if (item.type !== 'Background' && item.type !== 'Scenery') {
          // Coin, Enemy, Spike, Portal, CustomSprite, or Vault entity — track on grid for interaction matrix!
          const spr = this.add.image(cx, cy, item.id);
          const dispW = Math.min(item.width || 64, this.CELL_SIZE * 0.85);
          const dispH = Math.min(item.height || 64, this.CELL_SIZE * 0.85);
          spr.setDisplaySize(dispW, dispH);
          spr.setDepth(4);
          this.otherEntities.push({
            col, row, initialCol: col, initialRow: row, sprite: spr,
            itemType: item.type, aiConfig: parsed.ai || {}, parsedPhysics: parsed.physics || {}, active: true
          });
        }
      });

      // ── Keyboard ──
      this.keys = {
        up: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
        down: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN),
        left: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
        right: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
        space: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
        reset: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R)
      };

      // Auto-focus canvas
      this.input.on('pointerdown', () => this.sys.game.canvas.focus());

      // ── Particle texture ──
      const pg = this.make.graphics({ x: 0, y: 0, add: false });
      pg.fillStyle(0xa78bfa, 1);
      pg.fillRect(0, 0, 8, 8);
      pg.generateTexture('puzzle_particle_purple', 8, 8);
      pg.clear();
      pg.fillStyle(0x22c55e, 1);
      pg.fillRect(0, 0, 8, 8);
      pg.generateTexture('puzzle_particle_green', 8, 8);
      pg.clear();
      pg.fillStyle(0x0ea5e9, 1);
      pg.fillRect(0, 0, 8, 8);
      pg.generateTexture('puzzle_particle_blue', 8, 8);
      pg.clear();
      pg.fillStyle(0xef4444, 1);
      pg.fillRect(0, 0, 8, 8);
      pg.generateTexture('puzzle_particle_red', 8, 8);
      pg.clear();
      pg.fillStyle(0xffffff, 1);
      pg.fillRect(0, 0, 8, 8);
      pg.generateTexture('puzzle_particle_white', 8, 8);
      pg.destroy();

      // ── HUD ──
      // Moves counter
      this.moveText = this.add.text(16, 12, 'MOVES: ' + this.totalMoves, {
        fontSize: '20px', fill: '#c4b5fd', fontStyle: 'bold',
        stroke: '#000', strokeThickness: 4, fontFamily: 'Arial, sans-serif'
      }).setDepth(100).setScrollFactor(0);

      // Level indicator
      this.add.text(400, 12, `LEVEL ${this.currentSceneIndex + 1}`, {
        fontSize: '16px', fill: '#94a3b8', fontStyle: 'bold',
        stroke: '#000', strokeThickness: 3, fontFamily: 'Arial, sans-serif'
      }).setOrigin(0.5, 0).setDepth(100).setScrollFactor(0);

      // Health label & bar (right of LEVEL, clear of [R] RESET)
      this.add.text(500, 11, 'HP:', {
        fontSize: '16px', fill: '#ef4444', fontStyle: 'bold',
        stroke: '#000', strokeThickness: 3, fontFamily: 'Arial, sans-serif'
      }).setDepth(100).setScrollFactor(0);

      this.healthBarBg = this.add.rectangle(540, 20, 120, 14, 0x333333)
        .setOrigin(0, 0.5).setDepth(100).setScrollFactor(0);
      this.healthBarFill = this.add.rectangle(
        540, 20, 120 * (this.playerHealth / 100), 14,
        this.playerHealth <= 30 ? 0xef4444 : 0x22c55e
      ).setOrigin(0, 0.5).setDepth(100).setScrollFactor(0);

      // Reset hint (also clickable)
      const resetHint = this.add.text(784, 12, '[ R ] RESET', {
        fontSize: '12px', fill: '#94a3b8', fontStyle: 'bold',
        stroke: '#000', strokeThickness: 2, fontFamily: 'Arial, sans-serif'
      }).setOrigin(1, 0).setDepth(100).setScrollFactor(0).setInteractive({ useHandCursor: true });
      resetHint.on('pointerdown', () => this.resetPuzzle());

      // Score counter
      this.scoreText = this.add.text(16, 38, 'SCORE: ' + this.score, {
        fontSize: '18px', fill: '#fcd34d', fontStyle: 'bold',
        stroke: '#000', strokeThickness: 4, fontFamily: 'Arial, sans-serif'
      }).setDepth(100).setScrollFactor(0);

      // Switches counter
      if (this.switches.length > 0) {
        this.switchText = this.add.text(16, 64, `SWITCHES: 0 / ${this.switches.length}`, {
          fontSize: '15px', fill: '#38bdf8', fontStyle: 'bold',
          stroke: '#000', strokeThickness: 3, fontFamily: 'Arial, sans-serif'
        }).setDepth(100).setScrollFactor(0);
      }

      // No-player warning
      if (!this.playerData) {
        this.add.text(400, 300, 'NO PLAYER ENTITY FOUND!\nDrag a PuzzlePlayer onto the canvas.', {
          fontSize: '22px', fill: '#ef4444', fontStyle: 'bold', align: 'center',
          stroke: '#000', strokeThickness: 4, fontFamily: 'Arial, sans-serif'
        }).setOrigin(0.5).setDepth(200);
      }

      // ── Level Announce ──
      const levelAnnounce = this.add.text(400, 300, `LEVEL ${this.currentSceneIndex + 1}`, {
        fontSize: '64px', fill: '#a78bfa', fontFamily: 'Arial',
        fontStyle: 'bold', stroke: '#000', strokeThickness: 8
      }).setOrigin(0.5).setDepth(200);

      this.tweens.add({
        targets: levelAnnounce,
        alpha: 0, y: 250,
        duration: 2000, delay: 800,
        ease: 'Power2',
        onComplete: () => levelAnnounce.destroy()
      });

      // Initial switch check (blocks might already be on switches from default layout)
      this.checkSwitches();
    }

    // ── GRID HELPERS ──────────────────────────────────

    isOutOfBounds(col, row) {
      return col < 0 || col >= this.COLS || row < 0 || row >= this.ROWS;
    }

    isCellBlocked(col, row) {
      if (this.isOutOfBounds(col, row)) return true;
      const cell = this.grid[`${col},${row}`];
      if (cell && (cell.type === 'wall' || cell.type === 'block')) return true;
      const blockers = this.getOtherEntitiesAt(col, row);
      return blockers.some(ent => this.getMatchingRules(ent.itemType).some(r => r.action === 'Bounce'));
    }

    isCellWall(col, row) {
      if (this.isOutOfBounds(col, row)) return false;
      const cell = this.grid[`${col},${row}`];
      return Boolean(cell && cell.type === 'wall');
    }

    isCellBlock(col, row) {
      const cell = this.grid[`${col},${row}`];
      return Boolean(cell && cell.type === 'block');
    }

    getBlockAt(col, row) {
      return this.blocks.find(b => b.active !== false && b.col === col && b.row === row) || null;
    }

    getSwitchAt(col, row) {
      return this.switches.find(sw => sw.active !== false && sw.col === col && sw.row === row) || null;
    }

    getOtherEntitiesAt(col, row) {
      return (this.otherEntities || []).filter(ent => ent.active !== false && ent.col === col && ent.row === row);
    }

    isGoalAt(col, row) {
      return Boolean(this.goalData && this.goalData.active !== false && this.goalData.col === col && this.goalData.row === row);
    }

    getMatchingRules(targetType) {
      const interactions = Array.isArray(this.playerData?.sprite?.engineLogic?.interactions)
        ? this.playerData.sprite.engineLogic.interactions
        : (this.logicRules || []);
      const exact = interactions.filter(rule => rule && rule.targetType === targetType);
      return exact.length > 0 ? exact : interactions.filter(rule => rule && rule.targetType === 'Any');
    }

    playRuleAudio(rule) {
      const audioKey = rule?.audio || rule?.value;
      if (!audioKey) return;
      try { this.sound.play(audioKey); } catch (e) { console.error(e); }
    }

    updateHealthHud() {
      const clamped = Math.max(0, Math.min(100, this.playerHealth ?? 100));
      if (this.healthBarFill) {
        this.healthBarFill.width = 120 * (clamped / 100);
        this.healthBarFill.setFillStyle(clamped <= 30 ? 0xef4444 : 0x22c55e);
      }
    }

    triggerGameOver(isSelfDestroyed = false) {
      if (this.isGameOver) return;
      this.isGameOver = true;
      this.isMoving = false;
      this.playerHealth = 0;
      this.updateHealthHud();

      if (this.playerData?.sprite) {
        this.emitParticles(this.playerData.sprite.x, this.playerData.sprite.y, 'puzzle_particle_red', 20);
        if (isSelfDestroyed) this.playerData.sprite.setVisible(false);
      }

      this.cameras.main.flash(350, 239, 68, 68, true);

      this.add.text(400, 250, 'GAME OVER', {
        fontSize: '48px', fill: '#ef4444', fontFamily: 'Arial',
        fontStyle: 'bold', stroke: '#000', strokeThickness: 6
      }).setOrigin(0.5).setDepth(200);

      this.add.text(400, 305, 'Restarting puzzle...', {
        fontSize: '18px', fill: '#e2e8f0', fontFamily: 'Arial',
        fontStyle: 'bold', stroke: '#000', strokeThickness: 3
      }).setOrigin(0.5).setDepth(200);

      this.time.delayedCall(1500, () => {
        this.scene.restart({
          currentSceneIndex: this.currentSceneIndex,
          score: 0,
          totalMoves: 0,
          playerHealth: 100
        });
      });
    }

    applyDamage(targetEntity) {
      if (this.isInvulnerable || this.isGameOver) return false;

      const rawDamage = targetEntity?.aiConfig?.damage ?? targetEntity?.parsedPhysics?.damage;
      const parsedDamage = rawDamage !== undefined && rawDamage !== null ? Number(rawDamage) : NaN;
      const baseDmg = Number.isFinite(parsedDamage) && parsedDamage >= 0 ? parsedDamage : 25;
      const dmgMult = difficultyConfig?.damageMult ?? 1;
      const dmg = baseDmg === 0 ? 0 : Math.max(1, Math.round(baseDmg * dmgMult));

      if (this.playerHealth === undefined) this.playerHealth = 100;
      this.playerHealth = Math.max(0, this.playerHealth - dmg);
      this.updateHealthHud();

      if (this.playerData?.sprite) {
        const dmgText = this.add.text(this.playerData.sprite.x, this.playerData.sprite.y - 20, `-${dmg} HP`, {
          fontSize: '18px', fill: '#ef4444', fontStyle: 'bold', stroke: '#000000', strokeThickness: 4
        }).setOrigin(0.5).setDepth(210);
        this.tweens.add({
          targets: dmgText, y: dmgText.y - 40, alpha: 0, duration: 800, onComplete: () => dmgText.destroy()
        });

        this.isInvulnerable = true;
        this.tweens.add({
          targets: this.playerData.sprite,
          alpha: 0.3,
          yoyo: true,
          repeat: 4,
          duration: 90,
          onComplete: () => {
            if (this.playerData?.sprite?.active) this.playerData.sprite.setAlpha(1);
            this.isInvulnerable = false;
          }
        });
      }

      if (this.playerHealth <= 0) {
        this.triggerGameOver(false);
        return true;
      }
      return false;
    }

    removeTargetEntity(targetEntity, targetType, col, row, particleKey = 'puzzle_particle_purple') {
      const cx = col * this.CELL_SIZE + this.CELL_SIZE / 2;
      const cy = row * this.CELL_SIZE + this.CELL_SIZE / 2;
      this.emitParticles(cx, cy, particleKey, 18);

      // Soft-hide instead of .destroy() so [R] RESET can restore destroyed walls, blocks, or collectibles
      if (targetType === 'PuzzleWall') {
        delete this.grid[`${col},${row}`];
        if (targetEntity) {
          targetEntity.active = false;
          targetEntity.sprite?.setVisible(false);
        }
      } else if (targetType === 'PushBlock') {
        delete this.grid[`${col},${row}`];
        if (targetEntity) {
          targetEntity.active = false;
          targetEntity.sprite?.setVisible(false);
        }
        this.checkSwitches();
      } else if (targetType === 'PuzzleSwitch') {
        if (targetEntity) {
          targetEntity.active = false;
          targetEntity.activated = false;
          if (targetEntity.sprite) {
            this.tweens.killTweensOf(targetEntity.sprite);
            targetEntity.sprite.setVisible(false);
          }
        }
        this.checkSwitches();
      } else if (targetType === 'PuzzleGoal') {
        if (targetEntity) {
          targetEntity.active = false;
          targetEntity.sprite?.setVisible(false);
        }
      } else if (targetEntity) {
        targetEntity.active = false;
        if (targetEntity.sprite) {
          this.tweens.killTweensOf(targetEntity.sprite);
          targetEntity.sprite.setVisible(false);
        }
      }
    }

    executeRulesList(rules, targetEntity, targetType, col, row, options = {}) {
      if (!rules || rules.length === 0) return false;
      const allowRemove = options.allowRemove !== false;
      const cx = col * this.CELL_SIZE + this.CELL_SIZE / 2;
      const cy = row * this.CELL_SIZE + this.CELL_SIZE / 2;

      for (const rule of rules) {
        if (this.isGameOver) return true;
        this.playRuleAudio(rule);

        switch (rule.action) {
          case 'Bounce':
          case 'PlaySound':
            break;

          case 'AddScore':
          case 'SparkleCollect': {
            this.score += 1;
            if (this.scoreText) this.updateTextSafe(this.scoreText, 'SCORE: ' + this.score);
            const popText = this.add.text(cx, cy - 16, '+1', {
              fontSize: '18px', fill: '#fbbf24', fontStyle: 'bold', stroke: '#000000', strokeThickness: 4
            }).setOrigin(0.5).setDepth(210);
            this.tweens.add({
              targets: popText, y: popText.y - 36, alpha: 0, duration: 600, onComplete: () => popText.destroy()
            });
            this.emitParticles(cx, cy, 'puzzle_particle_green', 10);
            if (options.consumeOnCollect && allowRemove && targetEntity) {
              this.removeTargetEntity(targetEntity, targetType, col, row, 'puzzle_particle_green');
            }
            break;
          }

          case 'TakeDamage':
          case 'HitHazard':
            if (this.applyDamage(targetEntity)) return true;
            break;

          case 'GameOver':
            this.triggerGameOver(false);
            return true;

          case 'NextScene': {
            const activeSwitches = this.switches.filter(sw => sw.active !== false);
            if (targetType === 'PuzzleGoal' && activeSwitches.length > 0 && !this.allSwitchesWereActive) {
              break;
            }
            this.puzzleSolved();
            return true;
          }

          case 'DestroySelf':
            this.triggerGameOver(true);
            return true;

          case 'Grow':
            if (this.playerData?.sprite) {
              const maxScaleX = (this.playerData.baseScaleX || this.playerData.sprite.scaleX) * 2.4;
              const maxScaleY = (this.playerData.baseScaleY || this.playerData.sprite.scaleY) * 2.4;
              this.tweens.add({
                targets: this.playerData.sprite,
                scaleX: Math.min(maxScaleX, this.playerData.sprite.scaleX * 1.25),
                scaleY: Math.min(maxScaleY, this.playerData.sprite.scaleY * 1.25),
                duration: 300,
                ease: 'Back.easeOut'
              });
            }
            break;

          case 'SpeedBoost':
            this.moveDuration = Math.max(55, Math.round((this.baseMoveDuration || 140) * 0.5));
            break;

          case 'ReverseGravity':
            this.reverseControls = !this.reverseControls;
            if (this.playerData?.sprite) {
              this.emitParticles(this.playerData.sprite.x, this.playerData.sprite.y, 'puzzle_particle_purple', 12);
            }
            break;

          case 'DestroyTarget':
          case 'Explode':
            if (allowRemove && targetEntity) {
              this.removeTargetEntity(
                targetEntity,
                targetType,
                col,
                row,
                rule.action === 'Explode' ? 'puzzle_particle_purple' : 'puzzle_particle_white'
              );
            } else {
              this.emitParticles(cx, cy, 'puzzle_particle_purple', 18);
            }
            break;

          default:
            break;
        }
      }
      return false;
    }

    // ── MOVEMENT ──────────────────────────────────────

    movePlayer(dx, dy) {
      if (this.isMoving || this.isGameOver || !this.playerData) return;

      const newCol = this.playerData.col + dx;
      const newRow = this.playerData.row + dy;

      // Bounds check runs before PuzzleWall check so empty board edges never fire wall rules
      if (this.isOutOfBounds(newCol, newRow)) return;

      // Wall in the way?
      if (this.isCellWall(newCol, newRow)) {
        const wallRef = this.grid[`${newCol},${newRow}`]?.wallRef || null;
        const wallRules = this.getMatchingRules('PuzzleWall');
        if (wallRules.length > 0) {
          const hasDestroy = wallRules.some(r => r.action === 'DestroyTarget' || r.action === 'Explode');
          const halted = this.executeRulesList(wallRules, wallRef, 'PuzzleWall', newCol, newRow, {
            allowRemove: hasDestroy
          });
          if (halted || !hasDestroy || this.isCellWall(newCol, newRow)) return;
        } else {
          return;
        }
      }

      // PushBlock in the way?
      if (this.isCellBlock(newCol, newRow)) {
        const behindCol = newCol + dx;
        const behindRow = newRow + dy;
        const blockData = this.getBlockAt(newCol, newRow);
        const blockRules = this.getMatchingRules('PushBlock');
        const hasBounce = blockRules.some(r => r.action === 'Bounce');
        const hasDestroy = blockRules.some(r => r.action === 'DestroyTarget' || r.action === 'Explode');

        if (hasBounce) {
          this.executeRulesList(blockRules, blockData, 'PushBlock', newCol, newRow, { allowRemove: false });
          return;
        }

        if (hasDestroy) {
          const halted = this.executeRulesList(blockRules, blockData, 'PushBlock', newCol, newRow, { allowRemove: true });
          if (halted) return;
        } else {
          if (this.isCellBlocked(behindCol, behindRow)) {
            if (blockRules.length > 0) {
              this.executeRulesList(blockRules, blockData, 'PushBlock', newCol, newRow, { allowRemove: false });
            }
            return;
          }

          if (blockRules.length > 0) {
            const halted = this.executeRulesList(blockRules, blockData, 'PushBlock', newCol, newRow, { allowRemove: false });
            if (halted) return;
          }

          if (!blockData) return;

          delete this.grid[`${newCol},${newRow}`];
          this.grid[`${behindCol},${behindRow}`] = {
            type: 'block', sprite: blockData.sprite, blockRef: blockData
          };
          blockData.col = behindCol;
          blockData.row = behindRow;

          this.tweens.add({
            targets: blockData.sprite,
            x: behindCol * this.CELL_SIZE + this.CELL_SIZE / 2,
            y: behindRow * this.CELL_SIZE + this.CELL_SIZE / 2,
            duration: this.moveDuration || 140,
            ease: 'Power2'
          });

          this.emitParticles(
            newCol * this.CELL_SIZE + this.CELL_SIZE / 2,
            newRow * this.CELL_SIZE + this.CELL_SIZE / 2,
            'puzzle_particle_blue', 6
          );
        }
      }

      // Pre-check Bounce ("Solid / Block") on switches, goal, and custom entities before stepping onto cell
      const targetSwitch = this.getSwitchAt(newCol, newRow);
      if (targetSwitch) {
        const switchRules = this.getMatchingRules('PuzzleSwitch');
        if (switchRules.some(r => r.action === 'Bounce')) {
          this.executeRulesList(switchRules, targetSwitch, 'PuzzleSwitch', newCol, newRow, { allowRemove: false });
          return;
        }
      }

      if (this.isGoalAt(newCol, newRow)) {
        const goalRules = this.getMatchingRules('PuzzleGoal');
        if (goalRules.some(r => r.action === 'Bounce')) {
          this.executeRulesList(goalRules, this.goalData, 'PuzzleGoal', newCol, newRow, { allowRemove: false });
          return;
        }
      }

      const targetOthers = this.getOtherEntitiesAt(newCol, newRow);
      for (const ent of targetOthers) {
        const entRules = this.getMatchingRules(ent.itemType);
        if (entRules.some(r => r.action === 'Bounce')) {
          this.executeRulesList(entRules, ent, ent.itemType, newCol, newRow, { consumeOnCollect: true });
          return;
        }
      }

      // ── Move the player ──
      this.isMoving = true;
      this.playerData.col = newCol;
      this.playerData.row = newRow;
      this.totalMoves++;
      this.updateTextSafe(this.moveText, 'MOVES: ' + this.totalMoves);

      this.tweens.add({
        targets: this.playerData.sprite,
        x: newCol * this.CELL_SIZE + this.CELL_SIZE / 2,
        y: newRow * this.CELL_SIZE + this.CELL_SIZE / 2,
        duration: this.moveDuration || 140,
        ease: 'Power2',
        onComplete: () => {
          this.isMoving = false;
          this.checkSwitches();
          if (this.checkSteppedSwitch()) return;
          if (this.checkOtherEntities()) return;
          this.checkGoal();
        }
      });
    }

    // ── SWITCH / ENTITY / WIN LOGIC ───────────────────

    checkSwitches() {
      const activeSwitches = this.switches.filter(sw => sw.active !== false);
      const activeBlocks = this.blocks.filter(b => b.active !== false);
      let activated = 0;

      activeSwitches.forEach(sw => {
        const hasBlock = activeBlocks.some(b => b.col === sw.col && b.row === sw.row);
        const wasActive = sw.activated;
        sw.activated = hasBlock;

        if (hasBlock) {
          activated++;
          sw.sprite.setTint(0x22c55e);
          sw.sprite.setAlpha(1);
          this.tweens.killTweensOf(sw.sprite);

          if (!wasActive) {
            this.emitParticles(
              sw.col * this.CELL_SIZE + this.CELL_SIZE / 2,
              sw.row * this.CELL_SIZE + this.CELL_SIZE / 2,
              'puzzle_particle_green', 12
            );

            this.getMatchingRules('PuzzleSwitch').forEach(r => {
              if (r.action === 'PlaySound') this.playRuleAudio(r);
            });
          }
        } else {
          sw.sprite.clearTint();
          if (wasActive) {
            sw.sprite.setAlpha(1);
            this.tweens.add({
              targets: sw.sprite,
              alpha: 0.6,
              duration: 1200,
              yoyo: true,
              repeat: -1,
              ease: 'Sine.easeInOut'
            });
          }
        }
      });

      if (this.switchText) {
        this.updateTextSafe(this.switchText, `SWITCHES: ${activated} / ${activeSwitches.length}`);
      }

      if (activeSwitches.length > 0 && activated === activeSwitches.length) {
        if (!this.allSwitchesWereActive) {
          this.allSwitchesWereActive = true;

          if (this.goalData && this.goalData.active !== false) {
            this.goalData.sprite.setTint(0xfacc15);
            const hint = this.add.text(400, 560, '✦ ALL SWITCHES ACTIVE — REACH THE EXIT! ✦', {
              fontSize: '14px', fill: '#facc15', fontStyle: 'bold',
              stroke: '#000', strokeThickness: 3, fontFamily: 'Arial, sans-serif'
            }).setOrigin(0.5).setDepth(150);
            this.tweens.add({
              targets: hint, alpha: 0, duration: 3000, delay: 2000,
              onComplete: () => hint.destroy()
            });
          } else {
            this.puzzleSolved();
          }
        }
      } else {
        this.allSwitchesWereActive = false;
        if (this.goalData && this.goalData.active !== false) {
          this.goalData.sprite.clearTint();
        }
      }
    }

    checkSteppedSwitch() {
      if (!this.playerData || this.isGameOver) return false;
      const sw = this.getSwitchAt(this.playerData.col, this.playerData.row);
      if (!sw) return false;
      const rules = this.getMatchingRules('PuzzleSwitch');
      return this.executeRulesList(rules, sw, 'PuzzleSwitch', sw.col, sw.row);
    }

    checkOtherEntities() {
      if (!this.playerData || this.isGameOver) return false;
      const entities = this.getOtherEntitiesAt(this.playerData.col, this.playerData.row);
      for (const ent of entities) {
        if (this.isGameOver) return true;
        const rules = this.getMatchingRules(ent.itemType);
        if (rules.length > 0) {
          if (this.executeRulesList(rules, ent, ent.itemType, ent.col, ent.row, { consumeOnCollect: true })) {
            return true;
          }
        } else if (ent.itemType === 'Enemy' || ent.itemType === 'Spike' || Number(ent.aiConfig?.damage) > 0) {
          if (this.applyDamage(ent)) return true;
        }
      }
      return false;
    }

    checkGoal() {
      if (!this.goalData || this.goalData.active === false || !this.playerData || this.isGameOver) return;
      if (this.playerData.col !== this.goalData.col || this.playerData.row !== this.goalData.row) return;

      const goalRules = this.getMatchingRules('PuzzleGoal');
      if (goalRules.length === 0) return;

      this.executeRulesList(goalRules, this.goalData, 'PuzzleGoal', this.goalData.col, this.goalData.row);
    }

    // ── PUZZLE SOLVED ─────────────────────────────────

    puzzleSolved() {
      if (this.isGameOver) return;
      this.isGameOver = true;

      const isFinalLevel = this.currentSceneIndex >= projectScenes.length - 1;
      const msg = isFinalLevel ? 'GAME COMPLETE!' : 'PUZZLE SOLVED!';
      const color = isFinalLevel ? '#facc15' : '#4ade80';

      // Play victory sound if configured via a standalone PuzzleGoal PlaySound rule
      this.getMatchingRules('PuzzleGoal').forEach(r => {
        if (r.action === 'PlaySound') this.playRuleAudio(r);
      });

      // Camera flash
      this.cameras.main.flash(500, 74, 222, 128, true);

      // Big solved text
      this.add.text(400, 240, msg, {
        fontSize: '44px', fill: color, fontFamily: 'Arial',
        fontStyle: 'bold', stroke: '#000', strokeThickness: 6
      }).setOrigin(0.5).setDepth(200);

      // Moves summary
      this.add.text(400, 300, `Completed in ${this.totalMoves} moves`, {
        fontSize: '18px', fill: '#94a3b8', fontFamily: 'Arial',
        fontStyle: 'bold', stroke: '#000', strokeThickness: 3
      }).setOrigin(0.5).setDepth(200);

      // Celebration particles
      for (let i = 0; i < 3; i++) {
        this.time.delayedCall(i * 300, () => {
          this.emitParticles(
            Phaser.Math.Between(200, 600),
            Phaser.Math.Between(150, 400),
            i % 2 === 0 ? 'puzzle_particle_purple' : 'puzzle_particle_green',
            20
          );
        });
      }

      // Transition
      this.time.delayedCall(2500, () => {
        if (isFinalLevel) {
          onExit();
        } else {
          this.scene.restart({
            currentSceneIndex: this.currentSceneIndex + 1,
            totalMoves: this.totalMoves,
            score: this.score,
            playerHealth: 100
          });
        }
      });
    }

    // ── RESET ─────────────────────────────────────────

    resetPuzzle() {
      if (this.isGameOver) return;

      this.grid = {};

      (this.walls || []).forEach(wall => {
        wall.active = true;
        if (wall.sprite) {
          wall.sprite.setVisible(true).setAlpha(1);
        }
        this.grid[`${wall.col},${wall.row}`] = {
          type: 'wall', sprite: wall.sprite, wallRef: wall
        };
      });

      this.blocks.forEach(block => {
        block.active = true;
        block.col = block.initialCol;
        block.row = block.initialRow;
        if (block.sprite) {
          this.tweens.killTweensOf(block.sprite);
          block.sprite.setVisible(true).setAlpha(1);
          block.sprite.x = block.initialCol * this.CELL_SIZE + this.CELL_SIZE / 2;
          block.sprite.y = block.initialRow * this.CELL_SIZE + this.CELL_SIZE / 2;
        }
        this.grid[`${block.col},${block.row}`] = {
          type: 'block', sprite: block.sprite, blockRef: block
        };
      });

      this.switches.forEach(sw => {
        sw.active = true;
        sw.activated = false;
        if (sw.sprite) {
          this.tweens.killTweensOf(sw.sprite);
          sw.sprite.setVisible(true).setAlpha(1).clearTint();
          this.tweens.add({
            targets: sw.sprite,
            alpha: 0.6,
            duration: 1200,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
          });
        }
      });

      if (this.goalData) {
        this.goalData.active = true;
        if (this.goalData.sprite) {
          this.goalData.sprite.setVisible(true).setAlpha(1).clearTint();
        }
      }

      (this.otherEntities || []).forEach(ent => {
        ent.active = true;
        ent.col = ent.initialCol;
        ent.row = ent.initialRow;
        if (ent.sprite) {
          this.tweens.killTweensOf(ent.sprite);
          ent.sprite.setVisible(true).setAlpha(1);
          ent.sprite.x = ent.initialCol * this.CELL_SIZE + this.CELL_SIZE / 2;
          ent.sprite.y = ent.initialRow * this.CELL_SIZE + this.CELL_SIZE / 2;
        }
      });

      if (this.playerData) {
        this.playerData.col = this.playerData.initialCol;
        this.playerData.row = this.playerData.initialRow;
        if (this.playerData.sprite) {
          this.tweens.killTweensOf(this.playerData.sprite);
          this.playerData.sprite.setVisible(true).setAlpha(1);
          this.playerData.sprite.x = this.playerData.initialCol * this.CELL_SIZE + this.CELL_SIZE / 2;
          this.playerData.sprite.y = this.playerData.initialRow * this.CELL_SIZE + this.CELL_SIZE / 2;
          if (this.playerData.baseScaleX) this.playerData.sprite.scaleX = this.playerData.baseScaleX;
          if (this.playerData.baseScaleY) this.playerData.sprite.scaleY = this.playerData.baseScaleY;
        }
      }

      this.score = 0;
      this.totalMoves = 0;
      this.playerHealth = 100;
      this.isInvulnerable = false;
      this.isMoving = false;
      this.reverseControls = false;
      this.moveDuration = this.baseMoveDuration || 140;
      this.allSwitchesWereActive = false;

      this.updateTextSafe(this.scoreText, 'SCORE: 0');
      this.updateTextSafe(this.moveText, 'MOVES: 0');
      this.updateHealthHud();

      this.checkSwitches();
      this.cameras.main.flash(200, 167, 139, 250, true);
    }

    // ── PARTICLES HELPER ──────────────────────────────

    emitParticles(x, y, textureKey, count = 10) {
      try {
        const emitter = this.add.particles(x, y, textureKey, {
          speed: { min: -150, max: 150 },
          scale: { start: 1, end: 0 },
          lifespan: 600,
          gravityY: 200,
          quantity: count,
          emitting: false
        }).setDepth(50);
        emitter.explode();
        this.time.delayedCall(1200, () => { try { emitter.destroy(); } catch(e) {} });
      } catch (e) {
        // Particle creation can occasionally fail; silently ignore
      }
    }

    // ── UPDATE LOOP ───────────────────────────────────

    update() {
      if (this.isMoving || this.isGameOver || !this.playerData) return;

      if (this.keys.reset && Phaser.Input.Keyboard.JustDown(this.keys.reset)) {
        this.resetPuzzle();
        return;
      }

      const playerSprite = this.playerData.sprite;
      const rawLogic = playerSprite.engineLogic || {};
      const logic = { ...rawLogic, ...(rawLogic.inputs || {}) };

      const actionToDir = {
        MoveUp: { dx: 0, dy: -1 },
        MoveDown: { dx: 0, dy: 1 },
        MoveLeft: { dx: -1, dy: 0 },
        MoveRight: { dx: 1, dy: 0 }
      };

      const bindings = [
        [this.keys.up, logic['ArrowUp'] || 'MoveUp'],
        [this.keys.down, logic['ArrowDown'] || 'MoveDown'],
        [this.keys.left, logic['ArrowLeft'] || 'MoveLeft'],
        [this.keys.right, logic['ArrowRight'] || 'MoveRight'],
        [this.keys.space, logic['Space'] || 'Fixed']
      ];

      let dirX = 0;
      let dirY = 0;

      for (const [keyObj, action] of bindings) {
        if (keyObj && Phaser.Input.Keyboard.JustDown(keyObj) && actionToDir[action]) {
          dirX = actionToDir[action].dx;
          dirY = actionToDir[action].dy;
          break;
        }
      }

      if (dirX !== 0 || dirY !== 0) {
        if (this.reverseControls) {
          dirX = -dirX;
          dirY = -dirY;
        }
        this.movePlayer(dirX, dirY);
      }
    }
  }

  return PuzzleScene;
};
