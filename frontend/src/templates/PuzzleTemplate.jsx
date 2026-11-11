// ==========================================
// PUZZLE TEMPLATE — Grid-Based Block Puzzle
// ==========================================

// --- SVG Assets (embedded as base64 data URIs) ---

// Player: A small purple character with eyes
const puzzlePlayerSvg = `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
  <rect x="10" y="10" width="60" height="60" rx="12" fill="#8b5cf6" stroke="#6d28d9" stroke-width="4"/>
  <rect x="10" y="10" width="60" height="30" rx="12" fill="#a78bfa"/>
  <circle cx="30" cy="40" r="6" fill="#1e1b4b"/>
  <circle cx="50" cy="40" r="6" fill="#1e1b4b"/>
  <circle cx="32" cy="38" r="2" fill="#fff"/>
  <circle cx="52" cy="38" r="2" fill="#fff"/>
  <path d="M 32 55 Q 40 62 48 55" fill="none" stroke="#1e1b4b" stroke-width="3" stroke-linecap="round"/>
  <rect x="18" y="6" width="8" height="12" rx="4" fill="#a78bfa" stroke="#6d28d9" stroke-width="2"/>
  <rect x="54" y="6" width="8" height="12" rx="4" fill="#a78bfa" stroke="#6d28d9" stroke-width="2"/>
</svg>`)}`;

// Pushable Block: A wooden crate with an X marking
const pushBlockSvg = `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
  <rect x="4" y="4" width="72" height="72" rx="6" fill="#d97706" stroke="#92400e" stroke-width="4"/>
  <rect x="4" y="4" width="72" height="36" rx="6" fill="#f59e0b"/>
  <line x1="20" y1="20" x2="60" y2="60" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>
  <line x1="60" y1="20" x2="20" y2="60" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>
  <rect x="4" y="4" width="72" height="72" rx="6" fill="none" stroke="#78350f" stroke-width="2" stroke-dasharray="8 4"/>
</svg>`)}`;

// Wall: A dark stone/brick block
const wallSvg = `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
  <rect width="80" height="80" fill="#374151"/>
  <rect x="2" y="2" width="36" height="17" rx="2" fill="#4b5563" stroke="#1f2937" stroke-width="1"/>
  <rect x="42" y="2" width="36" height="17" rx="2" fill="#4b5563" stroke="#1f2937" stroke-width="1"/>
  <rect x="2" y="22" width="76" height="17" rx="2" fill="#4b5563" stroke="#1f2937" stroke-width="1"/>
  <rect x="2" y="42" width="36" height="17" rx="2" fill="#4b5563" stroke="#1f2937" stroke-width="1"/>
  <rect x="42" y="42" width="36" height="17" rx="2" fill="#4b5563" stroke="#1f2937" stroke-width="1"/>
  <rect x="2" y="62" width="76" height="17" rx="2" fill="#4b5563" stroke="#1f2937" stroke-width="1"/>
</svg>`)}`;

// Switch / Pressure Plate: A glowing target tile
const switchSvg = `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
  <rect x="4" y="4" width="72" height="72" rx="8" fill="#1e3a5f" stroke="#0ea5e9" stroke-width="3" stroke-dasharray="6 3"/>
  <circle cx="40" cy="40" r="24" fill="#0c4a6e" stroke="#0ea5e9" stroke-width="3"/>
  <circle cx="40" cy="40" r="14" fill="#0ea5e9" opacity="0.4"/>
  <circle cx="40" cy="40" r="6" fill="#38bdf8"/>
</svg>`)}`;

// Goal / Exit: A glowing star portal
const goalSvg = `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
  <rect x="4" y="4" width="72" height="72" rx="8" fill="#14532d" stroke="#22c55e" stroke-width="3"/>
  <path d="M 40 12 L 47 30 L 66 30 L 51 42 L 56 60 L 40 50 L 24 60 L 29 42 L 14 30 L 33 30 Z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
  <path d="M 40 20 L 44 32 L 56 32 L 47 40 L 50 52 L 40 45 L 30 52 L 33 40 L 24 32 L 36 32 Z" fill="#4ade80" opacity="0.6"/>
</svg>`)}`;

// Floor tile: Subtle grid pattern
const floorSvg = `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
  <rect width="80" height="80" fill="#1e293b"/>
  <rect x="2" y="2" width="76" height="76" rx="4" fill="#1e293b" stroke="#334155" stroke-width="1"/>
  <circle cx="40" cy="40" r="2" fill="#334155"/>
</svg>`)}`;


