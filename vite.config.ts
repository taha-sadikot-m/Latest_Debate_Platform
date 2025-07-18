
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
    // Disable TypeScript entirely and treat all files as JavaScript with JSX
    jsx: 'automatic',
    target: 'esnext',
    loader: {
      '.ts': 'tsx',
      '.tsx': 'tsx',
      '.js': 'jsx', 
      '.jsx': 'jsx'
    }
  },
  build: {
    target: 'esnext',
    rollupOptions: {
      onwarn(warning, warn) {
        // Suppress all warnings
        return;
      }
    }
  },
  optimizeDeps: {
    esbuildOptions: {
      target: 'esnext',
      loader: {
        '.ts': 'tsx',
        '.tsx': 'tsx'
      }
    },
  },
  define: {
    global: 'globalThis',
  },
}))
