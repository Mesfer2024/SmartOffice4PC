import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
    },
  },
  build: {
    outDir: "dist/spa",
    sourcemap: mode === "development",
    rollupOptions: {
      output: {
        manualChunks: {
          // تقسيم البيانات لتحسين التحميل
          vendor: ["react", "react-dom", "react-router-dom"],
          ui: ["@radix-ui/react-accordion", "@radix-ui/react-dialog"],
          icons: ["lucide-react", "@heroicons/react"],
          utils: ["clsx", "tailwind-merge", "class-variance-authority"],
        },
      },
    },
    // تحسينات للعمل دون اتصال
    assetsInlineLimit: 4096, // تضمين الأصول الصغيرة inline
    minify: mode === "production" ? "esbuild" : false,
    target: "es2020", // دعم متصفحات حديثة
  },
  server: {
    port: 5173,
    host: true,
    fs: {
      strict: false,
    },
  },
  preview: {
    port: 4173,
    host: true,
  },
  // تحسينات PWA
  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version || "1.0.0"),
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },
  // Service Worker تكوين
  worker: {
    format: "es",
  },
  // تحسين CSS
  css: {
    devSourcemap: mode === "development",
    postcss: {
      plugins: [
        // إضافة autoprefixer للدعم الأفضل للمتصفحات
      ],
    },
  },
  // تحسين الأصول
  assetsInclude: ["**/*.woff2", "**/*.woff", "**/*.ttf"],
}));
