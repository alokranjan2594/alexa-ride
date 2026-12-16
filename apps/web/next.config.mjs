const apiUrl = process.env.API_URL || "http://localhost:4000";

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  // The browser only talks to this origin; /api is forwarded to the NestJS app.
  // That keeps the session cookie first-party and avoids CORS.
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${apiUrl}/api/:path*` }];
  },
};
export default nextConfig;
