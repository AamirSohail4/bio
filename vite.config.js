import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => ({
  base: mode === "production" ? "/biomed" : "/",
  plugins: [tailwindcss(), react()],
  server: {
    port: 3000,
  },
}));
