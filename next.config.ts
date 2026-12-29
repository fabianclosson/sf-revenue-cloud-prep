import type { NextConfig } from "next";
import { BASE_PATH } from "./lib/site";

const nextConfig: NextConfig = {
  basePath: BASE_PATH,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: BASE_PATH,
        permanent: true,
        basePath: false,
      },
      {
        source: "/theory",
        destination: `${BASE_PATH}/theory`,
        permanent: true,
        basePath: false,
      },
      {
        source: "/exams",
        destination: `${BASE_PATH}/exams`,
        permanent: true,
        basePath: false,
      },
      {
        source: "/exams/:examId",
        destination: `${BASE_PATH}/exams/:examId`,
        permanent: true,
        basePath: false,
      },
    ];
  },
};

export default nextConfig;
