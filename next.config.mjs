/** @type {import('next').NextConfig} */
const pages = process.env.GITHUB_PAGES === '1';
const repo = '/ui-kit-mgc';

const nextConfig = {
  reactStrictMode: true,
  ...(pages
    ? {
        output: 'export',
        basePath: repo,
        assetPrefix: repo,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
};

export default nextConfig;
