const playerSvg = `data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSIzMCIgZmlsbD0iI2ZjYTVhNSIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8cGF0aCBkPSJNIDIwIDQwIFEgNTAgMTAgODAgNDAgWiIgZmlsbD0iI2VmNDQ0NCIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8cGF0aCBkPSJNIDE1IDQwIEwgODUgNDAiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSI4IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KICA8Y2lyY2xlIGN4PSI0MCIgY3k9IjQ1IiByPSI1IiBmaWxsPSIjMDAwIi8+CiAgPGNpcmNsZSBjeD0iNjAiIGN5PSI0NSIgcj0iNSIgZmlsbD0iIzAwMCIvPgogIDxwYXRoIGQ9Ik0gNDAgNjAgUSA1MCA3MCA2MCA2MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgogIDxwYXRoIGQ9Ik0gNDAgODAgTCAzMCA5NSBMIDQ1IDk1IFoiIGZpbGw9IiMzYjgyZjYiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIzIi8+CiAgPHBhdGggZD0iTSA2MCA4MCBMIDcwIDk1IEwgNTUgOTUgWiIgZmlsbD0iIzNiODJmNiIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjMiLz4KPC9zdmc+`;

const coinSvg = `data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0MCIgZmlsbD0iI2VhYjMwOCIgc3Ryb2tlPSIjY2E4YTA0IiBzdHJva2Utd2lkdGg9IjgiLz4KICA8Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSIyNSIgZmlsbD0iI2ZkZTA0NyIgc3Ryb2tlPSIjY2E4YTA0IiBzdHJva2Utd2lkdGg9IjQiLz4KICA8cGF0aCBkPSJNIDQ1IDM1IEwgNTUgMzUgTCA1NSA2NSBMIDQ1IDY1IFoiIGZpbGw9IiNjYThhMDQiLz4KPC9zdmc+`;

export const platformSvg = `data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgNDAiIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiPgogIDxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iNDAiIGZpbGw9IiM4QjQ1MTMiIHN0cm9rZT0iIzVDMkUwQiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHBhdGggZD0iTSAwIDAgTCAyMCAxNSBMIDQwIDAgTCA2MCAxNSBMIDgwIDAgTCAxMDAgMTUgTCAxMjAgMCBMIDE0MCAxNSBMIDE2MCAwIEwgMTgwIDE1IEwgMjAwIDAgTCAyMDAgMTAgTCAwIDEwIFoiIGZpbGw9IiMyMmM1NWUiIHN0cm9rZT0iIzE2NjUzNCIgc3Ryb2tlLXdpZHRoPSIyIi8+Cjwvc3ZnPg==`;

export const groundSvg = `data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4MDAgNjAiIHByZXNlcnZlQXNwZWN0UmF0aW89Im5vbmUiPgogIDxyZWN0IHdpZHRoPSI4MDAiIGhlaWdodD0iNjAiIGZpbGw9IiM4QjQ1MTMiIHN0cm9rZT0iIzVDMkUwQiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CiAgPHBhdGggZD0iTSAwIDAgTCAyMCAxNSBMIDQwIDAgTCA2MCAxNSBMIDgwIDAgTCAxMDAgMTUgTCAxMjAgMCBMIDE0MCAxNSBMIDE2MCAwIEwgMTgwIDE1IEwgMjAwIDAgTCAyMjAgMTUgTCAyNDAgMCBMIDI2MCAxNSBMIDI4MCAwIEwgMzAwIDE1IEwgMzIwIDAgTCAzNDAgMTUgTCAzNjAgMCBMIDM4MCAxNSBMIDQwMCAwIEwgNDIwIDE1IEwgNDQwIDAgTCA0NjAgMTUgTCA0ODAgMCBMIDUwMCAxNSBMIDUyMCAwIEwgNTQwIDE1IEwgNTYwIDAgTCA1ODAgMTUgTCA2MDAgMCBMIDYyMCAxNSBMIDY0MCAwIEwgNjYwIDE1IEwgNjgwIDAgTCA3MDAgMTUgTCA3MjAgMCBMIDc0MCAxNSBMIDc2MCAwIEwgNzgwIDE1IEwgODAwIDAgTCA4MDAgMTIgTCAwIDEyIFoiIGZpbGw9IiMyMmM1NWUiIHN0cm9rZT0iIzE2NjUzNCIgc3Ryb2tlLXdpZHRoPSIyIi8+Cjwvc3ZnPg==`;

const bgSvg = `data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMmU3ZDMyIi8+CiAgPGRlZnM+CiAgICA8cGF0dGVybiBpZD0idGlsZXMiIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CiAgICAgIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMWI1ZTIwIiBzdHJva2Utd2lkdGg9IjQiLz4KICAgICAgPHJlY3QgeD0iMTAiIHk9IjEwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHJ4PSIxNSIgZmlsbD0iIzM4OGUzYyIgc3Ryb2tlPSIjMWI1ZTIwIiBzdHJva2Utd2lkdGg9IjIiLz4KICAgIDwvcGF0dGVybj4KICA8L2RlZnM+CiAgPHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCN0aWxlcykiLz4KPC9zdmc+`;

