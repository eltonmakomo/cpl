import { createFileRoute } from "@tanstack/react-router";
import plant from "@/assets/plant.jpg.asset.json";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { BulletList } from "@/components/site/Section";
import { QuoteCta } from "@/components/site/QuoteCta";

export const Route = createFileRoute("/sustainability/environmental-responsibility")({
  head: () => seo("Environmental Responsibility", "Flexible packaging – less waste in the first place."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Sustainability" title="Environmental Responsibility" image={plant.url} crumbs={[{ label: "Sustainability", to: "/sustainability" }]} intro="Flexible Packaging – Less Waste in the First Place" />
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2">
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>As a whole, the technology and innovations of the flexible packaging industry have led to package minimization, waste reduction, and reduced energy consumption.</p>
          <p>The flexible packaging industry continues to devote resources to developing products that are sustainable and safe for the environment.</p>
          <p>Our organization has a dedicated team of professionals committed to looking for new ways to reduce our impact on the environment. Through our efforts, the employees of our companies and the communities in which we operate benefit through reductions in energy use, preservation of air quality, landfill waste reduction, and a better living and working environment.</p>
        </div>
        <div className="rounded-3xl bg-brand p-10 text-primary-foreground shadow-soft [&_li]:text-primary-foreground/85">
          <h2 className="mb-6 text-2xl font-bold">When compared to other packaging formats, flexible packaging generally:</h2>
          <BulletList items={["weighs less – resulting in less waste.", "has a better product-to-package ratio.", "consumes less energy in manufacturing and transport", "generates less greenhouse gas emissions.", "contributes less to landfill waste (even when including recycling rates of other packaging formats)."]} />
        </div>
      </section>
      <QuoteCta />
    </>
  );
}
