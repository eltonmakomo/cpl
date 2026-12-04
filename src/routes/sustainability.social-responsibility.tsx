import { createFileRoute } from "@tanstack/react-router";
import staff from "@/assets/staff.jpg.asset.json";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { QuoteCta } from "@/components/site/QuoteCta";

export const Route = createFileRoute("/sustainability/social-responsibility")({
  head: () => seo("Social Responsibility", "CPL's Social Responsibility programme and commitment to health, safety and equality."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Sustainability" title="Social Responsibility" image={staff.url} crumbs={[{ label: "Sustainability", to: "/sustainability" }]} />
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2">
        <p className="text-xl leading-relaxed text-muted-foreground">When it comes to catering to the needs of every segment of our society, we plan to give back to the people and the friends of CPL through our prestigious Social Responsibility programme. Our progressive outlook and outstanding status equip us with a great sense of responsibility towards our valued employees. Therefore, we engage in producing and applying policies that promote a working environment that upholds the highest standards of health, safety and equality. We hope to build a positive future which evolves from our present ethos. CPL has a supportive line of initiatives and strict policy towards social matters that we do not support such as underage employment. We are subsequently affecting social change and industrial growth by being a prime example.</p>
        <img src={staff.url} alt="CPL employee at work" loading="lazy" className="img-enhance aspect-[4/3] w-full rounded-3xl object-cover shadow-lift" />
      </section>
      <QuoteCta />
    </>
  );
}
