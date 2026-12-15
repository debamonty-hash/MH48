import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

function flattenStaticDistPlugin(): Plugin {
  let rootDir = process.cwd();
  return {
    name: "flatten-static-dist",
    apply: "build",
    enforce: "post",
    configResolved(config) {
      rootDir = config.root;
    },
    buildApp: {
      order: "post",
      async handler() {
        const distDir = path.resolve(rootDir, "dist");
        const clientDir = path.join(distDir, "client");
        const serverDir = path.join(distDir, "server");

        if (!fs.existsSync(clientDir)) {
          return;
        }

        for (const entry of fs.readdirSync(distDir)) {
          if (entry !== "client" && entry !== "server") {
            fs.rmSync(path.join(distDir, entry), { recursive: true, force: true });
          }
        }

        for (const entry of fs.readdirSync(clientDir)) {
          const srcPath = path.join(clientDir, entry);
          const destPath = path.join(distDir, entry);
          fs.cpSync(srcPath, destPath, { recursive: true, force: true });
        }

        fs.rmSync(clientDir, { recursive: true, force: true });
        fs.rmSync(serverDir, { recursive: true, force: true });

        const htaccess = [
          "Options -MultiViews",
          "RewriteEngine On",
          "RewriteCond %{REQUEST_FILENAME} !-f",
          "RewriteCond %{REQUEST_FILENAME} !-d",
          "RewriteRule ^ index.html [L]",
          "",
        ].join("\n");
        fs.writeFileSync(path.join(distDir, ".htaccess"), htaccess, "utf8");
      },
    },
  };
}

export default defineConfig({
  nitro: false,
  tanstackStart: {
    server: { entry: "server" },
    prerender: {
      enabled: true,
      crawlLinks: true,
    },
  },
  plugins: [flattenStaticDistPlugin()],
  vite: {
    server: {
      host: "0.0.0.0",
      port: 3000,
      allowedHosts: true,
      hmr: process.env["DISABLE_HMR"] !== "true",
      watch: process.env["DISABLE_HMR"] === "true" ? null : {},
    },
  },
});
