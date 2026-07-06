// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// [https://vitejs.dev/config/](https://vitejs.dev/config/)
export default defineConfig({
  plugins: [react()],
  // 注意：此處需將 base 改為您的 GitHub 專案庫名稱 (兩端須有斜線)
  base: "/Donut/", 
});