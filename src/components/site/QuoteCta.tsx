import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import plant from "@/assets/machines.jpg.asset.json";
import { ParallaxImage } from "./ParallaxImage";

export function QuoteCta() {
  return (
    <section className="px-3 py-20 sm:px-5">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink px-8 py-16 text-ink-foreground sm:px-14 sm:py-20">
        <ParallaxImage src={plant.url} alt="" loading="lazy" speed={0.08} scale={1.14} className="img-enhance absolute inset-0 -z-10 size-full object-cover opacity-50" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/60 to-primary/25" />
        <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">Request A Quote</p>
            <h2 className="mt-4 text-4xl font-extrabold font-wide leading-tight sm:text-5xl">
              Let’s build packaging that sells.
            </h2>
            <p className="mt-5 max-w-xl text-lg text-ink-foreground/75">
              Let our team of experts assist you with finding the best they possibly can.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link to="/contact" hash="quote" className="motion-button inline-flex items-center gap-2 rounded-full bg-background px-7 py-4 font-semibold text-primary">
              Request Quote <ArrowRight className="size-4" />
            </Link>
            <a href="mailto:sales@cpl.co.zw" className="motion-button glass-dark inline-flex items-center rounded-full px-7 py-4 font-semibold">
              sales@cpl.co.zw
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
