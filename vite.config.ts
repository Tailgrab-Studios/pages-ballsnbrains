import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";

export default defineConfig({
  base: "./",
  plugins: [
    tailwindcss(),
    ViteImageOptimizer({
      include: /\.(png|jpe?g)$/,
      exclude: /node_modules/,
      cache: false,
      cacheLocation: ".vite/cache/image-optimizer",
      // Configurações específicas para otimização
      png: {
        quality: 85,
        compressionLevel: 9,
      },
      jpeg: {
        quality: 85,
        progressive: true,
      },
    }),
  ],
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
