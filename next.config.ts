import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — `npm run build` emits a fully static `out/` folder
  // (index.html + assets at its root), the same artifact shape as the 2026
  // repo's CRA `build/` folder. Hostable anywhere, no Node server needed.
  output: "export",
  // next/image's on-demand optimizer is a server feature — ship images as-is.
  images: { unoptimized: true },
};

export default nextConfig;
