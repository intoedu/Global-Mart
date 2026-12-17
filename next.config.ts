import type { NextConfig } from "next";

/**
 * 정적 배포 (Netlify · GitHub Pages 공용)
 * - basePath 는 배포 쪽 설정이 정합니다.
 *   Netlify(globalmart.kr): netlify.toml 에서 빈 값 → 주소가 / 부터 시작
 *   GitHub Pages(intoedu.github.io/Global-Mart): .github/workflows/pages.yml 에서 /Global-Mart
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * 관리자 화면 '반영 진행 상황 보기' 링크 — Netlify 빌드면 Netlify 배포 목록(SITE_NAME 은 Netlify 가 빌드 때 넣어 줌),
 * 아니면 빈 값(lib/github.ts 가 GitHub Actions 화면을 씀).
 */
const deployStatusUrl =
  process.env.NETLIFY === "true" && process.env.SITE_NAME ? `https://app.netlify.com/sites/${process.env.SITE_NAME}/deploys` : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  trailingSlash: true,
  env: { DEPLOY_STATUS_URL: deployStatusUrl },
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
