import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";
import { brandImages } from "@/lib/content";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { BulletList } from "@/components/site/Section";
import { QuoteCta } from "@/components/site/QuoteCta";

export const Route = createFileRoute("/graphiti-maxpak")({
  head: () => seo("Graphiti / Maxpak", "Maxpak, CPL's retail outlet in Belvedere, and Graphiti, its design and origination studio."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Divisions" title="Graphiti / Maxpak" intro="Retail packaging and in-house design origination from the CPL group." />
      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-24 lg:grid-cols-2">
        <article className="rounded-3xl border bg-card p-10 shadow-soft">
          <img src={brandImages.maxpakLogo} alt="Maxpak logo" loading="lazy" className="h-20 w-auto" />
          <div className="mt-8"><BulletList items={["Computer Labels – supplied in a wide variety of sizes for both inkjet and laser printers suitable for many applications.", "Polypropylene plastic disc or square interleaves for Burger Patties", "Grafting / Budding tape for the horticulture industry, for grafting roses and fruit trees", "Polythene rolls for school book covers and many other packaging applications."]} /></div>
          <div className="mt-8 space-y-2 rounded-2xl bg-secondary p-5 text-sm">
            <p className="flex gap-2"><MapPin className="size-4 shrink-0 text-primary" />12 Bishop Gaul, Belvedere, P O Box 3511, Harare, (Corner Bishop Gaul & Samora Machel), Zimbabwe</p>
            <p className="flex gap-2"><Phone className="size-4 shrink-0 text-primary" />WhatsApp: 0774112 267</p>
          </div>
        </article>
        <article className="rounded-3xl border bg-card p-10 shadow-soft">
          <img src={brandImages.graphiti} alt="Graphiti" loading="lazy" className="h-20 w-auto" />
          <p className="mt-8 leading-relaxed text-muted-foreground">Design creation and origination for your flexible packaging needs is our business. Using latest Desk Top Publishing we service our associate companies as well as outside commercial packaging companies.</p>
          <div className="mt-8 space-y-2 rounded-2xl bg-secondary p-5 text-sm">
            <p className="flex gap-2"><MapPin className="size-4 shrink-0 text-primary" />1 Tilbury Road, Willowvale, Harare, P O Box 3511, Harare, Zimbabwe</p>
            <p className="flex gap-2"><Phone className="size-4 shrink-0 text-primary" />Tel: (+263-4) 611 600-8 612 991-4</p>
          </div>
        </article>
      </section>
      <QuoteCta />
    </>
  );
}
