import type { NextConfig } from "next";

/**
 * Cabeceras de seguridad estáticas (OWASP A02 – Security Misconfiguration).
 * La Content-Security-Policy con nonce se genera por request en src/proxy.ts.
 */
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=(), browsing-topics=(), clipboard-write=(self)",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  // No revelar el framework (A02).
  poweredByHeader: false,
  // No publicar source maps en producción (A02 / fuga de información).
  productionBrowserSourceMaps: false,
  reactStrictMode: true,
  // Nota: cacheComponents / PPR quedan desactivados porque son incompatibles
  // con una CSP basada en nonce (ver docs de Next: content-security-policy).
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
