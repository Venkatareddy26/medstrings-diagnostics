import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import vercel from "./vercel.json" with { type: "json" };

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: {
    outDir: "dist",
    copyPublicDir: !isSsrBuild,
    // The server build supplies its own entry on the command line.
    ...(!isSsrBuild && {
      rolldownOptions: {
        input: {
          index: "index.html",
          "clinic-care": "clinic-care/index.html",
          home: "home/index.html",
          login: "login/index.html",
        },
      },
    }),
  },
  preview: {
    headers: Object.fromEntries(
      vercel.headers[0].headers.map(({ key, value }) => [key, value]),
    ),
  },
}));
