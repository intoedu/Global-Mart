/**
 * Cloudflare Pages 용 리다이렉트 파일(out/_redirects)을 만듭니다. `npm run build` 직후 자동 실행(package.json 의 postbuild).
 *
 * - Cloudflare Pages: out/_redirects 를 읽어 루트(/) → /ko/ 로 301 이동합니다. (index.html 이 있어도 규칙이 먼저 적용됨)
 * - Netlify: 만들지 않습니다. Netlify 도 _redirects 를 netlify.toml 보다 먼저 읽는데, 이 규칙은 index.html 이 있으면
 *   건너뛰어지면서 netlify.toml 의 강제(force = true) 규칙까지 막습니다. Netlify 의 강제 표기(301!)는 Cloudflare 가 받지 않아
 *   한 파일로 둘 다 맞출 수 없습니다. (Netlify 는 빌드 때 NETLIFY=true 를 넣어 줍니다)
 * - GitHub Pages(/Global-Mart 경로 빌드): 이 파일을 읽지 않으므로 만들지 않습니다.
 */
import { existsSync, writeFileSync } from "node:fs";

const RULES = ["# 루트(/) → 한국어 메인(/ko/), 영구 이동 — scripts/write-redirects.mjs 가 만든 파일", "/ /ko/ 301", ""].join("\n");

if (process.env.NETLIFY === "true") {
  console.log("[redirects] Netlify 빌드 — out/_redirects 를 만들지 않습니다 (netlify.toml 사용)");
} else if (process.env.NEXT_PUBLIC_BASE_PATH) {
  console.log(`[redirects] basePath(${process.env.NEXT_PUBLIC_BASE_PATH}) 빌드 — out/_redirects 를 만들지 않습니다 (GitHub Pages)`);
} else if (!existsSync("out")) {
  console.error("[redirects] out 폴더가 없습니다. next build 가 정적 내보내기를 만들지 못했습니다.");
  process.exit(1);
} else {
  writeFileSync("out/_redirects", RULES);
  console.log("[redirects] out/_redirects 를 만들었습니다 (Cloudflare Pages: / → /ko/ 301)");
}
