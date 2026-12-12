import { defineConfig, type Plugin } from "vite";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

// Replaces `<!-- include path/to/file.html -->` with a files content
function partials(): Plugin {
    return {
        name: "html-partials",
        transformIndexHtml(html) {
            return html.replace(/<!--\s*include (\S+)\s*-->/g, (_, file: string) =>
                readFileSync(resolve(import.meta.dirname, file), "utf8"),
            );
        },
        // watches patails for a change
        handleHotUpdate({ file, server }) {
            if (file.includes("/partials/")) server.ws.send({ type: "full-reload" });
        },
    };
}

export default defineConfig({
    plugins: [partials()],
    build: {
        rolldownOptions: {
            input: {
                main: resolve(import.meta.dirname, "index.html"),
                projects: resolve(import.meta.dirname, "projects/index.html"),
                cv: resolve(import.meta.dirname, "cv/index.html"),
            },
        },
    },
});
