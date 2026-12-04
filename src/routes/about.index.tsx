import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import sign from "@/assets/sign.jpg.asset.json";
import plant from "@/assets/plant.jpg.asset.json";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { Prose } from "@/components/site/Section";
import { QuoteCta } from "@/components/site/QuoteCta";

export const Route = createFileRoute("/about/")({
  head: () => seo("About CPL — Overview", "CPL is a major supplier of high quality flexible packaging materials to leading Zimbabwean companies, regional manufacturers and retailers."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Overview" image={sign.url} intro="A major supplier of high quality flexible packaging materials for over 60 years." />
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-[1.3fr_1fr]">
        <Prose>
          <p>CPL is a major supplier of high quality flexible packaging materials to leading Zimbabwean companies, regional manufacturers and retailers of consumer and industrial goods. Our major markets are the snacks and confectionery, chemicals, soaps and detergents, food and beverages, horticulture, grain pre-packing and pharmaceutical industries.</p>
          <p>CPL has three Divisions, namely CPL Convertor, Graphiti, and Maxpak. CPL is an Bureau Veritas FSSC version 5.1 Certified company that has been in business for over 60 years, and has an enormous capacity of producing over 1000 Tonnes of packaging materials per annum. In particular, what really sets us apart is that we are the <strong>ONLY</strong> Zimbabwean company with full time experience in Bopp, PET and lamination expertise in the country. In addition, CPL is the only company in Zimbabwe with a full range of Laminated Pouch Making Equipment as well as having Rotogravure Printing, waxing machine and solvent less lamination technology in Zimbabwe. Distinguishing characteristics of our business is the combination of management experience, sales and technical experience, high-quality, innovative products and exceptional customer service.</p>
          <p>Maintaining quality and provision of price competitive products and services has allowed CPL to enjoy a good market share within and beyond our borders. In the export market we compete successfully with regional and international competitors. Our firm position as a preferred supplier is shown in the marked growth of our local and export markets.</p>
          <p>The influx of imported finished products from neighbouring and overseas countries with attractive, eye-catching graphics prompted our clients to revamp their packaging. We were honoured to be involved in many such cases and are pleased to see high aesthetic packaging standards that compete well with imported finished products.</p>
        </Prose>
        <aside className="space-y-6">
          <img src={plant.url} alt="CPL factory building in Willowvale, Harare" loading="lazy" className="img-enhance aspect-[4/3] w-full rounded-3xl object-cover shadow-lift" />
          <div className="grid grid-cols-2 gap-4">
            {[["60+", "Years in business"], ["1000+", "Tonnes per annum"], ["3", "Divisions"], ["5.1", "FSSC version"]].map(([v, l]) => (
              <div key={l} className="rounded-2xl border bg-card p-5">
                <p className="font-display text-3xl font-black font-wide text-primary">{v}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted-foreground">{l}</p>
              </div>
            ))}
          </div>
          <nav className="rounded-2xl border bg-secondary/50 p-5" aria-label="About section">
            {([["/about/history", "Our History"], ["/about/corporate-profile", "Corporate Profile"], ["/about/business-units", "Business Units"], ["/infrastructure", "Infrastructure"]] as const).map(([to, l]) => (
              <Link key={to} to={to} className="flex items-center justify-between border-b py-3 font-semibold last:border-0 hover:text-primary">{l}<ArrowRight className="size-4" /></Link>
            ))}
          </nav>
        </aside>
      </section>
      <QuoteCta />
    </>
  );
}
