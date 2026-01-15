import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: 'src',
  publicDir: '../public',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/pages/index.html'),
        cars: resolve(__dirname, 'src/pages/cars.html'),
        carDetail: resolve(__dirname, 'src/pages/car-detail.html'),
        events: resolve(__dirname, 'src/pages/events.html'),
        garage: resolve(__dirname, 'src/pages/garage.html'),
        forum: resolve(__dirname, 'src/pages/forum.html'),
        forumThread: resolve(__dirname, 'src/pages/forum-thread.html'),
        contact: resolve(__dirname, 'src/pages/contact.html'),
      }
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  }
});