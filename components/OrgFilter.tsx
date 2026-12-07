"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

/**
 * 제휴기관 페이지에서 ?org=samji 로 들어오면 그 기관만 보이게 합니다.
 * (메인 3번째 카드 '회계·세무 고객 특전'의 자세히 보기 — 삼지회계법인만 표시)
 * 화면 숨김은 globals.css 의 html[data-org] 규칙이 맡습니다.
 */
export function OrgFilter() {
  const org = useSearchParams().get("org");
  useEffect(() => {
    const root = document.documentElement;
    if (org) root.dataset.org = org;
    else delete root.dataset.org;
    return () => {
      delete root.dataset.org;
    };
  }, [org]);
  return null;
}
