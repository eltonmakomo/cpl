import { createFileRoute } from "@tanstack/react-router";
import { Trophy } from "lucide-react";
import { awards } from "@/lib/content";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { QuoteCta } from "@/components/site/QuoteCta";

export const Route = createFileRoute("/achievements")({
  head: () => seo("Achievements", "Packaging awards won by CPL, from the 1997 Gold Pack Awards to the 2017 SADC Quality Awards."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Quality" title="Achievements" intro="CPL has received numerous packaging awards over the decades the company has been in business. Recent awards which affirm the company’s ability to meet regional and global quality standards as well as innovative and exciting products are:" />
      <section className="mx-auto max-w-6xl space-y-8 px-6 py-24">
        {awards.map((a) => (
          <article key={a.year + a.title} className="grid gap-8 rounded-3xl border bg-card p-8 shadow-soft md:grid-cols-[200px_1fr] sm:p-10">
            <div>
              <Trophy className="size-8 text-accent" />
              <p className="mt-3 font-display text-6xl font-black font-wide text-primary">{a.year}</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold">{a.year} {a.title}</h2>
              {a.summary && <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{a.summary}</p>}
              {a.entries && (
                <div className="mt-6 grid gap-4">
                  {a.entries.map((e) => (
                    <dl key={e.product} className="grid gap-2 rounded-2xl bg-secondary/60 p-5 text-sm sm:grid-cols-[120px_1fr]">
                      <dt className="font-semibold">Product</dt><dd className="text-muted-foreground">{e.product}</dd>
                      <dt className="font-semibold">Material</dt><dd className="text-muted-foreground">{e.material}</dd>
                      {e.print && (<><dt className="font-semibold">Print medium</dt><dd className="text-muted-foreground">{e.print}</dd></>)}
                      {e.accolade && (<><dt className="font-semibold">Accolade</dt><dd className="text-muted-foreground">{e.accolade}</dd></>)}
                    </dl>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </section>
      <QuoteCta />
    </>
  );
}
