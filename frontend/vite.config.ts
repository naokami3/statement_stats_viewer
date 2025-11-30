import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Dockerの外からアクセスできるようにする
    port: 3000, // ポートを3000番に固定する
  },
})
