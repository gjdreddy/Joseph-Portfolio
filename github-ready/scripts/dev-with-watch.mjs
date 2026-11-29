import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";

const ROOT_DIR = process.cwd();
const ASSETS_DIR = path.join(ROOT_DIR, "public", "assets");
const isWindows = process.platform === "win32";
const npmCmd = isWindows ? "npm.cmd" : "npm";
const npxCmd = isWindows ? "npx.cmd" : "npx";

let regenerateTimer = null;
let isGenerating = false;
let rerunQueued = false;

function runAssetGenerate() {
  if (isGenerating) {
    rerunQueued = true;
    return;
  }
  isGenerating = true;
  const child = spawn(npmCmd, ["run", "assets:generate"], {
    stdio: "inherit",
    shell: isWindows,
  });
  child.on("close", () => {
    isGenerating = false;
    if (rerunQueued) {
      rerunQueued = false;
      runAssetGenerate();
    }
  });
}

function startWatcher() {
  if (!fs.existsSync(ASSETS_DIR)) {
    fs.mkdirSync(ASSETS_DIR, { recursive: true });
  }

  try {
    const watcher = fs.watch(ASSETS_DIR, { recursive: true }, (_event, filename) => {
      if (!filename) return;
      // Ignore generated thumbnail outputs to prevent watch loops
      const normalized = filename.replace(/\\/g, "/");
      if (normalized.startsWith("thumbnails/generated/")) return;

      if (regenerateTimer) clearTimeout(regenerateTimer);
      regenerateTimer = setTimeout(() => {
        console.log(`[assets:watch] Detected change in public/assets/${normalized} — regenerating manifest...`);
        runAssetGenerate();
      }, 300);
    });

    console.log("[assets:watch] Watching public/assets/ for new photos, videos, projects, and documents...");
    return watcher;
  } catch (err) {
    console.warn("[assets:watch] Recursive watch unavailable:", err);
    return null;
  }
}

const watcher = startWatcher();

const nextProc = spawn(npxCmd, ["next", "dev"], {
  stdio: "inherit",
  shell: isWindows,
});

function shutdown(signal) {
  if (watcher) watcher.close();
  if (nextProc && !nextProc.killed) {
    nextProc.kill(signal);
  }
  process.exit(0);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
nextProc.on("close", (code) => {
  if (watcher) watcher.close();
  process.exit(code ?? 0);
});
