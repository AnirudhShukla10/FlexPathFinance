
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

<<<<<<< HEAD:vite.config.js
export default defineConfig(({ mode }) => ({
  server: {
    host: "0.0.0.0",
    port: 5000,
    allowedHosts: "all",
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(process.cwd(), "./src"),
    },
  },
}));
=======
export default defineConfig({
  server: {
    host: "0.0.0.0", // listen on all network interfaces
    port: 8080,      // optional, defaults to 5173
  },
  plugins: [react()],
});
>>>>>>> 3f0a7652a2b6ae57a32f400c6d5261ee2e61e859:vite.config.ts
