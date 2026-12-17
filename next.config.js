/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // Baseline security headers. The CSP only sets directives that cannot break
  // scripts or styles (framing, base URI, plugins, form targets); a full
  // script-src policy would need nonces for Next's inline bootstrap.
  // Browsers request /favicon.ico by default; it 404'd on every page.
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/blklogo.svg" }];
  },

  // The old placeholder details page now lives at dynamic /blog/[slug] routes.
  async redirects() {
    return [{ source: "/blog/blog-details", destination: "/blog", permanent: true }];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'" },
        ],
      },
    ];
  },
  output: "standalone",

  // Image optimization
  images: {
    domains: ["localhost", 'assets.aceternity.com'],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        port: "",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
      },
    ],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Compiler optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? {
      exclude: ['error', 'warn'],
    } : false,
  },

  // Compression
  compress: true,

  // Production source maps (disable for faster builds)
  productionBrowserSourceMaps: false,
};

module.exports = nextConfig;
