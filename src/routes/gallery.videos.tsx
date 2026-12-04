import { createFileRoute } from "@tanstack/react-router";
import { Play } from "lucide-react";
import { useState } from "react";
import { contact } from "@/lib/content";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/gallery/videos")({
  head: () => seo("Video Gallery", "Videos from CPL Packaging."),
  component: Page,
});

const videos = [{ id: "kf4Glj_8sRI", title: "CPL Vid 2" }];

function Video({ id, title }: { id: string; title: string }) {
  const [play, setPlay] = useState(false);
  return (
    <figure className="overflow-hidden rounded-3xl border bg-card shadow-soft">
      <div className="relative aspect-video bg-ink">
        {play ? (
          <iframe className="size-full" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : (
          <button type="button" onClick={() => setPlay(true)} className="group size-full" aria-label={`Play ${title}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="size-full object-cover opacity-80" />
            <span className="absolute inset-0 m-auto flex size-20 items-center justify-center rounded-full bg-brand shadow-lift transition-transform group-hover:scale-110"><Play className="size-8 text-primary-foreground" /></span>
          </button>
        )}
      </div>
      <figcaption className="p-5 font-semibold">{title}</figcaption>
    </figure>
  );
}

function Page() {
  const yt = contact.social.find((s) => s.name === "YouTube");
  return (
    <>
      <PageHero eyebrow="Media" title="Video Gallery" />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-6 md:grid-cols-2">{videos.map((v) => <Video key={v.id} {...v} />)}</div>
        {yt && <a href={yt.href} target="_blank" rel="noreferrer" className="mt-10 inline-flex rounded-full border px-6 py-3 font-semibold hover:bg-secondary">More on our YouTube channel</a>}
      </section>
    </>
  );
}
