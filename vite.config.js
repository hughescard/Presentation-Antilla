import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    host: '0.0.0.0',
    watch: {
      // Avoid exhausting Linux inotify watchers on mounted volumes.
      usePolling: true,
      interval: 500,
    },
  },
})
