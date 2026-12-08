import { useEffect, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ParallaxImage } from "./ParallaxImage";
import s2 from "@/assets/slider2.jpg.asset.json";
import s3 from "@/assets/slider3.jpg.asset.json";
import s4 from "@/assets/slider4.jpg.asset.json";
import factoryVideo from "@/assets/surf_production.mp4.asset.json";
import factoryPoster from "@/assets/surf_production_poster.jpg.asset.json";

const slides: { image: string; alt: string; video?: string }[] = [
  { image: factoryPoster.url, video: factoryVideo.url, alt: "CPL operator inspecting freshly printed empty Surf detergent packs beside the printing press" },
  { image: s2.url, alt: "Snack and biscuit packaging printed by CPL" },
  { image: s3.url, alt: "Soap, detergent and confectionery packaging printed by CPL" },
  { image: s4.url, alt: "Dairy, tea and frozen food packaging printed by CPL" },
];

export function HomeBannerSlider({ children }: { children: ReactNode }) {
  const [viewportRef, api] = useEmblaCarousel({ loop: true, duration: 35 });
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(preference.matches);
      api?.reInit({ duration: preference.matches ? 0 : 35 });
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, [api]);

  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    update();
    api.on("select", update);
    return () => { api.off("select", update); };
  }, [api]);

  useEffect(() => {
    if (!api || paused || interacting || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) api.scrollNext();
    }, 6500);
    return () => window.clearInterval(timer);
  }, [api, paused, interacting, reducedMotion, selected]);

  const controlClass = "rounded-full border border-ink-foreground/25 bg-ink/35 text-ink-foreground hover:bg-ink/60 hover:text-ink-foreground";

  return (
    <div
      role="region"
      aria-label="CPL packaging banner"
      aria-roledescription="carousel"
      className="relative isolate flex min-h-[min(680px,78svh)] items-center overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-28"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") { event.preventDefault(); api?.scrollPrev(); }
        if (event.key === "ArrowRight") { event.preventDefault(); api?.scrollNext(); }
      }}
    >
      <div ref={viewportRef} className="absolute inset-0 -z-20 overflow-hidden">
        <div className="flex h-full touch-pan-y">
          {slides.map((slide, index) => (
            <div key={slide.image} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}`} aria-hidden={index !== selected} className="relative h-full min-w-0 flex-[0_0_100%] overflow-hidden">
              {slide.video ? (
                reducedMotion
                  ? <img src={slide.image} alt={slide.alt} fetchPriority="high" width={1920} height={1080} className="absolute inset-0 size-full object-cover object-center" />
                  : <video src={slide.video} poster={slide.image} autoPlay muted loop playsInline aria-label={slide.alt} className="absolute inset-0 size-full object-cover object-center" />
              ) : (
                <ParallaxImage src={slide.image} alt={slide.alt} fetchPriority="low" speed={0.04} scale={1.08} className="img-enhance absolute inset-0 size-full object-cover object-center" />
              )}
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-ink/80 via-ink/45 to-ink/10" />
      <div className="pointer-events-none w-full [&_a]:pointer-events-auto">{children}</div>
      <div className="absolute inset-x-0 bottom-6 mx-auto flex max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-1" aria-label="Choose banner image">
          {slides.map((slide, index) => (
            <Button key={slide.image} variant="ghost" size="icon" aria-label={`Show slide ${index + 1}`} aria-current={selected === index ? "true" : undefined} title={`Show slide ${index + 1}`} onClick={() => api?.scrollTo(index)} className="rounded-full hover:bg-ink/35">
              <span className={`h-1.5 rounded-full transition-all duration-500 motion-reduce:transition-none ${selected === index ? "w-6 bg-ink-foreground" : "w-1.5 bg-ink-foreground/45"}`} />
            </Button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {!reducedMotion && <Button variant="ghost" size="icon" className={controlClass} aria-label={paused ? "Play slideshow" : "Pause slideshow"} title={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused(!paused)}>{paused ? <Play /> : <Pause />}</Button>}
          <Button variant="ghost" size="icon" className={controlClass} aria-label="Previous slide" title="Previous slide" onClick={() => api?.scrollPrev()}><ChevronLeft /></Button>
          <Button variant="ghost" size="icon" className={controlClass} aria-label="Next slide" title="Next slide" onClick={() => api?.scrollNext()}><ChevronRight /></Button>
        </div>
      </div>
    </div>
  );
}