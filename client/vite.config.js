import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from "@tailwindcss/vite";
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
   server: {
    host: "0.0.0.0",
    port: 5173,
    allowedHosts: [
      "https://dvv9d9f5-5173.inc1.devtunnels.ms/",
    ],
  },
})
