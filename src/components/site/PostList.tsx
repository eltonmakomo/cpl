import { Link } from "@tanstack/react-router";
import type { Post } from "@/lib/content";

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((p) => (
        <Link key={p.slug} to="/news/$slug" params={{ slug: p.slug }} className="group overflow-hidden rounded-3xl border bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift">
          <div className="aspect-[16/10] overflow-hidden bg-secondary">
            <img src={p.image} alt="" loading="lazy" className="img-enhance size-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div className="p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{p.date}</p>
            <h2 className="mt-3 text-xl font-bold group-hover:text-primary">{p.title}</h2>
            <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{p.excerpt}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
