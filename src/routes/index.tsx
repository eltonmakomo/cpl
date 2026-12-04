import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Factory, Layers, Leaf, Printer, ShieldCheck, Sparkles } from "lucide-react";
import s2 from "@/assets/slider2.jpg.asset.json";
import s3 from "@/assets/slider3.jpg.asset.json";
import s4 from "@/assets/slider4.jpg.asset.json";
import sign from "@/assets/sign.jpg.asset.json";
import closeup from "@/assets/machine-closeup.jpg.asset.json";
import staff from "@/assets/staff.jpg.asset.json";
import factory from "@/assets/factory.jpg.asset.json";
import { awards, categories, clients, posts } from "@/lib/content";
import { seo } from "@/lib/seo";
import { Eyebrow } from "@/components/site/PageHero";
import { QuoteCta } from "@/components/site/QuoteCta";
import { ParallaxImage } from "@/components/site/ParallaxImage";

export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "Flexible Packaging Manufacturer in Zimbabwe",
      "CPL is the only Zimbabwean company with over 60 years full time experience in the supply of high aesthetic laminated flexible packaging.",
    ),
  component: Index,
});

const capabilities = [
  { icon: Printer, title: "Rotogravure Printing", text: "Rotogravure Printing up to 8 Colours and up to 6 Colours." },
  { icon: Layers, title: "Solvent-Free Lamination", text: "NORDMECCANICA solvent free simplex machine from Italy. Solvent free laminations reduce the pollution and is safe for consumption." },
  { icon: Factory, title: "Pouch / Bag Making", text: "Pouch/Bag Making Various Styles, including Self Standing Pouches with a Zipper." },
  { icon: Sparkles, title: "In-house Design Studio", text: "Full in-house Artwork Origination Design Studio, plus reel stock in both mono and laminated films." },
];

