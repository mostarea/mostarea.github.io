import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' lets the same build work on Firebase Hosting, Vercel and GitHub Pages.
export default defineConfig({
  base: './',
  plugins: [react()],
});
