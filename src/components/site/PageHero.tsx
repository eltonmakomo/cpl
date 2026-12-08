import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs = [],
  packImage,
  packAlt = "",
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  /** Ignored: inside banners use the image-free dark style. */
  image?: string | undefined;
  crumbs?: { label: string; to: string }[];
  /** Cut-out product pack shown on the right of the banner. */
  packImage?: string | undefined;
  packAlt?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink-gradient pb-20 pt-36 text-ink-foreground sm:pt-44">
      <div aria-hidden className="absolute -right-24 top-24 -z-10 size-[28rem] rounded-full bg-primary-glow/30 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="min-w-0">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-ink-foreground/60">
          <Link to="/" className="hover:text-ink-foreground">Home</Link>
          {crumbs.map((c) => (
            <span key={c.to} className="flex items-center gap-2">
              <span>/</span>
              <Link to={c.to} className="hover:text-ink-foreground">{c.label}</Link>
            </span>
          ))}
          <span>/</span>
          <span className="text-ink-foreground/90">{title}</span>
        </nav>
        <p className="animate-rise flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-accent">
          <span className="cmyk-bar h-1 w-10 rounded-full" />
          {eyebrow}
        </p>
        <h1 className="animate-rise mt-5 max-w-4xl text-4xl font-extrabold font-wide leading-[1.02] sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {intro && <div className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-ink-foreground/75">{intro}</div>}
        </div>
        {packImage && (
          <div className="relative hidden justify-center lg:flex">
            <div aria-hidden className="absolute inset-0 m-auto size-72 rounded-full bg-primary-glow/35 blur-3xl" />
            <img src={packImage} alt={packAlt} fetchPriority="high" width={360} height={360} className="animate-rise relative max-h-80 w-auto max-w-[22rem] object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)] transition-transform duration-700 hover:-translate-y-2 hover:rotate-1" />
          </div>
        )}
      </div>
    </section>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] ${light ? "text-accent" : "text-primary-glow"}`}>
      <span className="cmyk-bar h-1 w-10 rounded-full" />
      {children}
    </p>
  );
}
