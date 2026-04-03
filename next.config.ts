import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Evita aviso de CORS no dev quando o Playwright abre http://127.0.0.1:3000 */
  allowedDevOrigins: ["127.0.0.1", "localhost"],
};

export default nextConfig;
