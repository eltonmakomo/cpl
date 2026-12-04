import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import s2 from "@/assets/slider2.jpg.asset.json";
import { categories } from "@/lib/content";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { QuoteCta } from "@/components/site/QuoteCta";

export const Route = createFileRoute("/products/")({
  head: () => seo("Products", "Snack Foods, Soaps & Detergents, Dairy Products, Condiments, Confectionary & Other flexible packaging from CPL."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Browse Our Range Of Products" title="Products" image={s2.url} intro="Snack Foods, Soaps & Detergents, Dairy Products, Condiments, Confectionary & Other" />
      <nav aria-label="Product categories" className="sticky top-[84px] z-30 border-b bg-background/85 backdrop-blur-md">
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-3">
          {categories.map((c) => (
            <li key={c.slug} className="shrink-0">
              <a href={`#${c.slug}`} className="block rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-primary hover:shadow-soft">{c.name}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mx-auto max-w-7xl space-y-24 px-6 py-24">
        {categories.map((c, i) => (
          <section key={c.slug} id={c.slug} className="scroll-mt-40">
            <div className={`grid items-center gap-10 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div>
                <p className="font-display text-sm font-bold text-primary-glow">0{i + 1} / 0{categories.length}</p>
                <h2 className="mt-3 text-4xl font-extrabold font-wide">{c.name} Packaging</h2>
                <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{c.short}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/products/$slug" params={{ slug: c.slug }} className="motion-button inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Read More <ArrowRight className="size-4" /></Link>
                  <Link to="/contact" hash="quote" className="motion-button rounded-full border px-6 py-3 font-semibold hover:bg-secondary">Request Quote</Link>
                </div>
              </div>
              <Link to="/products/$slug" params={{ slug: c.slug }} className="motion-card group relative grid grid-cols-3 gap-3 rounded-3xl border border-transparent bg-secondary/60 p-4" aria-label={`View ${c.name} products`}>
                {c.images.slice(0, 6).map((src) => (
                  <div key={src} className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-card p-3 shadow-soft transition-transform duration-500 group-hover:-translate-y-1">
                    <img src={src} alt="" loading="lazy" className="img-enhance max-h-full object-contain transition-transform duration-500 group-hover:scale-105" />
                  </div>
                ))}
              </Link>
            </div>
          </section>
        ))}
      </div>
      <QuoteCta />
    </>
  );
}
