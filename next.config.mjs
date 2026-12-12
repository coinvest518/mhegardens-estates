/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Images are pre-compressed WebP files in /public, so Next's image optimizer isn't needed.
    unoptimized: true,
    // Free-licensed stock photos (lib/photos.ts) load straight from Unsplash's image CDN.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
}

export default nextConfig
