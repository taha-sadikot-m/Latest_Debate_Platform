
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
    include: /\.(ts|tsx|js|jsx)$/,
    tsconfigRaw: {
      compilerOptions: {
        target: "ES2020",
        lib: ["ES2020", "DOM", "DOM.Iterable"],
        allowJs: true,
        allowSyntheticDefaultImports: true,
        allowImportingTsExtensions: true,
        esModuleInterop: true,
        forceConsistentCasingInFileNames: true,
        isolatedModules: true,
        jsx: "react-jsx",
        module: "ESNext",
        moduleResolution: "bundler",
        noEmit: true,
        resolveJsonModule: true,
        skipLibCheck: true,
        strict: false,
        useDefineForClassFields: true,
        noImplicitAny: false,
        baseUrl: ".",
        paths: {
          "@/*": ["./src/*"]
        }
      }
    }
  },
  build: {
    target: 'esnext',
    rollupOptions: {
      onwarn(warning, warn) {
        // Suppress warnings about unresolved imports during build
        if (warning.code === 'UNRESOLVED_IMPORT') return;
        warn(warning);
      }
    }
  },
  optimizeDeps: {
    esbuildOptions: {
      target: 'esnext',
    },
  },
  define: {
    global: 'globalThis',
  },
  // Completely disable TypeScript checking
  clearScreen: false,
}))
