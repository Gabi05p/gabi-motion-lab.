import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages publica este projeto em um subdiretório com o nome do repositório.
export default defineConfig({
  plugins: [react()],
  base: "/gabi-motion-lab./",
});
