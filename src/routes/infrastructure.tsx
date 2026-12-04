import { createFileRoute } from "@tanstack/react-router";
import plant from "@/assets/plant.jpg.asset.json";
import factory from "@/assets/factory.jpg.asset.json";
import machines from "@/assets/machines.jpg.asset.json";
import staff from "@/assets/staff.jpg.asset.json";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { BulletList } from "@/components/site/Section";
import { QuoteCta } from "@/components/site/QuoteCta";

export const Route = createFileRoute("/infrastructure")({
  head: () => seo("Infrastructure", "CPL's 3 acre modern flexible packaging manufacturing plant in Willowvale, Harare."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Infrastructure" image={plant.url} crumbs={[{ label: "About", to: "/about" }]} />
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2">
        <p className="text-xl leading-relaxed text-muted-foreground">CPL has a 3 Acre modern manufacturing plant in Willowvale Harare Zimbabwe, about 15 Km from the CBD, with a sophisticated and well-integrated infrastructure set-up, Flexible Packaging Industry equipped with all pre and post manufacturing facilities vital for the production and sale of quality Flexible Packaging Films as well as for proper processing of raw materials procurement.</p>
        <div className="grid grid-cols-2 gap-4">
          <img src={factory.url} alt="CPL factory floor" loading="lazy" className="img-enhance col-span-2 aspect-[16/9] w-full rounded-3xl object-cover shadow-lift" />
          <img src={machines.url} alt="Simplex laminating machine at CPL" loading="lazy" className="img-enhance aspect-square w-full rounded-3xl object-cover" />
          <img src={staff.url} alt="CPL operator at a pouch making machine" loading="lazy" className="img-enhance aspect-square w-full rounded-3xl object-cover" />
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-24 md:grid-cols-3">
        <div className="motion-card relative rounded-3xl border bg-card p-8 shadow-soft">
          <h2 className="text-2xl font-bold">Storage / Distribution</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">Spacious storage facility provides for effective storage of all raw materials that ensures no let-up in feeding the demand of Production Department. In addition, it also facilitates for storage of all finished goods that are packed for delivery to the market.</p>
          <p className="mt-3 leading-relaxed text-muted-foreground">The Storage facility is well backed by a well-knit Distribution network unit that ensures proper and on-time distribution of raw materials and finished goods.</p>
        </div>
        <div className="motion-card relative rounded-3xl border bg-card p-8 shadow-soft">
          <h2 className="text-2xl font-bold">Scrap / Waste Management</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">As an environmentally conscious company, all steps are taken to ensure that all waste scrap material generated are documented, shredded and disposed off most efficiently, without causing any ecological damage.</p>
        </div>
        <div className="motion-card relative rounded-3xl bg-ink p-8 text-ink-foreground shadow-soft">
          <h2 className="text-2xl font-bold">Other Machineries</h2>
          <div className="mt-5 [&_li]:text-ink-foreground/75">
            <BulletList items={["Rotogravure printing presses (including “Auto Registration control system & Web video”).", "Flexographic printing presses.", "Slitting & Rewinding machines.", "Pouch making machines (Including Self Standing Pouches with a Zipper)."]} />
          </div>
        </div>
      </section>
      <QuoteCta />
    </>
  );
}
