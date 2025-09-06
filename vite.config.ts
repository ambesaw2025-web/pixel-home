import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Force WASM version for Android compatibility
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    esbuildOptions: {
      // Use WASM version of esbuild
      wasm: true,
    },
  },
  build: {
    // Use simpler build process for Android
    minify: false,
    rollupOptions: {
      // Disable some problematic optimizations
      treeshake: false
    }
  },
  server: {
    // Force specific host settings
    host: '127.0.0.1',
    port: 3000
  }
})