export const PuzzleTemplate = {
  id: "puzzle",
  name: "Puzzle System",
  description: "Grid-based block-pushing puzzle with switches and pressure plates.",
  palette: [
    {
      id: "PuzzlePlayer",
      iconName: "User",
      type: "PuzzlePlayer",
      defaultWidth: 80,
      defaultHeight: 80,
      content: JSON.stringify({
        image_url: puzzlePlayerSvg,
        physics: { gravity: false, isStatic: false },
        logic: {
          inputs: {
            ArrowLeft: "MoveLeft",
            ArrowRight: "MoveRight",
            ArrowUp: "MoveUp",
            ArrowDown: "MoveDown",
            Space: "Fixed"
          },
          interactions: [
            { targetType: "PuzzleGoal", action: "NextScene" }
          ]
        }
      })
    },
    {
      id: "PushBlock",
      iconName: "Box",
      type: "PushBlock",
      defaultWidth: 80,
      defaultHeight: 80,
      content: JSON.stringify({
        image_url: pushBlockSvg,
        physics: { gravity: false, isStatic: false }
      })
    },
    {
      id: "PuzzleWall",
      iconName: "Square",
      type: "PuzzleWall",
      defaultWidth: 80,
      defaultHeight: 80,
      content: JSON.stringify({
        image_url: wallSvg,
        physics: { isStatic: true }
      })
    },
    {
      id: "PuzzleSwitch",
      iconName: "CircleDollarSign",
      type: "PuzzleSwitch",
      defaultWidth: 80,
      defaultHeight: 80,
      content: JSON.stringify({
        image_url: switchSvg,
        physics: { isStatic: true, isSensor: true }
      })
    },
    {
      id: "PuzzleGoal",
      iconName: "Star",
      type: "PuzzleGoal",
      defaultWidth: 80,
      defaultHeight: 80,
      content: JSON.stringify({
        image_url: goalSvg,
        physics: { isStatic: true, isSensor: true }
      })
    },
    {
      id: "PuzzleFloor",
      iconName: "Image",
      type: "PuzzleFloor",
      defaultWidth: 80,
      defaultHeight: 80,
      content: JSON.stringify({
        image_url: floorSvg,
        physics: { isBackground: true }
      })
    }
  ],
  defaultComponents: [
    // ---- FLOOR TILES (background layer, 10x7 visible area) ----
    // Row 0-6, Col 0-9 — just fill the playable interior (skip wall cells for perf)
    // We'll place floor tiles under the playable area
    ...Array.from({ length: 8 }, (_, row) =>
      Array.from({ length: 10 }, (_, col) => ({
        type: "PuzzleFloor",
        x: col * 80, y: row * 80,
        width: 80, height: 80,
        content: JSON.stringify({ image_url: floorSvg, physics: { isBackground: true } })
      }))
    ).flat(),

    // ---- WALLS (border) ----
    // Top wall row
    ...Array.from({ length: 10 }, (_, i) => ({
      type: "PuzzleWall",
      x: i * 80, y: 0,
      width: 80, height: 80,
      content: JSON.stringify({ image_url: wallSvg, physics: { isStatic: true } })
    })),
    // Bottom wall row (row 7 = y:560, but canvas is 600, so row at y:520)
    ...Array.from({ length: 10 }, (_, i) => ({
      type: "PuzzleWall",
      x: i * 80, y: 520,
      width: 80, height: 80,
      content: JSON.stringify({ image_url: wallSvg, physics: { isStatic: true } })
    })),
    // Left wall column (rows 1-5)
    ...Array.from({ length: 5 }, (_, i) => ({
      type: "PuzzleWall",
      x: 0, y: (i + 1) * 80,
      width: 80, height: 80,
      content: JSON.stringify({ image_url: wallSvg, physics: { isStatic: true } })
    })),
    // Right wall column (rows 1-5)
    ...Array.from({ length: 5 }, (_, i) => ({
      type: "PuzzleWall",
      x: 720, y: (i + 1) * 80,
      width: 80, height: 80,
      content: JSON.stringify({ image_url: wallSvg, physics: { isStatic: true } })
    })),

    // ---- INNER WALLS (obstacles) ----
    { type: "PuzzleWall", x: 240, y: 160, width: 80, height: 80,
      content: JSON.stringify({ image_url: wallSvg, physics: { isStatic: true } }) },
    { type: "PuzzleWall", x: 400, y: 240, width: 80, height: 80,
      content: JSON.stringify({ image_url: wallSvg, physics: { isStatic: true } }) },
    { type: "PuzzleWall", x: 480, y: 160, width: 80, height: 80,
      content: JSON.stringify({ image_url: wallSvg, physics: { isStatic: true } }) },

    // ---- SWITCHES (2 target tiles) ----
    { type: "PuzzleSwitch", x: 560, y: 80, width: 80, height: 80,
      content: JSON.stringify({ image_url: switchSvg, physics: { isStatic: true, isSensor: true } }) },
    { type: "PuzzleSwitch", x: 560, y: 320, width: 80, height: 80,
      content: JSON.stringify({ image_url: switchSvg, physics: { isStatic: true, isSensor: true } }) },

    // ---- PUSHABLE BLOCKS (2 blocks) ----
    { type: "PushBlock", x: 320, y: 160, width: 80, height: 80,
      content: JSON.stringify({ image_url: pushBlockSvg, physics: { gravity: false, isStatic: false } }) },
    { type: "PushBlock", x: 320, y: 320, width: 80, height: 80,
      content: JSON.stringify({ image_url: pushBlockSvg, physics: { gravity: false, isStatic: false } }) },

    // ---- PLAYER ----
    { type: "PuzzlePlayer", x: 160, y: 240, width: 80, height: 80,
      content: JSON.stringify({
        image_url: puzzlePlayerSvg,
        physics: {
          gravity: false,
          isStatic: false
        },
        logic: {
          inputs: {
            ArrowLeft: "MoveLeft",
            ArrowRight: "MoveRight",
            ArrowUp: "MoveUp",
            ArrowDown: "MoveDown"
          },
          interactions: [
            { targetType: "PuzzleGoal", action: "NextScene" }
          ]
        }
      }) },

    // ---- GOAL (exit, appears after all switches activated) ----
    { type: "PuzzleGoal", x: 640, y: 400, width: 80, height: 80,
      content: JSON.stringify({ image_url: goalSvg, physics: { isStatic: true, isSensor: true } }) }
  ]
};
