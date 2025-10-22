import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      name: 'QuizGen',
      formats: ['es', 'umd'],
      fileName: (format) => {
        if (format === 'es') return 'quizgen.esm.js';
        if (format === 'umd') return 'quizgen.js';
      }
    },
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        assetFileNames: 'quizgen.[ext]'
      }
    },
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    },
    sourcemap: true
  },
  server: {
    open: '/examples/demo.html'
  }
});
