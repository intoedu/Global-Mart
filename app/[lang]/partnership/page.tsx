import type { Metadata } from "next";
import Link from "next/link";
import { getT, type LangParams } from "@/lib/i18n";
import { lp } from "@/lib/paths";
import { PARTNERSHIP } from "@/lib/content";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "ko" ? "제휴 요청" : "Partnership Requests", ...pageMeta(lang, "/partnership") };
}

/** 제휴 요청 — 메인 2번째 카드(유망 아이템 해외시장개척과 해외 프로젝트 입찰)의 '자세히 보기' */
export default async function PartnershipPage({ params }: LangParams) {
  const { locale, t } = getT((await params).lang);
  const ko = locale === "ko";
  return (
    <>
      <PageHero locale={locale} noPhoto eyebrow="Partnership" title={t(PARTNERSHIP.title)} crumbs={[{ label: t(PARTNERSHIP.title) }]} />
      <section className="py-section-sm">
        <div className="container-x max-w-3xl">
          <div className="card p-[clamp(24px,2.5vw,48px)]">
            <p className="text-lead text-ink">{t(PARTNERSHIP.intro)}</p>
            <p className="mt-6 text-small font-bold text-muted">{ko ? "예)" : "For example"}</p>
            <ul className="mt-2 space-y-2">
              {PARTNERSHIP.examples.map((e) => (
                <li key={e.ko} className="flex gap-2.5 text-body text-ink-3">
                  <span className="shrink-0 font-bold text-accent" aria-hidden>
                    -
                  </span>
                  <span>{t(e)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-body font-semibold text-ink">{t(PARTNERSHIP.closing)}</p>
            <Link href={lp(locale, "/contact")} className="btn-primary btn-sm mt-6 inline-flex">
              {ko ? "제휴 문의" : "Contact us"} <Icon name="arrow-right" className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
