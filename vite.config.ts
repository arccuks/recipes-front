import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import path from "path";

// `import.meta.dirname` (not `__dirname`) so the config also loads under
// Vite's native config loader, which becomes the default in a future major.
const root = import.meta.dirname;

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react(), tailwindcss()],
    resolve: {
        alias: {
            "@": path.resolve(root, "./src"),
            "@api": path.resolve(root, "./src/api"),
            "@app": path.resolve(root, "./src/app"),
            "@components": path.resolve(root, "./src/components"),
            "@hooks": path.resolve(root, "./src/hooks"),
            "@constants": path.resolve(root, "./src/constants"),
            "@interfaces": path.resolve(root, "./src/interfaces"),
        },
    },
});
