import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages 子路径发布：<用户名>.github.io/<仓库名>/
  base: '/christmas-tree/',
})
