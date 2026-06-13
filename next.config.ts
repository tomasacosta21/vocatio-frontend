import type { NextConfig } from "next";

// El backend Spring Boot no expone CORS. Para evitar el preflight del navegador,
// el frontend habla siempre con su propio origen (/api/...) y Next.js reenvía
// esas llamadas al backend desde el servidor (proxy de rewrites).
// Configurable con BACKEND_URL; por defecto, el backend local en :8080.
const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:8080";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${BACKEND_URL}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
