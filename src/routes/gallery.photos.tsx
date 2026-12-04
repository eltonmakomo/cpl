import { createFileRoute } from "@tanstack/react-router";
import factory from "@/assets/factory.jpg.asset.json";
import machines from "@/assets/machines.jpg.asset.json";
import staff from "@/assets/staff.jpg.asset.json";
import plant from "@/assets/plant.jpg.asset.json";
import sign from "@/assets/sign.jpg.asset.json";
import closeup from "@/assets/machine-closeup.jpg.asset.json";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/gallery/photos")({
  head: () => seo("Photo Gallery", "Photos of the CPL factory, machinery and staff at work."),
  component: Page,
});

const albums = [
  { title: "Factory Images", photos: [{ src: plant.url, alt: "CPL factory exterior" }, { src: sign.url, alt: "CPL — The Packaging People sign" }, { src: factory.url, alt: "CPL factory floor" }] },
  { title: "Machinery", photos: [{ src: machines.url, alt: "Simplex laminating machine" }, { src: closeup.url, alt: "Rotogravure press control panel" }] },
  { title: "Staff at work", photos: [{ src: staff.url, alt: "Operator at a pouch making machine" }] },
];

function Page() {
  return (
    <>
      <PageHero eyebrow="Media" title="Photo Gallery" image={factory.url} />
      <div className="mx-auto max-w-7xl space-y-20 px-6 py-24">
        {albums.map((a) => (
          <section key={a.title}>
            <h2 className="text-3xl font-extrabold font-wide">{a.title}</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {a.photos.map((p) => (
                <a key={p.src} href={p.src} target="_blank" rel="noreferrer" className="motion-card group relative block overflow-hidden rounded-3xl shadow-soft">
                  <img src={p.src} alt={p.alt} loading="lazy" className="img-enhance aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
