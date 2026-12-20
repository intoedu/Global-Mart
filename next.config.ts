import type { NextConfig } from "next";

/**
 * 정적 배포 (Cloudflare Pages · Netlify · GitHub Pages 공용)
 * - basePath 는 배포 쪽 설정이 정합니다.
 *   Cloudflare Pages(globalmart.kr): 대시보드에 넣지 않음(없으면 빈 값) → 주소가 / 부터 시작, 리다이렉트는 public/_redirects
 *   Netlify: netlify.toml 에서 빈 값
 *   GitHub Pages(intoedu.github.io/Global-Mart): .github/workflows/pages.yml 에서 /Global-Mart
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  trailingSlash: true,
  images: {
    // 정적 배포: Next 이미지 서버 대신 lib/image-loader.ts 가 Unsplash 주소에 폭(w)을 붙여 srcset 을 만듭니다.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: [480, 640, 828, 1080, 1280, 1600, 1920, 2560],
    imageSizes: [64, 128, 256, 384],
  },
  experimental: {
    // [lang] 이 최상위 레이아웃이라 404 화면은 app/global-not-found.tsx 로 따로 만듭니다.
    globalNotFound: true,
  },
  poweredByHeader: false,
};

export default nextConfig;
