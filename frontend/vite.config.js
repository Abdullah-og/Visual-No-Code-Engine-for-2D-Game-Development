import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // Ye line zaroori hai

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Tailwind ko yahan activate kiya
  ],
})  