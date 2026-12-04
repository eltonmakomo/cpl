import { useEffect, useRef, type ImgHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ParallaxImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  speed?: number;
  scale?: number;
};

export function ParallaxImage({
  className,
  speed = 0.08,
  scale = 1.12,
  style,
  ...props
}: ParallaxImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastOffset = 0;

    const render = () => {
      frame = 0;
      if (reducedMotion.matches) {
        lastOffset = 0;
        image.style.transform = "none";
        return;
      }

      const rect = image.getBoundingClientRect();
      const height = image.offsetHeight;
      if (!height || rect.bottom < -height || rect.top > window.innerHeight + height) return;

      const layoutTop = rect.top - lastOffset;
      const maxOffset = (height * (scale - 1)) / 2;
      const offset = Math.max(-maxOffset, Math.min(maxOffset, -layoutTop * speed));
      lastOffset = offset;
      image.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0) scale(${scale})`;
    };

    const requestRender = () => {
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    render();
    window.addEventListener("scroll", requestRender, { passive: true });
    window.addEventListener("resize", requestRender);
    reducedMotion.addEventListener("change", requestRender);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestRender);
      window.removeEventListener("resize", requestRender);
      reducedMotion.removeEventListener("change", requestRender);
    };
  }, [scale, speed]);

  return (
    <img
      ref={imageRef}
      className={cn("transform-gpu", className)}
      style={{ ...style, transform: `scale(${scale})`, willChange: "transform" }}
      {...props}
    />
  );
}