function Index() {
  const latest = posts.slice(0, 3);
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink-gradient pt-32 text-ink-foreground sm:pt-40">
        <div aria-hidden className="absolute -left-40 top-20 -z-10 size-[36rem] rounded-full bg-primary-glow/25 blur-3xl" />
        <div aria-hidden className="absolute right-0 top-0 -z-10 h-full w-1/2 bg-[linear-gradient(90deg,transparent,color-mix(in_oklab,var(--cyan)_8%,transparent))]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="animate-rise flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              <span className="cmyk-bar h-1 w-12 rounded-full" /> The Packaging People · Since 1959
            </p>
            <h1 className="animate-rise mt-6 text-5xl font-black font-wide leading-[0.95] sm:text-7xl xl:text-8xl">
              Packaging<br />that makes<br />
              <span className="bg-linear-to-r from-cyan via-accent to-primary-glow bg-clip-text text-transparent">brands shine.</span>
            </h1>
            <p className="animate-rise mt-8 max-w-xl text-lg leading-relaxed text-ink-foreground/75">
              CPL is the only Zimbabwean company with over 60 years full time experience in the supply of high aesthetic laminated flexible packaging.
            </p>
            <div className="animate-rise mt-10 flex flex-wrap gap-3">
              <Link to="/contact" hash="quote" className="motion-button inline-flex items-center gap-2 rounded-full bg-brand px-7 py-4 font-semibold shadow-soft">
                Request a Quote <ArrowRight className="size-4" />
              </Link>
              <Link to="/products" className="motion-button glass-dark inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold">
                Explore Products
              </Link>
            </div>
          </div>

          <div className="relative h-[440px] sm:h-[540px]">
            <ParallaxImage src={s2.url} alt="Snack and biscuit packaging printed by CPL" fetchPriority="high" speed={0.04} scale={1.08} className="hero-photo img-enhance absolute right-0 top-0 h-[62%] w-[92%] rounded-3xl object-cover shadow-lift" />
            <ParallaxImage src={s3.url} alt="Soap, detergent and confectionery packaging printed by CPL" speed={0.07} scale={1.1} className="hero-photo img-enhance absolute bottom-10 left-0 h-[46%] w-[66%] rounded-3xl border-4 border-ink object-cover shadow-lift" />
            <ParallaxImage src={s4.url} alt="Dairy, tea and frozen food packaging printed by CPL" speed={0.1} scale={1.12} className="hero-photo img-enhance absolute bottom-0 right-4 h-[34%] w-[40%] rounded-2xl border-4 border-ink object-cover shadow-lift" />
            <div className="glass-dark absolute left-6 top-8 rounded-2xl px-5 py-4">
              <p className="font-display text-4xl font-black font-wide">60+</p>
              <p className="text-xs uppercase tracking-[0.2em] text-ink-foreground/70">Years of experience</p>
            </div>
          </div>
        </div>
        <div className="border-t border-ink-foreground/10">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-6 lg:grid-cols-4">
            {[
              ["1000+", "Tonnes per annum capacity"],
              ["8", "Colour rotogravure printing"],
              ["FSSC 22000", "Bureau Veritas certified"],
              ["3 Acres", "Plant in Willowvale, Harare"],
            ].map(([v, l]) => (
              <div key={l} className="py-8 pr-4">
                <dt className="font-display text-2xl font-extrabold font-wide sm:text-3xl">{v}</dt>
                <dd className="mt-1 text-sm text-ink-foreground/60">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2">
        <div className="relative">
          <div className="overflow-hidden rounded-3xl shadow-lift">
            <ParallaxImage src={sign.url} alt="CPL — The Packaging People sign at the Willowvale factory" loading="lazy" speed={0.05} scale={1.1} className="hero-photo img-enhance aspect-[4/3] w-full object-cover" />
          </div>
          <div className="absolute -bottom-10 -right-4 hidden w-56 overflow-hidden rounded-2xl border-8 border-background shadow-lift sm:block">
            <ParallaxImage src={closeup.url} alt="Control panel of a CPL rotogravure printing press" loading="lazy" speed={0.08} scale={1.12} className="hero-photo img-enhance block w-full" />
          </div>
        </div>
        <div>
          <Eyebrow>About CPL</Eyebrow>
          <h2 className="mt-5 text-4xl font-extrabold font-wide leading-tight sm:text-5xl">High-performance packaging, made in Zimbabwe.</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            A part from the technical experience, we boast of some of the most modern equipment in our production processes which enable us to produce the best quality available locally.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            CPL has three Divisions, namely CPL Convertor, Graphiti, and Maxpak — supplying leading Zimbabwean companies, regional manufacturers and retailers of consumer and industrial goods.
          </p>
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:gap-3 transition-all">
            Learn More <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* Products */}
      <section className="bg-secondary/60 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>Browse Our Range Of Products</Eyebrow>
              <h2 className="mt-5 max-w-2xl text-4xl font-extrabold font-wide leading-tight sm:text-5xl">Packaging for every shelf.</h2>
            </div>
            <Link to="/products" className="inline-flex items-center gap-2 font-semibold text-primary">All products <ArrowRight className="size-4" /></Link>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c, i) => (
              <Link
                key={c.slug}
                to="/products/$slug"
                params={{ slug: c.slug }}
                className={`motion-card group relative flex flex-col overflow-hidden rounded-3xl border bg-card p-6 shadow-soft ${i === 0 ? "lg:col-span-2 lg:row-span-2" : ""}`}
              >
                <span className="text-xs font-semibold text-muted-foreground">0{i + 1}</span>
                <div className={`relative my-4 flex flex-1 items-center justify-center ${i === 0 ? "min-h-64" : "min-h-36"}`}>
                  <div aria-hidden className="absolute inset-4 rounded-full bg-[radial-gradient(circle,var(--secondary),transparent_70%)]" />
                  <img src={c.images[0]} alt={`${c.name} packaging example`} loading="lazy" className={`img-enhance relative object-contain transition-transform duration-700 ease-out group-hover:scale-110 ${i === 0 ? "max-h-72" : "max-h-36"}`} />
                </div>
                <h3 className="text-xl font-bold">{c.name}</h3>
                {i === 0 && <p className="mt-2 text-sm text-muted-foreground">{c.short}</p>}
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">View range <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="relative isolate overflow-hidden bg-ink py-24 text-ink-foreground">
        <ParallaxImage src={factory.url} alt="" loading="lazy" speed={0.08} scale={1.14} className="img-enhance absolute inset-0 -z-10 size-full object-cover opacity-55" />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-ink/80 via-ink/45 to-ink/80" />
        <div className="mx-auto max-w-7xl px-6">
          <Eyebrow light>Manufacturing Capabilities</Eyebrow>
          <h2 className="mt-5 max-w-3xl text-4xl font-extrabold font-wide leading-tight sm:text-5xl">The full solution — we are not just a packaging supplier.</h2>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c) => (
              <div key={c.title} className="motion-card glass-dark relative rounded-3xl p-7">
                <c.icon className="size-8 text-accent" />
                <h3 className="mt-6 text-xl font-bold">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-foreground/70">{c.text}</p>
              </div>
            ))}
          </div>
          <Link to="/infrastructure" className="mt-10 inline-flex items-center gap-2 font-semibold text-accent">See our infrastructure <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      {/* Quality + Sustainability */}
      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-24 lg:grid-cols-2">
        <Link to="/quality-assurance" className="motion-card group relative overflow-hidden rounded-3xl border bg-card p-10 shadow-soft">
          <ShieldCheck className="size-10 text-primary-glow" />
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Quality Assurance</p>
          <h3 className="mt-3 text-3xl font-extrabold font-wide">First FSSC 22000 certified packaging company in Zimbabwe.</h3>
          <p className="mt-4 text-muted-foreground">UKAS FSSC 22000 certified, and SMETA 4 Pillar Audit Certified with effect from January 2015.</p>
          <span className="mt-6 inline-flex items-center gap-2 font-semibold text-primary">Our certifications <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
        </Link>
        <Link to="/sustainability" className="motion-card group relative overflow-hidden rounded-3xl bg-brand p-10 text-primary-foreground shadow-soft">
          <Leaf className="size-10 text-yellow" />
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.24em] text-primary-foreground/70">Sustainability</p>
          <h3 className="mt-3 text-3xl font-extrabold font-wide">Flexible Packaging – Less Waste in the First Place.</h3>
          <p className="mt-4 text-primary-foreground/80">Flexible packaging weighs less, consumes less energy in manufacturing and transport, and generates less greenhouse gas emissions.</p>
          <span className="mt-6 inline-flex items-center gap-2 font-semibold">Our responsibility <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
        </Link>
      </section>

      {/* Achievements */}
      <section className="border-y bg-secondary/40 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>Achievements</Eyebrow>
              <h2 className="mt-5 max-w-2xl text-4xl font-extrabold font-wide leading-tight sm:text-5xl">Decades of award-winning print.</h2>
            </div>
            <Link to="/achievements" className="inline-flex items-center gap-2 font-semibold text-primary">All achievements <ArrowRight className="size-4" /></Link>
          </div>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {awards.map((a) => (
              <li key={a.year + a.title} className="motion-card relative rounded-3xl border bg-card p-7">
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-black font-wide text-primary">{a.year}</span>
                  <Award className="size-6 text-accent" />
                </div>
                <h3 className="mt-4 text-lg font-bold">{a.title}</h3>
                {a.summary && <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{a.summary}</p>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* News */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Latest News</Eyebrow>
            <h2 className="mt-5 max-w-2xl text-4xl font-extrabold font-wide leading-tight sm:text-5xl">News from CPL.</h2>
            <p className="mt-4 max-w-xl text-muted-foreground">Read all the latest news and stay up to date with everything thats happening at CPL in the packaging industry.</p>
          </div>
          <Link to="/news" className="inline-flex items-center gap-2 font-semibold text-primary">View All News <ArrowRight className="size-4" /></Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {latest.map((p) => (
            <Link key={p.slug} to="/news/$slug" params={{ slug: p.slug }} className="motion-card group relative overflow-hidden rounded-3xl border bg-card shadow-soft">
              <div className="aspect-[16/10] overflow-hidden bg-secondary">
                <img src={p.image} alt="" loading="lazy" className="img-enhance size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{p.date}</p>
                <h3 className="mt-3 text-xl font-bold group-hover:text-primary">{p.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Clients */}
      <section className="overflow-hidden border-y py-16" aria-labelledby="clients-title">
        <h2 id="clients-title" className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Some Of Our Clients</h2>
        <div className="relative mt-10 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <ul className="animate-marquee flex w-max items-center gap-16">
            {[...clients, ...clients].map((c, i) => (
              <li key={i} aria-hidden={i >= clients.length} className="shrink-0">
                <img src={c.src} alt={`${c.name} logo`} loading="lazy" className="h-14 w-auto object-contain opacity-80 grayscale transition-all duration-300 hover:scale-110 hover:opacity-100 hover:grayscale-0" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Careers */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">
        <div>
          <Eyebrow>Jobs & Career</Eyebrow>
          <h2 className="mt-5 text-4xl font-extrabold font-wide leading-tight sm:text-5xl">Join Our Team</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Working at CPL is an opportunity to be part of a diverse team, creating and thriving in a culture of outperformance. We seek people with a passion for problem-solving and a collaborative approach to work. We invite you to learn more about us.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/about/business-units" className="motion-button rounded-full border px-6 py-3 font-semibold hover:bg-secondary">More About Us</Link>
            <Link to="/contact" className="motion-button rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Job Openings — Apply Here</Link>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Join us and unwrap your talent!</p>
        </div>
        <div className="overflow-hidden rounded-3xl shadow-lift">
          <ParallaxImage src={staff.url} alt="CPL staff member operating a pouch making machine" loading="lazy" speed={0.06} scale={1.1} className="hero-photo img-enhance aspect-[4/3] w-full object-cover" />
        </div>
      </section>

      <QuoteCta />
    </>
  );
}
