const heroSvg = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICAgIDxjaXJjbGUgY3g9IjUwIiBjeT0iNTAiIHI9IjM1IiBmaWxsPSIjMWUxYjRiIiBzdHJva2U9IiMwNmI2ZDQiIHN0cm9rZS13aWR0aD0iNCIvPgogICAgPHJlY3QgeD0iMjUiIHk9IjM4IiB3aWR0aD0iNTAiIGhlaWdodD0iMTYiIHJ4PSI4IiBmaWxsPSIjMDZiNmQ0Ii8+CiAgICA8Y2lyY2xlIGN4PSI0MCIgY3k9IjQ2IiByPSIzIiBmaWxsPSIjZmZmZmZmIi8+CiAgICA8Y2lyY2xlIGN4PSI2MCIgY3k9IjQ2IiByPSIzIiBmaWxsPSIjZmZmZmZmIi8+CiAgICA8cGF0aCBkPSJNIDQwIDE1IEwgMzAgNSIgc3Ryb2tlPSIjMDZiNmQ0IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgogICAgPHBhdGggZD0iTSA2MCAxNSBMIDcwIDUiIHN0cm9rZT0iIzA2YjZkNCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KICAgIDxwYXRoIGQ9Ik0gMzUgODAgUSA1MCA5NSA2NSA4MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZjQzZjVlIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgogIDwvc3ZnPg==';

const energyCoreSvg = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICAgIDxjaXJjbGUgY3g9IjUwIiBjeT0iNTAiIHI9IjI1IiBmaWxsPSIjMTBiOTgxIiBvcGFjaXR5PSIwLjMiLz4KICAgIDxjaXJjbGUgY3g9IjUwIiBjeT0iNTAiIHI9IjE4IiBmaWxsPSIjMzRkMzk5IiBzdHJva2U9IiMxMGI5ODEiIHN0cm9rZS13aWR0aD0iMyIvPgogICAgPGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iOCIgZmlsbD0iI2E3ZjNkMCIvPgogICAgPHBhdGggZD0iTSA1MCAxNSBMIDUwIDg1IE0gMTUgNTAgTCA4NSA1MCIgc3Ryb2tlPSIjYTdmM2QwIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuNSIvPgogIDwvc3ZnPg==';

const neonPlatformSvg = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgNDAiIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiPgogICAgPHJlY3Qgd2lkdGg9IjIwMCIgaGVpZ2h0PSI0MCIgZmlsbD0iIzBmMTcyYSIgc3Ryb2tlPSIjMWUyOTNiIiBzdHJva2Utd2lkdGg9IjMiLz4KICAgIDxsaW5lIHgxPSIwIiB5MT0iNSIgeDI9IjIwMCIgeTI9IjUiIHN0cm9rZT0iIzA2YjZkNCIgc3Ryb2tlLXdpZHRoPSIzIi8+CiAgICA8bGluZSB4MT0iMCIgeTE9IjM1IiB4Mj0iMjAwIiB5Mj0iMzUiIHN0cm9rZT0iIzA2YjZkNCIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICA8cGF0aCBkPSJNIDEwIDE1IEwgMzAgMzAgTSA1MCAxNSBMIDcwIDMwIE0gOTAgMTUgTCAxMTAgMzAgTSAxMzAgMTUgTCAxNTAgMzAgTSAxNzAgMTUgTCAxOTAgMzAiIHN0cm9rZT0iIzFlMjkzYiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPC9zdmc+';

const cityGridSvg = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIj4KICAgIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiMwMjA2MTciLz4KICAgIDxkZWZzPgogICAgICA8cGF0dGVybiBpZD0ic2t5Z3JpZCIgd2lkdGg9IjgwIiBoZWlnaHQ9IjgwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KICAgICAgICA8cmVjdCB3aWR0aD0iODAiIGhlaWdodD0iODAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzFlMWI0YiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgICAgICAgPGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iMSIgZmlsbD0iIzM4YmRmOCIgb3BhY2l0eT0iMC40Ii8+CiAgICAgIDwvcGF0dGVybj4KICAgIDwvZGVmcz4KICAgIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc2t5Z3JpZCkiLz4KICAgIDwhLS0gRGlzdGFudCBuZW9uIHRvd2VycyAtLT4KICAgIDxwYXRoIGQ9Ik0gNTAgNjAwIEwgNTAgNDAwIEwgMTIwIDQwMCBMIDEyMCA2MDAgTSAyMDAgNjAwIEwgMjAwIDM1MCBMIDI4MCAzNTAgTCAyODAgNjAwIE0gNDUwIDYwMCBMIDQ1MCA0NTAgTCA1MjAgNDUwIEwgNTIwIDYwMCBNIDYwMCA2MDAgTCA2MDAgMzAwIEwgNzAwIDMwMCBMIDcwMCA2MDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzA2YjZkNCIgc3Ryb2tlLXdpZHRoPSIxIiBvcGFjaXR5PSIwLjE1Ii8+CiAgPC9zdmc+';

