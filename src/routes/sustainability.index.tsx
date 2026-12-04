import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, HeartHandshake, Leaf } from "lucide-react";
import plant from "@/assets/plant.jpg.asset.json";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { QuoteCta } from "@/components/site/QuoteCta";

export const Route = createFileRoute("/sustainability/")({
  head: () => seo("Sustainability", "CPL's social and environmental responsibility."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Sustainability" title="Sustainability" image={plant.url} intro="Flexible Packaging – Less Waste in the First Place." />
      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-24 md:grid-cols-2">
        <Link to="/sustainability/social-responsibility" className="group rounded-3xl border bg-card p-10 shadow-soft hover:shadow-lift">
          <HeartHandshake className="size-10 text-magenta" />
          <h2 className="mt-6 text-3xl font-extrabold font-wide">Social Responsibility</h2>
          <p className="mt-4 text-muted-foreground">Policies that promote a working environment that upholds the highest standards of health, safety and equality.</p>
          <span className="mt-6 inline-flex items-center gap-2 font-semibold text-primary">Read more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
        </Link>
        <Link to="/sustainability/environmental-responsibility" className="group rounded-3xl bg-brand p-10 text-primary-foreground shadow-soft hover:shadow-lift">
          <Leaf className="size-10 text-yellow" />
          <h2 className="mt-6 text-3xl font-extrabold font-wide">Environmental Responsibility</h2>
          <p className="mt-4 text-primary-foreground/80">Package minimization, waste reduction, and reduced energy consumption.</p>
          <span className="mt-6 inline-flex items-center gap-2 font-semibold">Read more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
        </Link>
      </section>
      <QuoteCta />
    </>
  );
}
