import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import factory from "@/assets/factory.jpg.asset.json";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/media")({
  head: () => seo("Media", "News, blog, photo and video galleries from CPL Packaging."),
  component: Page,
});

const items = [
  { to: "/news", t: "News", d: "The latest news from CPL." },
  { to: "/blog", t: "Blog", d: "Stories from the factory floor." },
  { to: "/gallery/photos", t: "Photo Gallery", d: "Factory images, machinery and staff at work." },
  { to: "/gallery/videos", t: "Video Gallery", d: "Watch CPL in action." },
] as const;

function Page() {
  return (
    <>
      <PageHero eyebrow="Media" title="Media" image={factory.url} />
      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-24 sm:grid-cols-2">
        {items.map((i) => (
          <Link key={i.to} to={i.to} className="group rounded-3xl border bg-card p-10 shadow-soft hover:shadow-lift">
            <h2 className="text-3xl font-extrabold font-wide">{i.t}</h2>
            <p className="mt-3 text-muted-foreground">{i.d}</p>
            <ArrowRight className="mt-6 size-5 text-primary transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </section>
    </>
  );
}
