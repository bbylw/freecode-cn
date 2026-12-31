import { defineConfig } from 'vite-plus';

export default defineConfig({
  build: {
    target: 'es2022',
    rollupOptions: {
      input: {
        main: 'index.html',
        docs: 'docs/index.html',
      },
    },
  },
});