const enemySvg = `data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDIwIDgwIFEgNTAgMTAgODAgODAgWiIgZmlsbD0iI2E4YTJiZSIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8cGF0aCBkPSJNIDEwIDgwIEwgOTAgODAgTCA5MCA5NSBMIDEwIDk1IFoiIGZpbGw9IiMwMDAiLz4KICA8Y2lyY2xlIGN4PSI0MCIgY3k9IjU1IiByPSI1IiBmaWxsPSIjMDAwIi8+CiAgPGNpcmNsZSBjeD0iNjAiIGN5PSI1NSIgcj0iNSIgZmlsbD0iIzAwMCIvPgogIDxwYXRoIGQ9Ik0gMzUgNDUgTCA0NSA1MCBNIDY1IDQ1IEwgNTUgNTAiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPC9zdmc+`;

const spikeSvg = `data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDEwIDkwIEwgMzAgMjAgTCA1MCA5MCBMIDcwIDIwIEwgOTAgOTAgWiIgZmlsbD0iI2QxZDVkYiIgc3Ryb2tlPSIjNGI1NTYzIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+`;

const portalSvg = `data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj4KICA8cGF0aCBkPSJNIDUwIDEwIEwgNjAgNDAgTCA5MCA0MCBMIDY1IDYwIEwgNzUgOTAgTCA1MCA3MCBMIDI1IDkwIEwgMzUgNjAgTCAxMCA0MCBMIDQwIDQwIFoiIGZpbGw9IiNmYWNjMTUiIHN0cm9rZT0iI2NhOGEwNCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPg==`;

export const CoinCollectorTemplate = {
  id: "coin_collector",
  name: "Classic Coin Collector",
  description: "A bright, classic 2D platformer with cartoon graphics.",
  palette: [
    {
      id: "Player",
      iconName: "User",
      type: "Player",
      defaultWidth: 64,
      defaultHeight: 64,
      content: JSON.stringify({
        image_url: playerSvg,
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
      id: "Coin",
      iconName: "CircleDollarSign",
      type: "Coin",
      defaultWidth: 32,
      defaultHeight: 32,
      content: JSON.stringify({
        image_url: coinSvg,
        physics: { isStatic: true, isSensor: true }
      })
    },
    {
      id: "Platform",
      iconName: "Square",
      type: "Platform",
      defaultWidth: 200,
      defaultHeight: 40,
      content: JSON.stringify({
        image_url: platformSvg,
        physics: { isStatic: true }
      })
    },
    {
      id: "Background",
      iconName: "Image",
      type: "Background",
      defaultWidth: 800,
      defaultHeight: 600,
      content: JSON.stringify({
        image_url: bgSvg,
        physics: { isBackground: true }
      })
    },
    {
      id: "Enemy",
      iconName: "Skull",
      type: "Enemy",
      defaultWidth: 50,
      defaultHeight: 50,
      content: JSON.stringify({
        image_url: enemySvg,
        physics: { gravity: false, isSensor: true }
      })
    },
    {
      id: "Spike",
      iconName: "Triangle",
      type: "Spike",
      defaultWidth: 64,
      defaultHeight: 32,
      content: JSON.stringify({
        image_url: spikeSvg,
        physics: { isStatic: true, isSensor: true }
      })
    },
    {
      id: "Portal",
      iconName: "Star",
      type: "Portal",
      defaultWidth: 60,
      defaultHeight: 60,
      content: JSON.stringify({
        image_url: portalSvg,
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
      content: JSON.stringify({ image_url: bgSvg })
    },
    {
      type: "Platform",
      x: 0,
      y: 540,
      width: 800,
      height: 60,
      content: JSON.stringify({ image_url: groundSvg })
    },
    {
      type: "Platform",
      x: 400,
      y: 420,
      width: 200,
      height: 40,
      content: JSON.stringify({ image_url: platformSvg })
    },
    {
      type: "Platform",
      x: 200,
      y: 300,
      width: 150,
      height: 40,
      content: JSON.stringify({ image_url: platformSvg })
    },
    {
      type: "Player",
      x: 50,
      y: 400,
      width: 64,
      height: 64,
      content: JSON.stringify({
        image_url: playerSvg,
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
      content: JSON.stringify({ image_url: coinSvg })
    },
    {
      type: "Coin",
      x: 550,
      y: 350,
      width: 32,
      height: 32,
      content: JSON.stringify({ image_url: coinSvg })
    },
    {
      type: "Coin",
      x: 250,
      y: 200,
      width: 32,
      height: 32,
      content: JSON.stringify({ image_url: coinSvg })
    },
    {
      type: "Enemy",
      x: 500,
      y: 490,
      width: 50,
      height: 50,
      content: JSON.stringify({ image_url: enemySvg })
    },
    {
      type: "Spike",
      x: 480,
      y: 388,
      width: 64,
      height: 32,
      content: JSON.stringify({ image_url: spikeSvg })
    },
    {
      type: "Portal",
      x: 250,
      y: 100,
      width: 60,
      height: 60,
      content: JSON.stringify({ image_url: portalSvg })
    }
  ]
};