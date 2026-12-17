import type { Metadata } from "next";
import { getT, type LangParams } from "@/lib/i18n";
import { RESEARCH } from "@/lib/content";
import { BusinessShell, FeatureGrid } from "@/components/BusinessShell";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "ko" ? "해외시장조사" : "Market Research", ...pageMeta(lang, "/business/research") };
}

export default async function ResearchPage({ params }: LangParams) {
  const { locale, t } = getT((await params).lang);
  const ko = locale === "ko";
  return (
    <BusinessShell image="analytics" locale={locale} current="/business/research" eyebrow="Overseas Market Research" lead={t(RESEARCH.lead)}>
      <section className="py-section-sm">
        <div className="container-x">
          <div className="mb-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-ink px-4 py-2 text-small font-bold text-white">{ko ? "해외시장조사(예시)" : "Market research (example)"}</span>
          </div>
          <FeatureGrid items={RESEARCH.items} locale={locale} numbered cols={4} />
          <p className="mt-stack rounded-r-2xl border-l-4 border-accent bg-paper px-[clamp(24px,1.8vw,36px)] py-[clamp(20px,1.4vw,28px)] text-body font-medium text-ink">{t(RESEARCH.outro)}</p>
        </div>
      </section>
    </BusinessShell>
  );
}
