/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/webp"], // AVIF encoding is very slow on first load; sources are already WebP
    qualities: [75, 90], // 90 is used for hero-sized food photos
  },
  // Send the old Vercel address and the bare domain to the main www domain (one URL for Google).
  async redirects() {
    return ["odisha-master-chef.vercel.app", "odishamasterchef.shop"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: "https://www.odishamasterchef.shop/:path*",
      permanent: true,
    }));
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
