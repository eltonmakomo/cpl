import { createFileRoute } from "@tanstack/react-router";
import { posts } from "@/lib/content";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { PostList } from "@/components/site/PostList";

export const Route = createFileRoute("/blog")({
  head: () => seo("Blog", "Stories from the CPL Packaging factory floor."),
  component: () => (
    <>
      <PageHero eyebrow="Media" title="Blog" />
      <section className="mx-auto max-w-7xl px-6 py-24"><PostList posts={posts.filter((p) => p.type === "blog")} /></section>
    </>
  ),
});
