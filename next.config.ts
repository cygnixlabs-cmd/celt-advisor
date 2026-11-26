import type { NextConfig } from "next";

const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(staticExport
    ? {
        output: "export" as const,
        basePath: "/celt-advisor",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
  webpack: (config, { dev }) => {
    if (dev) {
      const extra = ["**/data/**", "**/eval/results/**"];
      const current = config.watchOptions?.ignored;
      config.watchOptions = {
        ...config.watchOptions,
        ignored: Array.isArray(current) ? [...current, ...extra] : extra,
      };
    }
    return config;
  },
  ...(staticExport
    ? {}
    : {
        async headers() {
          return [
            {
              source: "/embed",
              headers: [{ key: "Content-Security-Policy", value: "frame-ancestors *" }],
            },
            {
              source: "/widget.js",
              headers: [
                { key: "Access-Control-Allow-Origin", value: "*" },
                { key: "Cache-Control", value: "public, max-age=3600" },
              ],
            },
          ];
        },
      }),
};

export default nextConfig;
