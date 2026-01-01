import { defineConfig } from "tsup";

export default defineConfig({
    entry: ["src/index.ts"],
    format: ["cjs", "esm"],
    dts: true,
    tsconfig: "tsconfig.json",
    splitting: false,
    sourcemap: true,
    clean: true,
    external: ["react", "axios"],
});
