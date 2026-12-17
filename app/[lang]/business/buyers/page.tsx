import type { Metadata } from "next";
import { getT, type LangParams } from "@/lib/i18n";
import { BUYERS } from "@/lib/content";
import { BusinessShell } from "@/components/BusinessShell";
import { Icon } from "@/components/Icon";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "ko" ? "해외바이어발굴" : "Buyer Discovery", ...pageMeta(lang, "/business/buyers") };
}

export default async function BuyersPage({ params }: LangParams) {
  const { locale, t } = getT((await params).lang);
  const ko = locale === "ko";
  return (
    <BusinessShell image="handshake" locale={locale} current="/business/buyers" eyebrow="Overseas Buyer Discovery" lead={t(BUYERS.lead)}>
      <section className="py-section-sm">
        <div className="container-x">
          <div className="mb-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-ink px-4 py-2 text-small font-bold text-white">{ko ? "해외바이어발굴(예시)" : "Buyer discovery (example)"}</span>
          </div>
          <ol className="relative grid gap-grid lg:grid-cols-4">
            {BUYERS.steps.map((s, i) => (
              <li key={i} data-reveal style={{ "--d": `${i * 0.12}s` } as React.CSSProperties} className="relative rounded-2xl border border-line p-[clamp(24px,1.95vw,40px)]">
                <span className="text-[clamp(40px,2rem+1vw,60px)] font-black leading-none text-ink/10">0{i + 1}</span>
                <h3 className="mt-2 text-h3">{t(s.title)}</h3>
                <p className="mt-2 text-body text-muted">{t(s.body)}</p>
                {i < BUYERS.steps.length - 1 && (
                  <span className="absolute -right-[calc(var(--spacing-grid)/2+0.75rem)] top-1/2 z-10 hidden size-6 -translate-y-1/2 place-items-center rounded-full bg-ink text-white lg:grid">
                    <Icon name="chevron-right" className="size-3.5" strokeWidth={2.5} />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </BusinessShell>
  );
}
