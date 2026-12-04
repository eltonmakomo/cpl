import { createFileRoute } from "@tanstack/react-router";
import { posts } from "@/lib/content";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { PostList } from "@/components/site/PostList";

export const Route = createFileRoute("/news/")({
  head: () => seo("News", "The latest news from CPL Packaging."),
  component: () => (
    <>
      <PageHero eyebrow="Media" title="News" intro="Read all the latest news and stay up to date with everything thats happening at CPL in the packaging industry." />
      <section className="mx-auto max-w-7xl px-6 py-24"><PostList posts={posts.filter((p) => p.type === "news")} /></section>
    </>
  ),
});
