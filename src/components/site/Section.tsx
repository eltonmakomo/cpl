import type { ReactNode } from "react";

export function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`space-y-5 text-lg leading-relaxed text-muted-foreground [&_strong]:text-foreground ${className}`}>{children}</div>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`motion-card relative rounded-3xl border bg-card p-8 shadow-soft ${className}`}>{children}</div>;
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3 text-muted-foreground">
          <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary-glow" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}
