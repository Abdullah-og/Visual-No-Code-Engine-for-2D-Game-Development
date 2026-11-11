// --- DUNGEON THEME ASSETS ---
const explorerSvg = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDUwIDUwIEwgMTUgNSBMIDg1IDUgWiIgZmlsbD0iI2ZiYmYyNCIgb3BhY2l0eT0iMC4yIi8+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iMzAiIGZpbGw9IiNkOTc3MDYiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHJlY3QgeD0iMzUiIHk9IjY4IiB3aWR0aD0iMzAiIGhlaWdodD0iMTUiIHJ4PSI1IiBmaWxsPSIjNzgzNTBmIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMyIvPgogIDxjaXJjbGUgY3g9IjUwIiBjeT0iNDYiIHI9IjE4IiBmaWxsPSIjZmJiZjI0IiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMyIvPgogIDxsaW5lIHgxPSI1MCIgeTE9IjI4IiB4Mj0iNTAiIHkyPSI0NiIgc3Ryb2tlPSIjZDk3NzA2IiBzdHJva2Utd2lkdGg9IjQiLz4KICA8Y2lyY2xlIGN4PSIyMCIgY3k9IjUyIiByPSI4IiBmaWxsPSIjZDk3NzA2IiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIvPgogIDxjaXJjbGUgY3g9IjgwIiBjeT0iNTIiIHI9IjgiIGZpbGw9IiNkOTc3MDYiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIyIi8+Cjwvc3ZnPg==';
const dungeonGemSvg = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDUwIDE1IEwgODUgNDUgTCA1MCA4NSBMIDE1IDQ1IFoiIGZpbGw9IiMwNmI2ZDQiIHN0cm9rZT0iIzA4OTFiMiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHBvbHlnb24gcG9pbnRzPSI1MCwxNSA2NSw0NSA1MCw4NSAzNSw0NSIgZmlsbD0iIzIyZDNlZSIgb3BhY2l0eT0iMC41Ii8+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI0NSIgcj0iNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC43Ii8+Cjwvc3ZnPg==';
const dungeonWallSvg = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=';
const stoneFloorSvg = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWUyOTNiIi8+CiAgPGRlZnM+CiAgICA8cGF0dGVybiBpZD0ic3RvbmUtdGlsZSIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPgogICAgICA8cmVjdCB4PSIyIiB5PSIyIiB3aWR0aD0iOTYiIGhlaWdodD0iOTYiIGZpbGw9IiMwZjE3MmEiIHJ4PSI1Ii8+CiAgICAgIDxyZWN0IHg9IjQiIHk9IjQiIHdpZHRoPSI5MiIgaGVpZ2h0PSI5MiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzM0MTU1IiBzdHJva2Utd2lkdGg9IjEiIHJ4PSI0IiBvcGFjaXR5PSIwLjMiLz4KICAgIDwvcGF0dGVybj4KICA8L2RlZnM+CiAgPHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNzdG9uZS10aWxlKSIvPgo8L3N2Zz4=';
const treasureChestSvg = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB4PSIxNSIgeT0iNDUiIHdpZHRoPSI3MCIgaGVpZ2h0PSI0NSIgZmlsbD0iI2I0NTMwOSIgc3Ryb2tlPSIjNzgzNTBmIiBzdHJva2Utd2lkdGg9IjQiIHJ4PSI1Ii8+CiAgPHJlY3QgeD0iMjUiIHk9IjQ1IiB3aWR0aD0iOCIgaGVpZ2h0PSI0NSIgZmlsbD0iI2ZiYmYyNCIvPgogIDxyZWN0IHg9IjY3IiB5PSI0NSIgd2lkdGg9IjgiIGhlaWdodD0iNDUiIGZpbGw9IiNmYmJmMjQiLz4KICA8cGF0aCBkPSJNIDE1IDQ1IEMgMTUgMjAsIDg1IDIwLCA4NSA0NSBaIiBmaWxsPSIjZDk3NzA2IiBzdHJva2U9IiM3ODM1MGYiIHN0cm9rZS13aWR0aD0iNCIvPgogIDxyZWN0IHg9IjQ0IiB5PSI0MCIgd2lkdGg9IjEyIiBoZWlnaHQ9IjE2IiByeD0iMyIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjZmJiZjI0IiBzdHJva2Utd2lkdGg9IjIiLz4KICA8Y2lyY2xlIGN4PSI1MCIgY3k9IjQ2IiByPSIzIiBmaWxsPSIjZmJiZjI0Ii8+Cjwvc3ZnPg==';
const tombGhostSvg = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDIwIDUwIEMgMjAgMjUsIDgwIDI1LCA4MCA1MCBMIDgwIDg1IEwgNjggNzUgTCA1NiA4NSBMIDQ0IDc1IEwgMzIgODUgTCAyMCA3NSBaIiBmaWxsPSIjYzA4NGZjIiBvcGFjaXR5PSIwLjc1IiBzdHJva2U9IiNhODU1ZjciIHN0cm9rZS13aWR0aD0iMyIvPgogIDxjaXJjbGUgY3g9IjQwIiBjeT0iNDUiIHI9IjUiIGZpbGw9IiNlZjQ0NDQiLz4KICA8Y2lyY2xlIGN4PSI2MCIgY3k9IjQ1IiByPSI1IiBmaWxsPSIjZWY0NDQ0Ii8+CiAgPHBhdGggZD0iTSAzNSAzOCBMIDQ1IDQwIE0gNjUgMzggTCA1NSA0MCIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4=';
const trapSpikesSvg = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzMzNDE1NSIgb3BhY2l0eT0iMC4yIi8+CiAgPHBhdGggZD0iTSAxNSA5MCBMIDI1IDIwIEwgMzUgOTAgTSA0NSA5MCBMIDU1IDEwIEwgNjUgOTAgTSA3NSA5MCBMIDg1IDMwIEwgOTUgOTAiIGZpbGw9IiM5NGEzYjgiIHN0cm9rZT0iIzQ3NTU2OSIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CiAgPHJlY3QgeD0iNSIgeT0iODUiIHdpZHRoPSI5MCIgaGVpZ2h0PSIxMCIgZmlsbD0iIzFlMjkzYiIgcng9IjIiLz4KPC9zdmc+';

