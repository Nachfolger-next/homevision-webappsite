import type { NextConfig } from "next";
import { buildLegacyRedirects } from "./src/lib/legacy-redirects";

const nextConfig: NextConfig = {
  images: {
    // Hobby Image Optimization is capped at 5,000 transformations. Past that,
    // /_next/image answers 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED and
    // photos fail to load. Serve the original file instead (local public
    // assets, Unsplash, and Hostaway S3). No custom loader is configured.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'hostaway-platform.s3.us-west-2.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: '*.amazonaws.com',
      },
    ],
  },
  async redirects() {
    return [
      // 301 (not 308). Must be listed here so they run before the proxy
      // locale-prefixes an unknown path into a 404.
      ...buildLegacyRedirects(),
      // Digital / remote-only management now lives on Remotehostly.
      { source: '/digital', destination: 'https://remotehostly.com', statusCode: 301 },
      { source: '/digital/', destination: 'https://remotehostly.com', statusCode: 301 },
      { source: '/el/digital', destination: 'https://remotehostly.com/?lang=el', statusCode: 301 },
      { source: '/el/digital/', destination: 'https://remotehostly.com/?lang=el', statusCode: 301 },
      { source: '/:lang(en|ru|tr|bg|he|de)/digital', destination: 'https://remotehostly.com', statusCode: 301 },
      { source: '/:lang(en|ru|tr|bg|he|de)/digital/', destination: 'https://remotehostly.com', statusCode: 301 },
      // Previously submitted WordPress sitemap. Never send a crawler through locale negotiation.
      { source: '/sitemap_index.xml', destination: '/sitemap.xml', permanent: true },
      {
        source: '/listing',
        destination: '/listings',
        permanent: true,
      },
      {
        source: '/:lang/listing',
        destination: '/:lang/listings',
        permanent: true,
      },
      {
        source: '/listing/:id',
        destination: '/listings/:id',
        permanent: true,
      },
      {
        source: '/:lang/listing/:id',
        destination: '/:lang/listings/:id',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