const cyberDroneSvg = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICAgIDxjaXJjbGUgY3g9IjUwIiBjeT0iNDAiIHI9IjIwIiBmaWxsPSIjMzM0MTU1IiBzdHJva2U9IiNmNDNmNWUiIHN0cm9rZS13aWR0aD0iMyIvPgogICAgPHJlY3QgeD0iNDAiIHk9IjM1IiB3aWR0aD0iMjAiIGhlaWdodD0iOCIgcng9IjQiIGZpbGw9IiNmNDNmNWUiLz4KICAgIDxsaW5lIHgxPSIyMCIgeTE9IjQwIiB4Mj0iODAiIHkyPSI0MCIgc3Ryb2tlPSIjZjQzZjVlIiBzdHJva2Utd2lkdGg9IjQiLz4KICAgIDxjaXJjbGUgY3g9IjIwIiBjeT0iNDAiIHI9IjYiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y0M2Y1ZSIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgICA8Y2lyY2xlIGN4PSI4MCIgY3k9IjQwIiByPSI2IiBmaWxsPSIjMWUyOTNiIiBzdHJva2U9IiNmNDNmNWUiIHN0cm9rZS13aWR0aD0iMiIvPgogICAgPHBhdGggZD0iTSA0NSA2MCBMIDM1IDgwIE0gNTUgNjAgTCA2NSA4MCIgc3Ryb2tlPSIjZjQzZjVlIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgogIDwvc3ZnPg==';

const hazardBeamSvg = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICAgIDwhLS0gTGFzZXIgZW1pdHRlciBiYXNlIC0tPgogICAgPHBhdGggZD0iTSAyMCA5MCBMIDUwIDUwIEwgODAgOTAgWiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjZjQzZjVlIiBzdHJva2Utd2lkdGg9IjMiLz4KICAgIDxjaXJjbGUgY3g9IjUwIiBjeT0iNTUiIHI9IjgiIGZpbGw9IiNmNDNmNWUiLz4KICAgIDwhLS0gQ3JhY2tsaW5nIHBsYXNtYSBlZmZlY3QgLS0+CiAgICA8cGF0aCBkPSJNIDUwIDUwIEwgNDAgMjUgTCA2MCAxMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZjQzZjVlIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgogICAgPHBhdGggZD0iTSA1MCA1MCBMIDYwIDMwIEwgNDUgNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZjU5ZTBiIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuOCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgPC9zdmc+';

const warpGateSvg = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICAgIDxjaXJjbGUgY3g9IjUwIiBjeT0iNTAiIHI9IjQwIiBmaWxsPSJub25lIiBzdHJva2U9IiNhODU1ZjciIHN0cm9rZS13aWR0aD0iNiIgc3Ryb2tlLWRhc2hhcnJheT0iMTAgNSIvPgogICAgPGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iMzAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzA2YjZkNCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtZGFzaGFycmF5PSI1IDUiLz4KICAgIDxjaXJjbGUgY3g9IjUwIiBjeT0iNTAiIHI9IjIwIiBmaWxsPSIjMWUxYjRiIiBzdHJva2U9IiNlYzQ4OTkiIHN0cm9rZS13aWR0aD0iMyIvPgogICAgPHBhdGggZD0iTSA1MCA1MCBMIDUwIDIwIE0gNTAgNTAgTCA4MCA1MCBNIDUwIDUwIEwgNTAgODAgTSA1MCA1MCBMIDIwIDUwIiBzdHJva2U9IiNlYzQ4OTkiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iMC41Ii8+CiAgPC9zdmc+';

