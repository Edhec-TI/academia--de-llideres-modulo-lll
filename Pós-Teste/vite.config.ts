
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
// import { componentTagger } from "lovable-tagger"; // TEMP Disabled

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    // Try to reduce number of watched files and switch to polling workaround
    watch: {
      usePolling: true,
      interval: 300, // milliseconds between polling
      ignored: [
        '**/node_modules/**',
        '**/.git/**',
        '**/dist/**',
        '**/.next/**',
        '**/public/**',
        '**/logs/**',
        '**/.cache/**',
        '**/.vscode/**',
        '**/.idea/**',
        '**/bun.lockb',
        '**/yarn.lock',
        '**/package-lock.json',
        '**/pnpm-lock.yaml'
      ],
    },
  },
  plugins: [
    react(),
    // mode === 'development' && componentTagger(), // TEMP Disabled for troubleshooting EMFILE error
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
