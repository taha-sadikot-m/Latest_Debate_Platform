
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react({
      tsDecorators: true,
    }),
    mode === 'development' && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  esbuild: {
    jsx: 'automatic',
    target: 'esnext',
    loader: {
      '.ts': 'tsx',
      '.tsx': 'tsx',
      '.js': 'jsx', 
      '.jsx': 'jsx'
    },
    logOverride: { 'this-is-undefined-in-esm': 'silent' }
  },
  build: {
    target: 'esnext',
    rollupOptions: {
      onwarn(warning, warn) {
        // Suppress TypeScript warnings
        if (warning.code === 'TYPESCRIPT_ERROR') {
          return;
        }
        warn(warning);
      }
    }
  },
  optimizeDeps: {
    esbuildOptions: {
      target: 'esnext',
      loader: {
        '.ts': 'tsx',
        '.tsx': 'tsx'
      },
      logOverride: { 'this-is-undefined-in-esm': 'silent' }
    },
  },
  define: {
    global: 'globalThis',
  },
}))
