import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ParallaxImage } from "./ParallaxImage";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  crumbs = [],
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  image?: string | undefined;
  crumbs?: { label: string; to: string }[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink-gradient pb-20 pt-36 text-ink-foreground sm:pt-44">
      {image && (
        <ParallaxImage src={image} alt="" speed={0.1} scale={1.16} className="img-enhance absolute inset-0 -z-10 size-full object-cover opacity-60" fetchPriority="high" />
      )}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/45 to-ink/15" />
      <div aria-hidden className="absolute -right-24 top-24 -z-10 size-[28rem] rounded-full bg-primary-glow/30 blur-3xl" />
      <div className="mx-auto max-w-7xl px-6">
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
