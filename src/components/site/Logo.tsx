import logoAsset from "@/assets/cpl-logo.png.asset.json";

export function Logo({ className = "", invert = false }: { className?: string; invert?: boolean }) {
  return (
    <img
      src={logoAsset.url}
      alt="CPL — The Packaging People"
      width={223}
      height={120}
      className={`h-11 w-auto ${invert ? "brightness-0 invert" : ""} ${className}`}
    />
  );
}
