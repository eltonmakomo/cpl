import { createFileRoute } from "@tanstack/react-router";
import { Compass, Target } from "lucide-react";
import closeup from "@/assets/machine-closeup.jpg.asset.json";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { BulletList, Card } from "@/components/site/Section";
import { QuoteCta } from "@/components/site/QuoteCta";

export const Route = createFileRoute("/about/corporate-profile")({
  head: () => seo("Corporate Profile", "CPL's mission, vision, executive profile, products and operating model."),
  component: Page,
});

const offer = ["Rotogravure Printing up to 8 Colours", "Rotogravure Printing up to 6 Colours", "Solvent-Free Lamination", "Pouch/Bag Making Various Styles", "Reel Stock in both mono and laminated films", "Full in-house Artwork Origination Design Studio", "Off-the shelf packaging through our retail outlet MaxPak"];
const model = ["Personal service – Customer relationships are our strengths", "Innovation on all packaging", "Highly service orientated team", "High level of technical knowledge", "Many years of experience", "Our aim to achieve the impossible", "The full solution, we are not just a packaging supplier", "NORDMECCANICA solvent free simplex machine from Italy. Solvent free laminations reduce the pollution and is safe for consumption."];

function Page() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Corporate Profile" image={closeup.url} crumbs={[{ label: "About", to: "/about" }]} />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-brand p-10 text-primary-foreground shadow-soft">
            <Target className="size-9 text-yellow" />
            <h2 className="mt-6 text-sm font-semibold uppercase tracking-[0.24em] text-primary-foreground/70">Mission Statement</h2>
            <p className="mt-3 text-3xl font-extrabold font-wide leading-tight">To provide consistent along with ethical and reliable service.</p>
          </div>
          <div className="rounded-3xl bg-ink p-10 text-ink-foreground shadow-soft">
            <Compass className="size-9 text-cyan" />
            <h2 className="mt-6 text-sm font-semibold uppercase tracking-[0.24em] text-ink-foreground/60">Vision</h2>
            <p className="mt-3 text-3xl font-extrabold font-wide leading-tight">To become the major supplier of concerted flexible package to the region.</p>
          </div>
        </div>
        <Card className="mt-6">
          <h2 className="text-2xl font-bold">Executive Profile</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">CPL is the only Zimbabwean company with over 60 Years full time experience in the supply of high aesthetic laminated flexible packaging. Apart from the technical experience, we boast of some of the most modern equipment in our production processes which enable us to produce the best possible quality available locally.</p>
        </Card>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Card><h2 className="mb-6 text-2xl font-bold">What we offer: Product</h2><BulletList items={offer} /></Card>
          <Card><h2 className="mb-6 text-2xl font-bold">Our Model</h2><BulletList items={model} /></Card>
        </div>
      </section>
      <QuoteCta />
    </>
  );
}
