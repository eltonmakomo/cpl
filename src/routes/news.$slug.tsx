import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { getPost, posts } from "@/lib/content";
import { PageHero } from "@/components/site/PageHero";
import { PostList } from "@/components/site/PostList";

export const Route = createFileRoute("/news/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.post;
    const title = p ? `${p.title} | CPL Packaging` : "Article not found | CPL Packaging";
    return {
      meta: [
        { title },
        { name: "description", content: p?.excerpt ?? "CPL Packaging news." },
        { property: "og:title", content: title },
        { property: "og:description", content: p?.excerpt ?? "CPL Packaging news." },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(p ? [{ property: "og:image", content: p.image }, { name: "twitter:image", content: p.image }] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  errorComponent: ({ error }) => <div className="px-6 py-40 text-center">{error instanceof Error ? error.message : "Something went wrong."}</div>,
  notFoundComponent: () => (
    <div className="px-6 py-40 text-center">
      <h1 className="text-3xl font-bold">Article not found</h1>
      <Link to="/news" className="mt-6 inline-block font-semibold text-primary">Back to news</Link>
    </div>
  ),
  component: Page,
});

function Page() {
  const { post } = Route.useLoaderData();
  const back = post.type === "blog" ? { label: "Blog", to: "/blog" } : { label: "News", to: "/news" };
  return (
    <>
      <PageHero eyebrow={post.date} title={post.title} crumbs={[back]} />
      <article className="mx-auto max-w-3xl px-6 py-20">
        <img src={post.image} alt="" className="img-enhance w-full rounded-3xl object-cover shadow-lift" />
        <div className="mt-10 space-y-5 text-lg leading-relaxed text-muted-foreground">
          {post.body.map((b) => <p key={b.slice(0, 30)}>{b}</p>)}
        </div>
        <Link to={back.to} className="mt-12 inline-flex items-center gap-2 font-semibold text-primary"><ArrowLeft className="size-4" /> Back to {back.label}</Link>
      </article>
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <h2 className="mb-8 text-2xl font-bold">More from CPL</h2>
        <PostList posts={posts.filter((p) => p.slug !== post.slug).slice(0, 3)} />
      </section>
    </>
  );
}
