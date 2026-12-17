import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// GitHub Pages liefert das Repo unter /BafuRegolith/ aus; lokal (dev) unter /.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/BafuRegolith/" : "/",
  plugins: [react()],
}));
