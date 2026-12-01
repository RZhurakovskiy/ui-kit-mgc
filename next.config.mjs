/** @type {import('next').NextConfig} */
const pages = process.env.GITHUB_PAGES === '1';
const docker = process.env.ANDON_DOCKER_EXPORT === '1';
const repo = '/ui-kit-mgc';

const nextConfig = {
  reactStrictMode: true,
  // Страницы *.demo.tsx входят в локальную сборку, а сайт документации их пропускает.
  pageExtensions: pages ? ['tsx', 'ts', 'jsx', 'js'] : ['demo.tsx', 'tsx', 'ts', 'jsx', 'js'],
  ...(pages
    ? {
        output: 'export',
        basePath: repo,
        assetPrefix: repo,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
  ...(docker && !pages ? {
    output: 'export',
    trailingSlash: true,
    images: { unoptimized: true },
  } : {}),
};

export default nextConfig;
