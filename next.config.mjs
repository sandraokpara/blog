/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Keep optimised images for 31 days so the same picture isn't reprocessed on every visit.
    minimumCacheTTL: 2678400,
    remotePatterns: [
      { protocol: "https", hostname: "joshuaedo.sirv.com", pathname: "**" },
      { protocol: "https", hostname: "sandraokpara.sirv.com", pathname: "**" },
      { protocol: "https", hostname: "res.cloudinary.com", pathname: "**" },
      { protocol: "https", hostname: "lh3.googleusercontent.com", pathname: "**" },
      // Hygraph's old asset address
      { protocol: "https", hostname: "media.graphassets.com", pathname: "**" },
      // Hygraph's new regional asset addresses, e.g. eu-west-2.graphassets.com.
      // Without this, every post image fails, because next/image refuses unknown hosts.
      { protocol: "https", hostname: "**.graphassets.com", pathname: "**" },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ]
  },
}

export default nextConfig
