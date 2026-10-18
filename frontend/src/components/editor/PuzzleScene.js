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
export const createPuzzleScene = (projectScenes, allComponents, audioAssets, onExit) => {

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
      this.CELL_SIZE = 80;
      this.COLS = 10;   // 800 / 80
      this.ROWS = 8;    // ceil(600 / 80) — rows 0-6 fully visible, row 7 partial
      this.isMoving = false;
      this.isGameOver = false;
      this.moveDuration = 140;
      this.reverseControls = false;

      // Fetch current scene data
      this.sceneData = projectScenes[this.currentSceneIndex];
      this.canvasItems = allComponents[this.sceneData.id] || [];

      // Extract custom interactions from the PuzzlePlayer component
      this.logicRules = [];
      const playerItem = this.canvasItems.find(i => i.type === 'PuzzlePlayer');
      if (playerItem && playerItem.content) {
        try {
          const parsed = JSON.parse(playerItem.content);
          this.logicRules = (parsed.logic && parsed.logic.interactions) || [];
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
          if (isUrl) {
            const bustUrl = url.includes('?') ? url : `${url}?cb=${Date.now()}`;
            this.load.audio(audioKey, bustUrl);
          }
        }
      });
    }

    // ── CREATE ─────────────────────────────────────────
    create() {
      // Data structures
      this.grid = {};         // "col,row" → { type: 'wall'|'block', sprite }
      this.switches = [];     // { col, row, sprite, activated }
      this.blocks = [];       // { col, row, sprite, initialCol, initialRow }
      this.playerData = null; // { col, row, sprite, initialCol, initialRow }
      this.goalData = null;   // { col, row, sprite }
      this.allSwitchesWereActive = false;
      this.switchText = null;
      this.moveText = null;
      this.scoreText = null;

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

      // Sort items by render depth: floors → switches/goals → walls → blocks → player
      const depthOrder = {
        PuzzleFloor: 0, PuzzleSwitch: 1, PuzzleGoal: 1,
        PuzzleWall: 2, PushBlock: 5, PuzzlePlayer: 10
      };
      const sortedItems = [...this.canvasItems]
        .filter(item => item.type !== 'LogicRule')
        .sort((a, b) => (depthOrder[a.type] || 3) - (depthOrder[b.type] || 3));

      // ── Place all entities ──
      sortedItems.forEach(item => {
        const parsed = item.content ? JSON.parse(item.content) : {};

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
        const col = Math.floor(item.x / this.CELL_SIZE);
        const row = Math.floor(item.y / this.CELL_SIZE);
        const cx = col * this.CELL_SIZE + this.CELL_SIZE / 2;
        const cy = row * this.CELL_SIZE + this.CELL_SIZE / 2;

        if (item.type === 'PuzzleWall') {
          const spr = this.add.image(cx, cy, item.id);
          spr.setDisplaySize(this.CELL_SIZE, this.CELL_SIZE);
          spr.setDepth(2);
          this.grid[`${col},${row}`] = { type: 'wall', sprite: spr };
        }
        else if (item.type === 'PuzzleSwitch') {
          const spr = this.add.image(cx, cy, item.id);
          spr.setDisplaySize(this.CELL_SIZE, this.CELL_SIZE);
          spr.setDepth(1);
          this.switches.push({ col, row, sprite: spr, activated: false });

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
          this.goalData = { col, row, sprite: spr };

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
          const blockData = { col, row, sprite: spr, initialCol: col, initialRow: row };
          this.blocks.push(blockData);
          this.grid[`${col},${row}`] = { type: 'block', sprite: spr, blockRef: blockData };
        }
        else if (item.type === 'PuzzlePlayer') {
          const spr = this.add.image(cx, cy, item.id);
          spr.setDisplaySize(this.CELL_SIZE * 0.8, this.CELL_SIZE * 0.8);
          spr.setDepth(10);
          spr.engineLogic = parsed.logic || {};
          this.playerData = { col, row, sprite: spr, initialCol: col, initialRow: row };
        }
        else {
          // CustomSprite or any other type — render as decoration
          const centerX = item.x + item.width / 2;
          const centerY = item.y + item.height / 2;
          const spr = this.add.image(centerX, centerY, item.id);
          spr.setDisplaySize(item.width, item.height);
          spr.setDepth(3);
        }
      });

      // ── Keyboard ──
      this.keys = {
        up: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
        down: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN),
        left: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
        right: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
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

      // ── HUD ──
      // Moves counter
      this.moveText = this.add.text(16, 12, 'MOVES: 0', {
        fontSize: '20px', fill: '#c4b5fd', fontStyle: 'bold',
        stroke: '#000', strokeThickness: 4, fontFamily: 'Arial, sans-serif'
      }).setDepth(100).setScrollFactor(0);

      // Level indicator
      this.add.text(400, 12, `LEVEL ${this.currentSceneIndex + 1}`, {
        fontSize: '16px', fill: '#64748b', fontStyle: 'bold',
        stroke: '#000', strokeThickness: 3, fontFamily: 'Arial, sans-serif'
      }).setOrigin(0.5, 0).setDepth(100).setScrollFactor(0);

      // Reset hint
      this.add.text(784, 12, '[ R ] RESET', {
        fontSize: '12px', fill: '#475569', fontStyle: 'bold',
        stroke: '#000', strokeThickness: 2, fontFamily: 'Arial, sans-serif'
      }).setOrigin(1, 0).setDepth(100).setScrollFactor(0);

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

    isCellBlocked(col, row) {
      // Out of bounds
      if (col < 0 || col >= this.COLS || row < 0 || row >= this.ROWS) return true;
      const cell = this.grid[`${col},${row}`];
      return cell && (cell.type === 'wall' || cell.type === 'block');
    }

    isCellWall(col, row) {
      if (col < 0 || col >= this.COLS || row < 0 || row >= this.ROWS) return true;
      const cell = this.grid[`${col},${row}`];
      return cell && cell.type === 'wall';
    }

    isCellBlock(col, row) {
      const cell = this.grid[`${col},${row}`];
      return cell && cell.type === 'block';
    }

    getBlockAt(col, row) {
      return this.blocks.find(b => b.col === col && b.row === row) || null;
    }

    getMatchingRule(targetType) {
      if (!this.playerData || !this.playerData.sprite || !this.playerData.sprite.engineLogic) return null;
      const interactions = this.playerData.sprite.engineLogic.interactions || [];
      return interactions.find(rule => rule.targetType === targetType);
    }

    executeRule(rule, targetType, col, row) {
      if (!rule) return false;

      // 1. Play Audio
      const audioKey = rule.audio || rule.value;
      if (audioKey) {
        try { this.sound.play(audioKey); } catch (e) { console.error(e); }
      }

      // 2. Execute Action
      switch (rule.action) {
        case 'AddScore':
        case 'SparkleCollect':
          this.score += 1;
          if (this.scoreText) this.updateTextSafe(this.scoreText, 'SCORE: ' + this.score);
          this.emitParticles(
            col * this.CELL_SIZE + this.CELL_SIZE / 2,
            row * this.CELL_SIZE + this.CELL_SIZE / 2,
            'puzzle_particle_green',
            10
          );
          break;

        case 'TakeDamage':
          if (this.isInvulnerable) return false;
          if (this.playerHealth === undefined) this.playerHealth = 100;
          this.playerHealth -= 25;
          
          if (this.playerData && this.playerData.sprite) {
            const dmgText = this.add.text(this.playerData.sprite.x, this.playerData.sprite.y - 20, '-25 HP', { 
              fontSize: '18px', fill: '#ef4444', fontStyle: 'bold', stroke: '#000000', strokeThickness: 4
            });
            this.tweens.add({
              targets: dmgText, y: dmgText.y - 40, alpha: 0, duration: 800, onComplete: () => dmgText.destroy()
            });

            this.isInvulnerable = true;
            this.tweens.add({
              targets: this.playerData.sprite,
              alpha: 0.3,
              yoyo: true,
              repeat: 5,
              duration: 100,
              onComplete: () => {
                if (this.playerData && this.playerData.sprite && this.playerData.sprite.active) this.playerData.sprite.setAlpha(1);
                this.isInvulnerable = false;
              }
            });
          }

          if (this.playerHealth <= 0) {
            this.resetPuzzle();
            return true;
          }
          break;

        case 'GameOver':
          this.resetPuzzle();
          return true; // Indicates state change/halt

        case 'NextScene':
          this.puzzleSolved();
          return true;

        case 'DestroySelf':
          this.resetPuzzle();
          return true;

        case 'Grow':
          this.tweens.add({
            targets: this.playerData.sprite,
            scaleX: (this.CELL_SIZE * 0.8 / this.playerData.sprite.width) * 1.6,
            scaleY: (this.CELL_SIZE * 0.8 / this.playerData.sprite.height) * 1.6,
            duration: 300,
            ease: 'Back.easeOut'
          });
          break;

        case 'SpeedBoost':
          this.moveDuration = 70; // Half move duration
          break;

        case 'ReverseGravity':
          this.reverseControls = !this.reverseControls;
          this.emitParticles(
            this.playerData.sprite.x,
            this.playerData.sprite.y,
            'puzzle_particle_purple',
            12
          );
          break;

        case 'DestroyTarget':
          if (col !== undefined && row !== undefined) {
            const block = this.getBlockAt(col, row);
            if (block) {
              this.emitParticles(block.sprite.x, block.sprite.y, 'puzzle_particle_white', 15);
              block.sprite.destroy();
              this.blocks = this.blocks.filter(b => b !== block);
              delete this.grid[`${col},${row}`];
            }
          }
          break;

        case 'Explode':
          if (col !== undefined && row !== undefined) {
            const block = this.getBlockAt(col, row);
            if (block) {
              this.emitParticles(block.sprite.x, block.sprite.y, 'puzzle_particle_purple', 25);
              block.sprite.destroy();
              this.blocks = this.blocks.filter(b => b !== block);
              delete this.grid[`${col},${row}`];
            }
          }
          this.emitParticles(this.playerData.sprite.x, this.playerData.sprite.y, 'puzzle_particle_purple', 25);
          break;

        default:
          break;
      }
      return false;
    }

    // ── MOVEMENT ──────────────────────────────────────

    movePlayer(dx, dy) {
      if (this.isMoving || this.isGameOver || !this.playerData) return;

      const newCol = this.playerData.col + dx;
      const newRow = this.playerData.row + dy;

      // Wall or out-of-bounds?
      if (this.isCellWall(newCol, newRow)) {
        const wallRule = this.getMatchingRule('PuzzleWall');
        if (wallRule) {
          if (wallRule.action === 'DestroyTarget' || wallRule.action === 'Explode') {
            const audioKey = wallRule.audio || wallRule.value;
            if (audioKey) {
              try { this.sound.play(audioKey); } catch (e) { console.error(e); }
            }
            const cell = this.grid[`${newCol},${newRow}`];
            if (cell) {
              if (cell.sprite) cell.sprite.destroy();
              delete this.grid[`${newCol},${newRow}`];
            }
            this.emitParticles(
              newCol * this.CELL_SIZE + this.CELL_SIZE / 2,
              newRow * this.CELL_SIZE + this.CELL_SIZE / 2,
              'puzzle_particle_purple',
              15
            );
          } else {
            const halted = this.executeRule(wallRule, 'PuzzleWall', newCol, newRow);
            if (halted) return;
            return; // Solid blocks movement
          }
        } else {
          return; // Default solid behavior
        }
      }
      if (newCol < 0 || newCol >= this.COLS || newRow < 0 || newRow >= this.ROWS) return;

      // Block in the way?
      if (this.isCellBlock(newCol, newRow)) {
        const behindCol = newCol + dx;
        const behindRow = newRow + dy;

        const blockRule = this.getMatchingRule('PushBlock');

        // Check if the block rule destroys the block (DestroyTarget or Explode)
        if (blockRule && (blockRule.action === 'DestroyTarget' || blockRule.action === 'Explode')) {
          const audioKey = blockRule.audio || blockRule.value;
          if (audioKey) {
            try { this.sound.play(audioKey); } catch (e) { console.error(e); }
          }

          const blockData = this.getBlockAt(newCol, newRow);
          if (blockData) {
            delete this.grid[`${newCol},${newRow}`];
            this.blocks = this.blocks.filter(b => b !== blockData);
            this.emitParticles(
              newCol * this.CELL_SIZE + this.CELL_SIZE / 2,
              newRow * this.CELL_SIZE + this.CELL_SIZE / 2,
              'puzzle_particle_blue',
              15
            );
            blockData.sprite.destroy();
          }
          // The block is destroyed, player is allowed to step into this cell!
        }
        else if (blockRule && this.executeRule(blockRule, 'PushBlock', newCol, newRow)) {
          return; // Halted movement (e.g. GameOver, DestroySelf)
        }
        else {
          // Standard block push behavior:
          // Can we push the block?
          if (this.isCellBlocked(behindCol, behindRow)) return;

          if (blockRule) {
            const audioKey = blockRule.audio || blockRule.value;
            if (audioKey) {
              try { this.sound.play(audioKey); } catch (e) { console.error(e); }
            }
          }

          // ── Push the block ──
          const blockData = this.getBlockAt(newCol, newRow);
          if (!blockData) return;

          // Update grid: remove block from old cell, place in new cell
          delete this.grid[`${newCol},${newRow}`];
          this.grid[`${behindCol},${behindRow}`] = {
            type: 'block', sprite: blockData.sprite, blockRef: blockData
          };
          blockData.col = behindCol;
          blockData.row = behindRow;

          // Animate block slide
          this.tweens.add({
            targets: blockData.sprite,
            x: behindCol * this.CELL_SIZE + this.CELL_SIZE / 2,
            y: behindRow * this.CELL_SIZE + this.CELL_SIZE / 2,
            duration: this.moveDuration || 140,
            ease: 'Power2'
          });

          // Block push particle burst
          this.emitParticles(
            newCol * this.CELL_SIZE + this.CELL_SIZE / 2,
            newRow * this.CELL_SIZE + this.CELL_SIZE / 2,
            'puzzle_particle_blue', 6
          );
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
          this.checkGoal();
        }
      });
    }

    // ── SWITCH / WIN LOGIC ────────────────────────────

    checkSwitches() {
      let activated = 0;

      this.switches.forEach(sw => {
        const hasBlock = this.blocks.some(b => b.col === sw.col && b.row === sw.row);
        const wasActive = sw.activated;
        sw.activated = hasBlock;

        if (hasBlock) {
          activated++;
          sw.sprite.setTint(0x22c55e); // Green when activated
          sw.sprite.setAlpha(1);
          // Stop the pulse tween
          this.tweens.killTweensOf(sw.sprite);

          // Activation particle burst (only on first activation)
          if (!wasActive) {
            this.emitParticles(
              sw.col * this.CELL_SIZE + this.CELL_SIZE / 2,
              sw.row * this.CELL_SIZE + this.CELL_SIZE / 2,
              'puzzle_particle_green', 12
            );

            // Custom interaction rule for PuzzleSwitch activation
            const switchRule = this.getMatchingRule('PuzzleSwitch');
            if (switchRule && switchRule.action === 'PlaySound' && switchRule.value) {
              try { this.sound.play(switchRule.value); } catch (e) { console.error(e); }
            }
          }
        } else {
          sw.sprite.clearTint();
          // Re-enable pulse if not already tweening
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
        this.updateTextSafe(this.switchText, `SWITCHES: ${activated} / ${this.switches.length}`);
      }

      // Win: all switches activated (only if there ARE switches)
      if (this.switches.length > 0 && activated === this.switches.length) {
        if (!this.allSwitchesWereActive) {
          this.allSwitchesWereActive = true;

          // If there's a goal, unlock it (visual cue) but don't auto-win
          if (this.goalData) {
            this.goalData.sprite.setTint(0xfacc15);
            // Show hint
            const hint = this.add.text(400, 560, '✦ ALL SWITCHES ACTIVE — REACH THE EXIT! ✦', {
              fontSize: '14px', fill: '#facc15', fontStyle: 'bold',
              stroke: '#000', strokeThickness: 3, fontFamily: 'Arial, sans-serif'
            }).setOrigin(0.5).setDepth(150);
            this.tweens.add({
              targets: hint, alpha: 0, duration: 3000, delay: 2000,
              onComplete: () => hint.destroy()
            });
          } else {
            // No goal — switches alone trigger the win
            this.puzzleSolved();
          }
        }
      } else {
        this.allSwitchesWereActive = false;
      }
    }

    checkGoal() {
      if (!this.goalData || !this.playerData) return;

      // If switches exist, goal only works after all are activated
      if (this.switches.length > 0 && !this.allSwitchesWereActive) return;

      if (this.playerData.col === this.goalData.col && this.playerData.row === this.goalData.row) {
        const goalRule = this.getMatchingRule('PuzzleGoal');
        if (goalRule) {
          if (goalRule.action === 'PlaySound' && goalRule.value) {
            try { this.sound.play(goalRule.value); } catch (e) { console.error(e); }
          }
          if (goalRule.action === 'NextScene') {
            this.puzzleSolved();
            return;
          }
          if (goalRule.action === 'GameOver') {
            this.resetPuzzle();
            return;
          }
        }
        this.puzzleSolved();
      }
    }

    // ── PUZZLE SOLVED ─────────────────────────────────

    puzzleSolved() {
      if (this.isGameOver) return;
      this.isGameOver = true;

      const isFinalLevel = this.currentSceneIndex >= projectScenes.length - 1;
      const msg = isFinalLevel ? 'GAME COMPLETE!' : 'PUZZLE SOLVED!';
      const color = isFinalLevel ? '#facc15' : '#4ade80';

      // Play victory sound if configured via PuzzleGoal collision rule
      const soundRule = this.logicRules.find(r => r.targetType === 'PuzzleGoal' && r.action === 'PlaySound');
      if (soundRule && soundRule.value) {
        try { this.sound.play(soundRule.value); } catch (e) { console.error("Error playing victory sound:", e); }
      }

      // Camera flash
      this.cameras.main.flash(500, 74, 222, 128, true);

      // Big solved text
      const solvedText = this.add.text(400, 240, msg, {
        fontSize: '44px', fill: color, fontFamily: 'Arial',
        fontStyle: 'bold', stroke: '#000', strokeThickness: 6
      }).setOrigin(0.5).setDepth(200);

      // Moves summary
      const movesMsg = this.add.text(400, 300, `Completed in ${this.totalMoves} moves`, {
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
            totalMoves: this.totalMoves
          });
        }
      });
    }

    // ── RESET ─────────────────────────────────────────

    resetPuzzle() {
      if (this.isGameOver) return;

      // Clear all block positions from grid
      this.blocks.forEach(block => {
        delete this.grid[`${block.col},${block.row}`];
      });

      // Reset player
      if (this.playerData) {
        this.playerData.col = this.playerData.initialCol;
        this.playerData.row = this.playerData.initialRow;
        this.playerData.sprite.x = this.playerData.initialCol * this.CELL_SIZE + this.CELL_SIZE / 2;
        this.playerData.sprite.y = this.playerData.initialRow * this.CELL_SIZE + this.CELL_SIZE / 2;
      }

      // Reset blocks
      this.blocks.forEach(block => {
        block.col = block.initialCol;
        block.row = block.initialRow;
        block.sprite.x = block.initialCol * this.CELL_SIZE + this.CELL_SIZE / 2;
        block.sprite.y = block.initialRow * this.CELL_SIZE + this.CELL_SIZE / 2;
        this.grid[`${block.col},${block.row}`] = {
          type: 'block', sprite: block.sprite, blockRef: block
        };
      });

      // Reset counters
      this.totalMoves = 0;
      this.playerHealth = 100;
      this.isInvulnerable = false;
      this.updateTextSafe(this.moveText, 'MOVES: 0');
      this.allSwitchesWereActive = false;

      // Re-check switches
      this.checkSwitches();

      // Camera flash feedback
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

      if (Phaser.Input.Keyboard.JustDown(this.keys.reset)) {
        this.resetPuzzle();
        return;
      }

      const playerSprite = this.playerData.sprite;
      const rawLogic = playerSprite.engineLogic || {};
      const logic = { ...rawLogic, ...(rawLogic.inputs || {}) };

      const upAction = logic['ArrowUp'] || 'MoveUp';
      const downAction = logic['ArrowDown'] || 'MoveDown';
      const leftAction = logic['ArrowLeft'] || 'MoveLeft';
      const rightAction = logic['ArrowRight'] || 'MoveRight';

      let dirX = 0;
      let dirY = 0;

      if (Phaser.Input.Keyboard.JustDown(this.keys.up)) {
        if (upAction === 'MoveUp') dirY = -1;
        else if (upAction === 'MoveDown') dirY = 1;
      }
      else if (Phaser.Input.Keyboard.JustDown(this.keys.down)) {
        if (downAction === 'MoveDown') dirY = 1;
        else if (downAction === 'MoveUp') dirY = -1;
      }
      else if (Phaser.Input.Keyboard.JustDown(this.keys.left)) {
        if (leftAction === 'MoveLeft') dirX = -1;
        else if (leftAction === 'MoveRight') dirX = 1;
      }
      else if (Phaser.Input.Keyboard.JustDown(this.keys.right)) {
        if (rightAction === 'MoveRight') dirX = 1;
        else if (rightAction === 'MoveLeft') dirX = -1;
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
