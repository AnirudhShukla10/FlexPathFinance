
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  server: {
    host: "0.0.0.0", // listen on all network interfaces
    port: 8080,      // optional, defaults to 5173
  },
  plugins: [react()],
});
