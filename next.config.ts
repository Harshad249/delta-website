import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Site images in /public/images and uploads served by the CMS
    localPatterns: [{ pathname: "/images/**" }, { pathname: "/api/media/file/**" }],
    // Temporary: photos and logos are served from the current site until they are copied into /public/images
    remotePatterns: [
      { protocol: "https", hostname: "deltametrology.in", pathname: "/images/**" },
      { protocol: "https", hostname: "www.deltametrology.in", pathname: "/images/**" },
    ],
  },
  // Old deltametrology.in addresses → new pages, so existing Google rankings and links keep working
  async redirects() {
    const map: Record<string, string> = {
      "/index.html": "/",
      "/about-us.html": "/about",
      "/contact.html": "/contact",
      "/career.html": "/careers",
      "/product.html": "/products",
      "/photos.html": "/gallery",
      "/third-party-inspection-service.html": "/services/third-party-inspection",
      "/dimensional-inspection-services.html": "/services/dimensional-inspection",
      "/cmm-inspection-service.html": "/services/dimensional-inspection#cmm",
      "/Vision-Measuring-Inspection-Service.html": "/services/dimensional-inspection#vision",
      "/3D-Blue-Light-Scanning-Service.html": "/services/dimensional-inspection#3d-scanning",
      "/Laser-Tracker-Inspection-Service.html": "/services/dimensional-inspection#laser-tracker",
      "/Portable-Cmm-Services.html": "/services/dimensional-inspection#portable-cmm",
      "/qms-consultation.html": "/services/qms-consultation",
      "/calibration-services.html": "/services/calibration",
      "/manufacturing-of-inspection-gauges.html": "/services/gauge-manufacturing",
      "/manpower-service.html": "/services/manpower",
      "/Scope-CC-2924.pdf": "/docs/Scope-CC-2924.pdf",
    };
    return Object.entries(map).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
