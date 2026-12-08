import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { categories, clients, getCategory } from "@/lib/content";
import { packCutouts } from "@/lib/pack-cutouts";
import { PageHero } from "@/components/site/PageHero";
import { ProductTile, packName } from "@/components/site/ProductTile";
import { EnquiryForm } from "@/components/site/EnquiryForm";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const category = getCategory(params.slug);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    const c = loaderData?.category;
    const title = c ? `${c.name} Packaging | CPL Packaging` : "Product not found | CPL Packaging";
    const desc = c?.short ?? "Flexible packaging from CPL.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(c?.images[0] ? [{ property: "og:image", content: c.images[0] }, { name: "twitter:image", content: c.images[0] }] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  errorComponent: ({ error }) => <div className="px-6 py-40 text-center">{error instanceof Error ? error.message : "Something went wrong."}</div>,
  notFoundComponent: () => (
    <div className="px-6 py-40 text-center">
      <h1 className="text-3xl font-bold">Product category not found</h1>
      <Link to="/products" className="mt-6 inline-block font-semibold text-primary">Back to all products</Link>
    </div>
  ),
  component: Page,
});

function Page() {
  const { category: c } = Route.useLoaderData();
  const idx = categories.findIndex((x) => x.slug === c.slug);
  const next = categories[(idx + 1) % categories.length];
  const prev = categories[(idx - 1 + categories.length) % categories.length];
  return (
    <>
      <PageHero eyebrow="Products" title={c.name} packImage={packCutouts[c.slug] ?? c.images[0]} packAlt={`${c.name} packaging made by CPL`} crumbs={[{ label: "Products", to: "/products" }]} intro={c.short} />
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground lg:sticky lg:top-32 lg:self-start">
          {c.body.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
          <a href="#quote" className="motion-button mt-4 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-4 font-semibold text-primary-foreground shadow-soft">Request Quote <ArrowRight className="size-4" /></a>
        </div>
        <div>
          <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Packaging we produce · {c.images.length} examples</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {c.images.map((src, i) => <ProductTile key={src} src={src} alt={`${packName(src)} packaging`} eager={i < 3} />)}
          </div>
        </div>
      </section>

      <section className="border-y bg-secondary/40 py-14">
        <h2 className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Some Of Our Clients</h2>
        <ul className="mx-auto mt-8 flex max-w-6xl flex-wrap items-center justify-center gap-x-12 gap-y-6 px-6">
          {clients.map((cl) => <li key={cl.src}><img src={cl.src} alt={`${cl.name} logo`} loading="lazy" className="h-12 w-auto opacity-80 grayscale hover:grayscale-0" /></li>)}
        </ul>
      </section>

      <section id="quote" className="mx-auto grid max-w-7xl scroll-mt-28 gap-12 px-6 py-24 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary-glow">Request A Quote</p>
          <h2 className="mt-4 text-4xl font-extrabold font-wide">{c.name} packaging quote</h2>
          <p className="mt-4 text-lg text-muted-foreground">Let our team of experts assist you with finding the best they possibly can.</p>
        </div>
        <div className="rounded-3xl border bg-card p-8 shadow-soft">
          <EnquiryForm defaultKind="quote" defaultCategory={c.name} />
        </div>
      </section>

      {prev && next && (
        <nav aria-label="More categories" className="mx-auto grid max-w-7xl gap-4 px-6 pb-24 sm:grid-cols-2">
          <Link to="/products/$slug" params={{ slug: prev.slug }} className="motion-card group relative flex items-center gap-4 rounded-2xl border bg-card p-6 hover:border-primary">
            <ArrowLeft className="size-5 transition-transform group-hover:-translate-x-1" />
            <span><span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">Previous</span><span className="font-bold">{prev.name}</span></span>
          </Link>
          <Link to="/products/$slug" params={{ slug: next.slug }} className="motion-card group relative flex items-center justify-end gap-4 rounded-2xl border bg-card p-6 text-right hover:border-primary">
            <span><span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">Next</span><span className="font-bold">{next.name}</span></span>
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </nav>
      )}
    </>
  );
}
