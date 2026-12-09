import type { NextConfig } from "next";

// Unity's WebGL build is Brotli-precompressed (.br) without a decompression
// fallback, so the browser must be told the files are br-encoded and what
// they decompress to.
const unityBuild = "/unity-client/Build";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
  async headers() {
    return [
      {
        source: `${unityBuild}/:file(.+\\.br)`,
        headers: [{ key: "Content-Encoding", value: "br" }],
      },
      {
        source: `${unityBuild}/:file(.+\\.wasm\\.br)`,
        headers: [{ key: "Content-Type", value: "application/wasm" }],
      },
      {
        source: `${unityBuild}/:file(.+\\.js\\.br)`,
        headers: [{ key: "Content-Type", value: "application/javascript" }],
      },
      {
        source: `${unityBuild}/:file(.+\\.data\\.br)`,
        headers: [{ key: "Content-Type", value: "application/octet-stream" }],
      },
    ];
  },
};

export default nextConfig;
