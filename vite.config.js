import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import vercel from "./vercel.json" with { type: "json" };

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: { outDir: "dist", copyPublicDir: !isSsrBuild },
  preview: {
    headers: Object.fromEntries(
      vercel.headers[0].headers.map(({ key, value }) => [key, value]),
    ),
  },
}));
