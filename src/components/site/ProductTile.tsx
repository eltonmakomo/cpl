export function ProductTile({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) {
  return (
    <figure className="motion-card group relative aspect-square overflow-hidden rounded-2xl border bg-card p-4 shadow-soft">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,var(--secondary),transparent_70%)] transition-transform duration-700 group-hover:scale-110" />
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="img-enhance relative size-full object-contain transition-transform duration-700 ease-out group-hover:scale-110"
      />
    </figure>
  );
}

export const packName = (src: string) =>
  (src.split("/").pop() ?? "")
    .replace(/\.(jpe?g|png)$/i, "")
    .replace(/[-_](FINAL|2021|0|1|22|222).*$/i, "")
    .replace(/[-_]+/g, " ")
    .trim();
