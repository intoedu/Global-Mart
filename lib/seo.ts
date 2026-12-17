import type { Metadata } from "next";
import { LOCALES, type Locale } from "./i18n";
import { lp } from "./paths";
import { SITE } from "./site";

/** 사이트 기본 제목·설명 (언어별) — 레이아웃의 기본값과 og:title/og:description 에 씁니다. */
export const SITE_META = {
  title: {
    ko: "글로벌마트 | 해외지사대행 · 해외시장개척",
    en: "Globalmart | Overseas Branch Agency & Market Entry",
  },
  description: {
    ko: "해외시장진출은 글로벌마트와 함께. 해외지사대행, 해외시장조사, 해외바이어발굴, 해외입찰대행까지 현지 전문인력이 함께 합니다.",
    en: "Go global with Globalmart: overseas branch agency, market research, buyer discovery and overseas tenders, with local specialists.",
  },
} as const;

/** 페이지의 절대 주소: absUrl("ko", "/contact") → https://globalmart.kr/ko/contact/ */
export const absUrl = (lang: Locale, path: string) => `${SITE.url}${lp(lang, path)}`;

/**
 * 페이지별 canonical · og:url · hreflang(ko/en/x-default)
 *
 * Next 의 메타데이터는 레이아웃과 페이지가 '얕게' 합쳐져서(openGraph 를 페이지에서 쓰면 레이아웃의 openGraph 가 통째로 바뀜)
 * openGraph 의 나머지 항목(제목·설명·사이트 이름·언어)도 여기서 함께 넣습니다.
 */
export function pageMeta(lang: string, path: string): Pick<Metadata, "alternates" | "openGraph"> {
  const locale: Locale = lang === "en" ? "en" : "ko";
  const languages: Record<string, string> = Object.fromEntries(LOCALES.map((l) => [l, absUrl(l, path)]));
  languages["x-default"] = absUrl("ko", path);
  return {
    alternates: { canonical: absUrl(locale, path), languages },
    openGraph: {
      title: SITE_META.title[locale],
      description: SITE_META.description[locale],
      siteName: "Globalmart",
      type: "website",
      locale: locale === "ko" ? "ko_KR" : "en_US",
      url: absUrl(locale, path),
    },
  };
}
