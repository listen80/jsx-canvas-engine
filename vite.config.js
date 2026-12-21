import { defineConfig } from "vite";

/**
 * 引擎以 ESM 单文件产物发布到 docs/（GitHub Pages 的 /docs 源）。
 * - 入口 src/index.js，输出 docs/engine.js（ES Module，无外部依赖）；
 * - 游戏侧通过 importmap 把裸模块说明符 "Engine" 映射到该 Pages 产物；
 * - docs/ 下的静态 landing 页一并随构建保留。
 */
export default defineConfig({
  build: {
    outDir: "docs",
    emptyOutDir: true,
    lib: {
      entry: "src/index.js",
      formats: ["es"],
      fileName: () => "engine.js",
    },
    rollupOptions: {
      output: {
        entryFileNames: "engine.js",
        assetFileNames: "assets/[name][extname]",
      },
    },
  },
});
