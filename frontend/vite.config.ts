
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig(({ mode }) => {
  const isAndroid = mode === 'android'

  return {
    plugins: [vue()],
    base: isAndroid ? './' : '/static/',

    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },

    build: {
      outDir: isAndroid ? 'dist' : '../static',
      emptyOutDir: isAndroid,
      assetsDir: 'assets',
      sourcemap: false,
    },

    server: {
      host: '0.0.0.0',
      allowedHosts: true,
      port: 5173,
      proxy: {
        '/api': {
          target: 'http://localhost:8765',
          changeOrigin: true,
        },
      },
    },
  }
})
