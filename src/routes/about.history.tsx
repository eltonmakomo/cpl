import { createFileRoute } from "@tanstack/react-router";
import factory from "@/assets/factory.jpg.asset.json";
import { history } from "@/lib/content";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { QuoteCta } from "@/components/site/QuoteCta";

export const Route = createFileRoute("/about/history")({
  head: () => seo("Our History", "From British Cellophane Distributors in 1959 to Zimbabwe's flexible packaging leader — the history of CPL."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Our History" image={factory.url} crumbs={[{ label: "About", to: "/about" }]} intro={<><strong className="text-ink-foreground">CPL</strong> is a 100% Zimbabwean owned company and below is a summary of the company’s History.</>} />
      <section className="mx-auto max-w-5xl px-6 py-24">
        <ol className="relative border-l-2 border-dashed border-border pl-8 sm:pl-14">
          {history.map((h) => (
            <li key={h.year} className="relative pb-14 last:pb-0">
              <span aria-hidden className="absolute -left-[41px] top-2 size-4 rounded-full border-4 border-background bg-primary-glow ring-2 ring-primary-glow/40 sm:-left-[65px]" />
              <p className="font-display text-5xl font-black font-wide text-primary sm:text-6xl">{h.year}</p>
              <div className="mt-4 space-y-4 rounded-3xl border bg-card p-7 text-muted-foreground shadow-soft">
                {h.text.map((t) => <p key={t.slice(0, 24)} className="leading-relaxed">{t}</p>)}
              </div>
            </li>
          ))}
        </ol>
      </section>
      <QuoteCta />
    </>
  );
}