export const MazeTemplate = {
  id: "maze",
  name: "Dungeon Maze",
  description: "A top-down workspace for dungeon maze escapes.",
  palette: [
    {
      id: "Explorer",
      iconName: "User",
      type: "Player",
      defaultWidth: 40,
      defaultHeight: 40,
      content: JSON.stringify({
        image_url: explorerSvg,
        physics: { gravity: false, collideWorldBounds: true },
        logic: {
          inputs: {
            ArrowLeft: "MoveLeft",
            ArrowRight: "MoveRight",
            ArrowUp: "MoveUp",
            ArrowDown: "MoveDown",
            Space: "Fixed"
          },
          interactions: [
            { targetType: "Coin", action: "AddScore" },
            { targetType: "Enemy", action: "TakeDamage" },
            { targetType: "Spike", action: "GameOver" },
            { targetType: "Portal", action: "NextScene" },
            { targetType: "Platform", action: "Bounce" }
          ]
        }
      })
    },
    {
      id: "DungeonGem",
      iconName: "CircleDollarSign",
      type: "Coin",
      defaultWidth: 20,
      defaultHeight: 20,
      content: JSON.stringify({
        image_url: dungeonGemSvg,
        physics: { isStatic: true, isSensor: true }
      })
    },
    {
      id: "DungeonWall",
      iconName: "Square",
      type: "Platform",
      defaultWidth: 40,
      defaultHeight: 40,
      content: JSON.stringify({
        image_url: dungeonWallSvg,
        physics: { isStatic: true }
      })
    },
    {
      id: "StoneFloor",
      iconName: "Image",
      type: "Background",
      defaultWidth: 800,
      defaultHeight: 600,
      content: JSON.stringify({
        image_url: stoneFloorSvg,
        physics: { isBackground: true }
      })
    },
    {
      id: "TombGhost",
      iconName: "Skull",
      type: "Enemy",
      defaultWidth: 30,
      defaultHeight: 30,
      content: JSON.stringify({
        image_url: tombGhostSvg,
        physics: { gravity: false, isSensor: true },
        ai: { aiMode: "PatrolH", speed: 100, damage: 25, patrolDistance: 150, detectionRadius: 300 }
      })
    },
    {
      id: "TrapSpikes",
      iconName: "Triangle",
      type: "Spike",
      defaultWidth: 30,
      defaultHeight: 30,
      content: JSON.stringify({
        image_url: trapSpikesSvg,
        physics: { isStatic: true, isSensor: true }
      })
    },
    {
      id: "TreasureChest",
      iconName: "Star",
      type: "Portal",
      defaultWidth: 36,
      defaultHeight: 36,
      content: JSON.stringify({
        image_url: treasureChestSvg,
        physics: { isStatic: true, isSensor: true }
      })
    }
  ],
  defaultComponents: [
  {
    "type": "Background",
    "x": 0,
    "y": 0,
    "width": 800,
    "height": 600,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWUyOTNiIi8+CiAgPGRlZnM+CiAgICA8cGF0dGVybiBpZD0ic3RvbmUtdGlsZSIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPgogICAgICA8cmVjdCB4PSIyIiB5PSIyIiB3aWR0aD0iOTYiIGhlaWdodD0iOTYiIGZpbGw9IiMwZjE3MmEiIHJ4PSI1Ii8+CiAgICAgIDxyZWN0IHg9IjQiIHk9IjQiIHdpZHRoPSI5MiIgaGVpZ2h0PSI5MiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzM0MTU1IiBzdHJva2Utd2lkdGg9IjEiIHJ4PSI0IiBvcGFjaXR5PSIwLjMiLz4KICAgIDwvcGF0dGVybj4KICA8L2RlZnM+CiAgPHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNzdG9uZS10aWxlKSIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 0,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 40,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 80,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 120,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 160,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 200,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 240,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 280,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 320,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 360,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 400,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 440,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 480,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 520,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 560,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 600,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 640,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 680,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 720,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 760,
    "y": 0,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 0,
    "y": 40,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 240,
    "y": 40,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 480,
    "y": 40,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 640,
    "y": 40,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 760,
    "y": 40,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 0,
    "y": 80,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 80,
    "y": 80,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 120,
    "y": 80,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 160,
    "y": 80,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 240,
    "y": 80,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 320,
    "y": 80,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 360,
    "y": 80,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 400,
    "y": 80,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 480,
    "y": 80,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 560,
    "y": 80,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 640,
    "y": 80,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 720,
    "y": 80,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 760,
    "y": 80,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 0,
    "y": 120,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 80,
    "y": 120,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 160,
    "y": 120,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 320,
    "y": 120,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 400,
    "y": 120,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 560,
    "y": 120,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 760,
    "y": 120,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 0,
    "y": 160,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 80,
    "y": 160,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 160,
    "y": 160,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 200,
    "y": 160,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 240,
    "y": 160,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 280,
    "y": 160,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 320,
    "y": 160,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 400,
    "y": 160,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 440,
    "y": 160,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 480,
    "y": 160,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 520,
    "y": 160,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 560,
    "y": 160,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 600,
    "y": 160,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 640,
    "y": 160,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 680,
    "y": 160,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 760,
    "y": 160,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 0,
    "y": 200,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 160,
    "y": 200,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 400,
    "y": 200,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 680,
    "y": 200,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 760,
    "y": 200,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 0,
    "y": 240,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 40,
    "y": 240,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 80,
    "y": 240,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 160,
    "y": 240,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 240,
    "y": 240,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 280,
    "y": 240,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 320,
    "y": 240,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 400,
    "y": 240,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 480,
    "y": 240,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 520,
    "y": 240,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 560,
    "y": 240,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 640,
    "y": 240,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 680,
    "y": 240,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 760,
    "y": 240,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 0,
    "y": 280,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 80,
    "y": 280,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 240,
    "y": 280,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 320,
    "y": 280,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 480,
    "y": 280,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 560,
    "y": 280,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 760,
    "y": 280,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 0,
    "y": 320,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 80,
    "y": 320,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 120,
    "y": 320,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 160,
    "y": 320,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 200,
    "y": 320,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 240,
    "y": 320,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 320,
    "y": 320,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 360,
    "y": 320,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 400,
    "y": 320,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 440,
    "y": 320,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 480,
    "y": 320,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 560,
    "y": 320,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 600,
    "y": 320,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 640,
    "y": 320,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 680,
    "y": 320,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 760,
    "y": 320,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 0,
    "y": 360,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 160,
    "y": 360,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 320,
    "y": 360,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 560,
    "y": 360,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 680,
    "y": 360,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 760,
    "y": 360,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 0,
    "y": 400,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 40,
    "y": 400,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 80,
    "y": 400,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 160,
    "y": 400,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 240,
    "y": 400,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 320,
    "y": 400,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 400,
    "y": 400,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 440,
    "y": 400,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 480,
    "y": 400,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 560,
    "y": 400,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 640,
    "y": 400,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 680,
    "y": 400,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 760,
    "y": 400,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 0,
    "y": 440,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 80,
    "y": 440,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 240,
    "y": 440,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 400,
    "y": 440,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 480,
    "y": 440,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 640,
    "y": 440,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 760,
    "y": 440,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 0,
    "y": 480,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 80,
    "y": 480,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 120,
    "y": 480,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 160,
    "y": 480,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 200,
    "y": 480,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 240,
    "y": 480,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 280,
    "y": 480,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 320,
    "y": 480,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 360,
    "y": 480,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 400,
    "y": 480,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 480,
    "y": 480,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 520,
    "y": 480,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 560,
    "y": 480,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 600,
    "y": 480,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 640,
    "y": 480,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 720,
    "y": 480,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 760,
    "y": 480,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 0,
    "y": 520,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 760,
    "y": 520,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 0,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 40,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 80,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 120,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 160,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 200,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 240,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 280,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 320,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 360,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 400,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 440,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 480,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 520,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 560,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 600,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 640,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 680,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 720,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Platform",
    "x": 760,
    "y": 560,
    "width": 40,
    "height": 40,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iMCIgeTE9IjUwIiB4Mj0iMTAwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjUwIiB5MT0iMCIgeDI9IjUwIiB5Mj0iNTAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPGxpbmUgeDE9IjI1IiB5MT0iNTAiIHgyPSIyNSIgeTI9IjEwMCIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8bGluZSB4MT0iNzUiIHkxPSI1MCIgeDI9Ijc1IiB5Mj0iMTAwIiBzdHJva2U9IiMxZTI5M2IiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4=\"}"
  },
  {
    "type": "Player",
    "x": 45,
    "y": 45,
    "width": 30,
    "height": 30,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDUwIDUwIEwgMTUgNSBMIDg1IDUgWiIgZmlsbD0iI2ZiYmYyNCIgb3BhY2l0eT0iMC4yIi8+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iMzAiIGZpbGw9IiNkOTc3MDYiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHJlY3QgeD0iMzUiIHk9IjY4IiB3aWR0aD0iMzAiIGhlaWdodD0iMTUiIHJ4PSI1IiBmaWxsPSIjNzgzNTBmIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMyIvPgogIDxjaXJjbGUgY3g9IjUwIiBjeT0iNDYiIHI9IjE4IiBmaWxsPSIjZmJiZjI0IiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMyIvPgogIDxsaW5lIHgxPSI1MCIgeTE9IjI4IiB4Mj0iNTAiIHkyPSI0NiIgc3Ryb2tlPSIjZDk3NzA2IiBzdHJva2Utd2lkdGg9IjQiLz4KICA8Y2lyY2xlIGN4PSIyMCIgY3k9IjUyIiByPSI4IiBmaWxsPSIjZDk3NzA2IiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIvPgogIDxjaXJjbGUgY3g9IjgwIiBjeT0iNTIiIHI9IjgiIGZpbGw9IiNkOTc3MDYiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIyIi8+Cjwvc3ZnPg==\",\"physics\":{\"gravity\":false,\"collideWorldBounds\":true,\"cameraFollow\":true,\"immovable\":false},\"logic\":{\"inputs\":{\"ArrowLeft\":\"MoveLeft\",\"ArrowRight\":\"MoveRight\",\"ArrowUp\":\"MoveUp\",\"ArrowDown\":\"MoveDown\"},\"interactions\":[{\"targetType\":\"Coin\",\"action\":\"AddScore\"},{\"targetType\":\"Enemy\",\"action\":\"GameOver\"},{\"targetType\":\"Spike\",\"action\":\"GameOver\"},{\"targetType\":\"Portal\",\"action\":\"NextScene\"},{\"targetType\":\"Platform\",\"action\":\"Bounce\"}]}}"
  },
  {
    "type": "Coin",
    "x": 130,
    "y": 130,
    "width": 20,
    "height": 20,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDUwIDE1IEwgODUgNDUgTCA1MCA4NSBMIDE1IDQ1IFoiIGZpbGw9IiMwNmI2ZDQiIHN0cm9rZT0iIzA4OTFiMiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHBvbHlnb24gcG9pbnRzPSI1MCwxNSA2NSw0NSA1MCw4NSAzNSw0NSIgZmlsbD0iIzIyZDNlZSIgb3BhY2l0eT0iMC41Ii8+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI0NSIgcj0iNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC43Ii8+Cjwvc3ZnPg==\",\"physics\":{\"isStatic\":true,\"isSensor\":true}}"
  },
  {
    "type": "Coin",
    "x": 50,
    "y": 330,
    "width": 20,
    "height": 20,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDUwIDE1IEwgODUgNDUgTCA1MCA4NSBMIDE1IDQ1IFoiIGZpbGw9IiMwNmI2ZDQiIHN0cm9rZT0iIzA4OTFiMiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHBvbHlnb24gcG9pbnRzPSI1MCwxNSA2NSw0NSA1MCw4NSAzNSw0NSIgZmlsbD0iIzIyZDNlZSIgb3BhY2l0eT0iMC41Ii8+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI0NSIgcj0iNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC43Ii8+Cjwvc3ZnPg==\",\"physics\":{\"isStatic\":true,\"isSensor\":true}}"
  },
  {
    "type": "Coin",
    "x": 170,
    "y": 530,
    "width": 20,
    "height": 20,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDUwIDE1IEwgODUgNDUgTCA1MCA4NSBMIDE1IDQ1IFoiIGZpbGw9IiMwNmI2ZDQiIHN0cm9rZT0iIzA4OTFiMiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHBvbHlnb24gcG9pbnRzPSI1MCwxNSA2NSw0NSA1MCw4NSAzNSw0NSIgZmlsbD0iIzIyZDNlZSIgb3BhY2l0eT0iMC41Ii8+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI0NSIgcj0iNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC43Ii8+Cjwvc3ZnPg==\",\"physics\":{\"isStatic\":true,\"isSensor\":true}}"
  },
  {
    "type": "Coin",
    "x": 370,
    "y": 50,
    "width": 20,
    "height": 20,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDUwIDE1IEwgODUgNDUgTCA1MCA4NSBMIDE1IDQ1IFoiIGZpbGw9IiMwNmI2ZDQiIHN0cm9rZT0iIzA4OTFiMiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHBvbHlnb24gcG9pbnRzPSI1MCwxNSA2NSw0NSA1MCw4NSAzNSw0NSIgZmlsbD0iIzIyZDNlZSIgb3BhY2l0eT0iMC41Ii8+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI0NSIgcj0iNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC43Ii8+Cjwvc3ZnPg==\",\"physics\":{\"isStatic\":true,\"isSensor\":true}}"
  },
  {
    "type": "Coin",
    "x": 370,
    "y": 330,
    "width": 20,
    "height": 20,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDUwIDE1IEwgODUgNDUgTCA1MCA4NSBMIDE1IDQ1IFoiIGZpbGw9IiMwNmI2ZDQiIHN0cm9rZT0iIzA4OTFiMiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHBvbHlnb24gcG9pbnRzPSI1MCwxNSA2NSw0NSA1MCw4NSAzNSw0NSIgZmlsbD0iIzIyZDNlZSIgb3BhY2l0eT0iMC41Ii8+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI0NSIgcj0iNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC43Ii8+Cjwvc3ZnPg==\",\"physics\":{\"isStatic\":true,\"isSensor\":true}}"
  },
  {
    "type": "Coin",
    "x": 530,
    "y": 130,
    "width": 20,
    "height": 20,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDUwIDE1IEwgODUgNDUgTCA1MCA4NSBMIDE1IDQ1IFoiIGZpbGw9IiMwNmI2ZDQiIHN0cm9rZT0iIzA4OTFiMiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHBvbHlnb24gcG9pbnRzPSI1MCwxNSA2NSw0NSA1MCw4NSAzNSw0NSIgZmlsbD0iIzIyZDNlZSIgb3BhY2l0eT0iMC41Ii8+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI0NSIgcj0iNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC43Ii8+Cjwvc3ZnPg==\",\"physics\":{\"isStatic\":true,\"isSensor\":true}}"
  },
  {
    "type": "Coin",
    "x": 530,
    "y": 450,
    "width": 20,
    "height": 20,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDUwIDE1IEwgODUgNDUgTCA1MCA4NSBMIDE1IDQ1IFoiIGZpbGw9IiMwNmI2ZDQiIHN0cm9rZT0iIzA4OTFiMiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHBvbHlnb24gcG9pbnRzPSI1MCwxNSA2NSw0NSA1MCw4NSAzNSw0NSIgZmlsbD0iIzIyZDNlZSIgb3BhY2l0eT0iMC41Ii8+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI0NSIgcj0iNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC43Ii8+Cjwvc3ZnPg==\",\"physics\":{\"isStatic\":true,\"isSensor\":true}}"
  },
  {
    "type": "Coin",
    "x": 610,
    "y": 210,
    "width": 20,
    "height": 20,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDUwIDE1IEwgODUgNDUgTCA1MCA4NSBMIDE1IDQ1IFoiIGZpbGw9IiMwNmI2ZDQiIHN0cm9rZT0iIzA4OTFiMiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHBvbHlnb24gcG9pbnRzPSI1MCwxNSA2NSw0NSA1MCw4NSAzNSw0NSIgZmlsbD0iIzIyZDNlZSIgb3BhY2l0eT0iMC41Ii8+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI0NSIgcj0iNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC43Ii8+Cjwvc3ZnPg==\",\"physics\":{\"isStatic\":true,\"isSensor\":true}}"
  },
  {
    "type": "Coin",
    "x": 690,
    "y": 450,
    "width": 20,
    "height": 20,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDUwIDE1IEwgODUgNDUgTCA1MCA4NSBMIDE1IDQ1IFoiIGZpbGw9IiMwNmI2ZDQiIHN0cm9rZT0iIzA4OTFiMiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHBvbHlnb24gcG9pbnRzPSI1MCwxNSA2NSw0NSA1MCw4NSAzNSw0NSIgZmlsbD0iIzIyZDNlZSIgb3BhY2l0eT0iMC41Ii8+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI0NSIgcj0iNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC43Ii8+Cjwvc3ZnPg==\",\"physics\":{\"isStatic\":true,\"isSensor\":true}}"
  },
  {
    "type": "Coin",
    "x": 690,
    "y": 50,
    "width": 20,
    "height": 20,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDUwIDE1IEwgODUgNDUgTCA1MCA4NSBMIDE1IDQ1IFoiIGZpbGw9IiMwNmI2ZDQiIHN0cm9rZT0iIzA4OTFiMiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHBvbHlnb24gcG9pbnRzPSI1MCwxNSA2NSw0NSA1MCw4NSAzNSw0NSIgZmlsbD0iIzIyZDNlZSIgb3BhY2l0eT0iMC41Ii8+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI0NSIgcj0iNiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC43Ii8+Cjwvc3ZnPg==\",\"physics\":{\"isStatic\":true,\"isSensor\":true}}"
  },
  {
    "type": "Spike",
    "x": 125,
    "y": 445,
    "width": 30,
    "height": 30,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzMzNDE1NSIgb3BhY2l0eT0iMC4yIi8+CiAgPHBhdGggZD0iTSAxNSA5MCBMIDI1IDIwIEwgMzUgOTAgTSA0NSA5MCBMIDU1IDEwIEwgNjUgOTAgTSA3NSA5MCBMIDg1IDMwIEwgOTUgOTAiIGZpbGw9IiM5NGEzYjgiIHN0cm9rZT0iIzQ3NTU2OSIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CiAgPHJlY3QgeD0iNSIgeT0iODUiIHdpZHRoPSI5MCIgaGVpZ2h0PSIxMCIgZmlsbD0iIzFlMjkzYiIgcng9IjIiLz4KPC9zdmc+\"}"
  },
  {
    "type": "Spike",
    "x": 285,
    "y": 285,
    "width": 30,
    "height": 30,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzMzNDE1NSIgb3BhY2l0eT0iMC4yIi8+CiAgPHBhdGggZD0iTSAxNSA5MCBMIDI1IDIwIEwgMzUgOTAgTSA0NSA5MCBMIDU1IDEwIEwgNjUgOTAgTSA3NSA5MCBMIDg1IDMwIEwgOTUgOTAiIGZpbGw9IiM5NGEzYjgiIHN0cm9rZT0iIzQ3NTU2OSIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CiAgPHJlY3QgeD0iNSIgeT0iODUiIHdpZHRoPSI5MCIgaGVpZ2h0PSIxMCIgZmlsbD0iIzFlMjkzYiIgcng9IjIiLz4KPC9zdmc+\"}"
  },
  {
    "type": "Spike",
    "x": 445,
    "y": 125,
    "width": 30,
    "height": 30,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzMzNDE1NSIgb3BhY2l0eT0iMC4yIi8+CiAgPHBhdGggZD0iTSAxNSA5MCBMIDI1IDIwIEwgMzUgOTAgTSA0NSA5MCBMIDU1IDEwIEwgNjUgOTAgTSA3NSA5MCBMIDg1IDMwIEwgOTUgOTAiIGZpbGw9IiM5NGEzYjgiIHN0cm9rZT0iIzQ3NTU2OSIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CiAgPHJlY3QgeD0iNSIgeT0iODUiIHdpZHRoPSI5MCIgaGVpZ2h0PSIxMCIgZmlsbD0iIzFlMjkzYiIgcng9IjIiLz4KPC9zdmc+\"}"
  },
  {
    "type": "Spike",
    "x": 605,
    "y": 445,
    "width": 30,
    "height": 30,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzMzNDE1NSIgb3BhY2l0eT0iMC4yIi8+CiAgPHBhdGggZD0iTSAxNSA5MCBMIDI1IDIwIEwgMzUgOTAgTSA0NSA5MCBMIDU1IDEwIEwgNjUgOTAgTSA3NSA5MCBMIDg1IDMwIEwgOTUgOTAiIGZpbGw9IiM5NGEzYjgiIHN0cm9rZT0iIzQ3NTU2OSIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CiAgPHJlY3QgeD0iNSIgeT0iODUiIHdpZHRoPSI5MCIgaGVpZ2h0PSIxMCIgZmlsbD0iIzFlMjkzYiIgcng9IjIiLz4KPC9zdmc+\"}"
  },
  {
    "type": "Enemy",
    "x": 205,
    "y": 205,
    "width": 30,
    "height": 30,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDIwIDUwIEMgMjAgMjUsIDgwIDI1LCA4MCA1MCBMIDgwIDg1IEwgNjggNzUgTCA1NiA4NSBMIDQ0IDc1IEwgMzIgODUgTCAyMCA3NSBaIiBmaWxsPSIjYzA4NGZjIiBvcGFjaXR5PSIwLjc1IiBzdHJva2U9IiNhODU1ZjciIHN0cm9rZS13aWR0aD0iMyIvPgogIDxjaXJjbGUgY3g9IjQwIiBjeT0iNDUiIHI9IjUiIGZpbGw9IiNlZjQ0NDQiLz4KICA8Y2lyY2xlIGN4PSI2MCIgY3k9IjQ1IiByPSI1IiBmaWxsPSIjZWY0NDQ0Ii8+CiAgPHBhdGggZD0iTSAzNSAzOCBMIDQ1IDQwIE0gNjUgMzggTCA1NSA0MCIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4=\",\"physics\":{\"patrolAxis\":\"X\"},\"ai\":{\"aiMode\":\"PatrolH\",\"speed\":100,\"damage\":25,\"patrolDistance\":150,\"detectionRadius\":300}}"
  },
  {
    "type": "Enemy",
    "x": 365,
    "y": 365,
    "width": 30,
    "height": 30,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDIwIDUwIEMgMjAgMjUsIDgwIDI1LCA4MCA1MCBMIDgwIDg1IEwgNjggNzUgTCA1NiA4NSBMIDQ0IDc1IEwgMzIgODUgTCAyMCA3NSBaIiBmaWxsPSIjYzA4NGZjIiBvcGFjaXR5PSIwLjc1IiBzdHJva2U9IiNhODU1ZjciIHN0cm9rZS13aWR0aD0iMyIvPgogIDxjaXJjbGUgY3g9IjQwIiBjeT0iNDUiIHI9IjUiIGZpbGw9IiNlZjQ0NDQiLz4KICA8Y2lyY2xlIGN4PSI2MCIgY3k9IjQ1IiByPSI1IiBmaWxsPSIjZWY0NDQ0Ii8+CiAgPHBhdGggZD0iTSAzNSAzOCBMIDQ1IDQwIE0gNjUgMzggTCA1NSA0MCIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4=\",\"physics\":{\"patrolAxis\":\"Y\"},\"ai\":{\"aiMode\":\"PatrolV\",\"speed\":100,\"damage\":25,\"patrolDistance\":150,\"detectionRadius\":300}}"
  },
  {
    "type": "Enemy",
    "x": 525,
    "y": 285,
    "width": 30,
    "height": 30,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDIwIDUwIEMgMjAgMjUsIDgwIDI1LCA4MCA1MCBMIDgwIDg1IEwgNjggNzUgTCA1NiA4NSBMIDQ0IDc1IEwgMzIgODUgTCAyMCA3NSBaIiBmaWxsPSIjYzA4NGZjIiBvcGFjaXR5PSIwLjc1IiBzdHJva2U9IiNhODU1ZjciIHN0cm9rZS13aWR0aD0iMyIvPgogIDxjaXJjbGUgY3g9IjQwIiBjeT0iNDUiIHI9IjUiIGZpbGw9IiNlZjQ0NDQiLz4KICA8Y2lyY2xlIGN4PSI2MCIgY3k9IjQ1IiByPSI1IiBmaWxsPSIjZWY0NDQ0Ii8+CiAgPHBhdGggZD0iTSAzNSAzOCBMIDQ1IDQwIE0gNjUgMzggTCA1NSA0MCIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4=\",\"physics\":{\"patrolAxis\":\"X\"},\"ai\":{\"aiMode\":\"PatrolH\",\"speed\":100,\"damage\":25,\"patrolDistance\":150,\"detectionRadius\":300}}"
  },
  {
    "type": "Enemy",
    "x": 685,
    "y": 125,
    "width": 30,
    "height": 30,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDIwIDUwIEMgMjAgMjUsIDgwIDI1LCA4MCA1MCBMIDgwIDg1IEwgNjggNzUgTCA1NiA4NSBMIDQ0IDc1IEwgMzIgODUgTCAyMCA3NSBaIiBmaWxsPSIjYzA4NGZjIiBvcGFjaXR5PSIwLjc1IiBzdHJva2U9IiNhODU1ZjciIHN0cm9rZS13aWR0aD0iMyIvPgogIDxjaXJjbGUgY3g9IjQwIiBjeT0iNDUiIHI9IjUiIGZpbGw9IiNlZjQ0NDQiLz4KICA8Y2lyY2xlIGN4PSI2MCIgY3k9IjQ1IiByPSI1IiBmaWxsPSIjZWY0NDQ0Ii8+CiAgPHBhdGggZD0iTSAzNSAzOCBMIDQ1IDQwIE0gNjUgMzggTCA1NSA0MCIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4=\",\"physics\":{\"patrolAxis\":\"Y\"},\"ai\":{\"aiMode\":\"PatrolV\",\"speed\":100,\"damage\":25,\"patrolDistance\":150,\"detectionRadius\":300}}"
  },
  {
    "type": "Portal",
    "x": 722,
    "y": 522,
    "width": 36,
    "height": 36,
    "content": "{\"image_url\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cmVjdCB4PSIxNSIgeT0iNDUiIHdpZHRoPSI3MCIgaGVpZ2h0PSI0NSIgZmlsbD0iI2I0NTMwOSIgc3Ryb2tlPSIjNzgzNTBmIiBzdHJva2Utd2lkdGg9IjQiIHJ4PSI1Ii8+CiAgPHJlY3QgeD0iMjUiIHk9IjQ1IiB3aWR0aD0iOCIgaGVpZ2h0PSI0NSIgZmlsbD0iI2ZiYmYyNCIvPgogIDxyZWN0IHg9IjY3IiB5PSI0NSIgd2lkdGg9IjgiIGhlaWdodD0iNDUiIGZpbGw9IiNmYmJmMjQiLz4KICA8cGF0aCBkPSJNIDE1IDQ1IEMgMTUgMjAsIDg1IDIwLCA4NSA0NSBaIiBmaWxsPSIjZDk3NzA2IiBzdHJva2U9IiM3ODM1MGYiIHN0cm9rZS13aWR0aD0iNCIvPgogIDxyZWN0IHg9IjQ0IiB5PSI0MCIgd2lkdGg9IjEyIiBoZWlnaHQ9IjE2IiByeD0iMyIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjZmJiZjI0IiBzdHJva2Utd2lkdGg9IjIiLz4KICA8Y2lyY2xlIGN4PSI1MCIgY3k9IjQ2IiByPSIzIiBmaWxsPSIjZmJiZjI0Ii8+Cjwvc3ZnPg==\"}"
  }
]
};
