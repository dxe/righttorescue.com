/** @type {import('next').NextConfig} */
const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});

module.exports = withBundleAnalyzer({
  reactStrictMode: true,
  trailingSlash: true,
  output: "export",
  // donation-thermometer ships TypeScript source for the app to compile.
  transpilePackages: ["donation-thermometer"],
});
