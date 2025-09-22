import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { imagetools } from "vite-imagetools";

export default defineConfig({
  base: "./",
  plugins: [tailwindcss(), imagetools()],
  build: {
    target: "es2018",
    cssMinify: true,
    sourcemap: false,
    assetsInlineLimit: 4096, // keep small assets inline to reduce requests
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom"],
        },
      },
    },
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
      format: {
        comments: false,
      },
    },
  },
});
