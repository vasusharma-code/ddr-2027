// CRA parity: after `next build` (static export into out/), mirror the
// exported site into build/ — the same artifact shape the 2026 repo's
// `npm run build` produces: a folder with index.html at its root plus the
// public assets, deployable to any static host as-is.
//
// out/ is intentionally kept alongside build/: it's the directory Vercel
// serves for Next.js projects configured with output: 'export'.
import { cpSync, existsSync, rmSync } from "node:fs";

if (!existsSync("out")) {
  console.error("postbuild: out/ missing — did `next build` run with output: 'export'?");
  process.exit(1);
}

rmSync("build", { recursive: true, force: true });
cpSync("out", "build", { recursive: true });
console.log("postbuild: build/ ready (static mirror of out/)");
