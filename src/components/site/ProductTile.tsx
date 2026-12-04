export function ProductTile({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) {
  return (
    <figure className="group relative aspect-square overflow-hidden rounded-2xl border bg-card p-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,var(--secondary),transparent_70%)]" />
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="img-enhance relative size-full object-contain transition-transform duration-500 group-hover:scale-105"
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
