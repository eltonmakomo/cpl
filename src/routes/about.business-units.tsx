import { createFileRoute, Link } from "@tanstack/react-router";
import machines from "@/assets/machines.jpg.asset.json";
import { brandImages } from "@/lib/content";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { BulletList } from "@/components/site/Section";
import { QuoteCta } from "@/components/site/QuoteCta";

export const Route = createFileRoute("/about/business-units")({
  head: () => seo("Business Units", "CPL Convertor, Maxpak and Graphiti — the three divisions of CPL."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Business Units" image={machines.url} crumbs={[{ label: "About", to: "/about" }]} intro="Three divisions, one complete packaging solution." />
      <section className="mx-auto max-w-7xl space-y-8 px-6 py-24">
        <article className="grid gap-10 rounded-3xl border bg-card p-8 shadow-soft sm:p-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="font-display text-7xl font-black font-wide text-primary/15">01</p>
            <h2 className="mt-2 text-3xl font-extrabold font-wide">CPL Convertor</h2>
          </div>
          <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>CPL Convertor welcomes you to browse through an exclusive online collection of packaging material, which is rated high on quality by international standards. We have received Bureau Veritus FSSC Version 5.1 certification, regional and global accolades as an acknowledgment of our quality packaging materials and services. Our materials can be custom printed with required messages, logos and designs. Our collection contains food packaging, Pharmaceutical packaging, soaps and detergent packaging, stand up pouch, Dot pack, soups packaging, snacks and confectionery packaging, bread rolls packaging, crisps packaging, chocolate packaging, wafer packaging, pasta packaging, cheese packaging, toffee wrappers, chewing gum wrappers, sweet wrappers, chocolate wrappers and many more.</p>
            <p>For more information on our full range of products, please visit the <Link to="/products" className="font-semibold text-primary underline">Products section</Link> on this website and explore our world of quality flexible packaging materials.</p>
          </div>
        </article>
        <article className="grid gap-10 rounded-3xl border bg-card p-8 shadow-soft sm:p-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="font-display text-7xl font-black font-wide text-primary/15">02</p>
            <h2 className="mt-2 text-3xl font-extrabold font-wide">MAXPAK</h2>
            <img src={brandImages.maxpakLogo} alt="Maxpak logo" loading="lazy" className="mt-6 h-16 w-auto" />
          </div>
          <div className="space-y-5 text-muted-foreground">
            <p className="text-lg leading-relaxed">This is the retail division of the group of companies; situated close to Harare city centre for your convenience, where you can purchase smaller quantities of most products. Lots of safe parking space, complimented by a quick and efficient service.</p>
            <p className="font-semibold text-foreground">Our products and services on offer include:</p>
            <BulletList items={["Computer Labels – supplied in a wide variety of sizes for both inkjet and laser printers suitable for many applications.", "Polypropylene / Bopp Bags and Reels – supplied in various sizes to suit many needs.", "A beautiful selection of Giftwrap", "Polypropylene plastic disc or square interleaves for Burger Patties", "Grafting / Budding tape for the horticulture industry, for grafting roses and fruit trees", "Polythene rolls for school book covers and many other packaging applications."]} />
            <div className="rounded-2xl bg-secondary p-5 text-sm">
              <p className="font-semibold text-foreground">Contact Us:</p>
              <p>12 Bishop Gaul, Belvedere, Harare. (Corner Bishop Gaul & Samora Machel)</p>
              <p>Tel/Fax: (263-4) 791626 · WhatsApp: 0774112 267</p>
            </div>
          </div>
        </article>
        <article className="grid gap-10 rounded-3xl border bg-card p-8 shadow-soft sm:p-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="font-display text-7xl font-black font-wide text-primary/15">03</p>
            <h2 className="mt-2 text-3xl font-extrabold font-wide">GRAPHITI</h2>
          </div>
          <div className="space-y-5 text-muted-foreground">
            <p className="text-lg leading-relaxed">Design creation and origination for your flexible packaging needs is our business. Using latest Desk Top Publishing we service our associate companies as well as outside commercial packaging companies. In addition to designing, we also specialize in re-drawing of artwork. We can handle any creative graphic design software in our studio including Freehand, CorelDraw, Adobe Illustrator, Photoshop and InDesign.</p>
            <p className="font-semibold text-foreground">Other Services we offer include:</p>
            <BulletList items={["Concept design", "Page Layout", "A4 Laser colour printing.", "A3 and A4 Ink jet black and white printing", "Newspaper adverts, consultancy and advertising."]} />
          </div>
        </article>
      </section>
      <QuoteCta />
    </>
  );
}