export const PlatformerTemplate = {
  id: "platformer",
  name: "Neon Platformer",
  description: "A fast-paced sci-fi platformer across futuristic neon grids.",
  palette: [
    {
      id: "Hero",
      iconName: "User",
      type: "Player",
      defaultWidth: 64,
      defaultHeight: 64,
      content: JSON.stringify({
        image_url: heroSvg,
        physics: { gravity: true, collideWorldBounds: true },
        logic: {
          inputs: {
            ArrowLeft: "MoveLeft",
            ArrowRight: "MoveRight",
            ArrowUp: "Jump",
            ArrowDown: "Fixed",
            Space: "Jump"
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
      id: "EnergyCore",
      iconName: "CircleDollarSign",
      type: "Coin",
      defaultWidth: 32,
      defaultHeight: 32,
      content: JSON.stringify({
        image_url: energyCoreSvg,
        physics: { isStatic: true, isSensor: true }
      })
    },
    {
      id: "NeonPlatform",
      iconName: "Square",
      type: "Platform",
      defaultWidth: 200,
      defaultHeight: 40,
      content: JSON.stringify({
        image_url: neonPlatformSvg,
        physics: { isStatic: true }
      })
    },
    {
      id: "CityGrid",
      iconName: "Image",
      type: "Background",
      defaultWidth: 800,
      defaultHeight: 600,
      content: JSON.stringify({
        image_url: cityGridSvg,
        physics: { isBackground: true }
      })
    },
    {
      id: "CyberDrone",
      iconName: "Skull",
      type: "Enemy",
      defaultWidth: 50,
      defaultHeight: 50,
      content: JSON.stringify({
        image_url: cyberDroneSvg,
        physics: { gravity: false, isSensor: true }
      })
    },
    {
      id: "HazardBeam",
      iconName: "Triangle",
      type: "Spike",
      defaultWidth: 64,
      defaultHeight: 32,
      content: JSON.stringify({
        image_url: hazardBeamSvg,
        physics: { isStatic: true, isSensor: true }
      })
    },
    {
      id: "WarpGate",
      iconName: "Star",
      type: "Portal",
      defaultWidth: 60,
      defaultHeight: 60,
      content: JSON.stringify({
        image_url: warpGateSvg,
        physics: { isStatic: true, isSensor: true }
      })
    }
  ],
  defaultComponents: [
    {
      type: "Background",
      x: 0,
      y: 0,
      width: 800,
      height: 600,
      content: JSON.stringify({ image_url: cityGridSvg })
    },
    {
      type: "Platform",
      x: 0,
      y: 540,
      width: 800,
      height: 60,
      content: JSON.stringify({ image_url: neonPlatformSvg })
    },
    {
      type: "Platform",
      x: 400,
      y: 420,
      width: 200,
      height: 40,
      content: JSON.stringify({ image_url: neonPlatformSvg })
    },
    {
      type: "Platform",
      x: 180,
      y: 300,
      width: 160,
      height: 40,
      content: JSON.stringify({ image_url: neonPlatformSvg })
    },
    {
      type: "Platform",
      x: 480,
      y: 200,
      width: 180,
      height: 40,
      content: JSON.stringify({ image_url: neonPlatformSvg })
    },
    {
      type: "Player",
      x: 50,
      y: 400,
      width: 64,
      height: 64,
      content: JSON.stringify({
        image_url: heroSvg,
        physics: {
          gravity: true,
          collideWorldBounds: true,
          cameraFollow: true,
          immovable: false
        },
        logic: {
          inputs: {
            ArrowLeft: "MoveLeft",
            ArrowRight: "MoveRight",
            ArrowUp: "Jump",
            ArrowDown: "Fixed",
            Space: "Jump"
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
      type: "Coin",
      x: 450,
      y: 350,
      width: 32,
      height: 32,
      content: JSON.stringify({ image_url: energyCoreSvg })
    },
    {
      type: "Coin",
      x: 550,
      y: 350,
      width: 32,
      height: 32,
      content: JSON.stringify({ image_url: energyCoreSvg })
    },
    {
      type: "Coin",
      x: 240,
      y: 230,
      width: 32,
      height: 32,
      content: JSON.stringify({ image_url: energyCoreSvg })
    },
    {
      type: "Enemy",
      x: 500,
      y: 490,
      width: 50,
      height: 50,
      content: JSON.stringify({ image_url: cyberDroneSvg })
    },
    {
      type: "Spike",
      x: 530,
      y: 168,
      width: 64,
      height: 32,
      content: JSON.stringify({ image_url: hazardBeamSvg })
    },
    {
      type: "Portal",
      x: 540,
      y: 100,
      width: 60,
      height: 60,
      content: JSON.stringify({ image_url: warpGateSvg })
    }
  ]
};
