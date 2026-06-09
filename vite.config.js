"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var vite_1 = require("vite");
var plugin_react_1 = require("@vitejs/plugin-react");
var vite_2 = require("@tanstack/react-start/plugin/vite");
var vite_tsconfig_paths_1 = require("vite-tsconfig-paths");
var vite_3 = require("@tailwindcss/vite");
exports.default = (0, vite_1.defineConfig)({
    plugins: [
        (0, vite_2.tanstackStart)({
            server: { preset: "vercel", entry: "server" },
        }),
        (0, plugin_react_1.default)(),
        (0, vite_3.default)(),
        (0, vite_tsconfig_paths_1.default)(),
    ],
});
