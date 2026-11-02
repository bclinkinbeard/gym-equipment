import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { homeGymStorage } from "./server/home-gym-storage.ts";
export default defineConfig({ plugins: [react(), homeGymStorage()], build: { outDir: "dist" } });
