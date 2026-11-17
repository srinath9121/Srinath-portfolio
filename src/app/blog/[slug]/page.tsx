import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCover } from "@/components/blog-cover";
import { Container } from "@/components/container";
import { MdxContent } from "@/components/mdx-content";
import { heroConfig } from "@/config/hero";
import { getBlogPost, getBlogPosts } from "@/lib/mdx";
import { createPageMetadata, pageTitle } from "@/lib/metadata";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) return {};
  return createPageMetadata({
    title: pageTitle(post.title),
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.cover,
    type: "article",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  return (
    <div className="pb-16 pt-8">
      <Container className="max-w-2xl">
        <Link
          href="/blog"
          className="text-sm text-secondary transition-colors hover:text-foreground"
        >
          ← Back to blog
        </Link>

        <BlogCover
          title={post.title}
          cover={post.cover}
          className="mt-6 aspect-[2/1] w-full rounded-2xl"
          priority
        />

        <header className="mt-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{post.title}</h1>
          <p className="mt-4 text-base leading-relaxed text-secondary sm:text-lg">
            {post.description}
          </p>

          <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-border/60 bg-muted/20 p-3.5">
            <div className="flex items-center gap-3">
              <Image
                src={heroConfig.avatar}
                alt={heroConfig.name}
                width={40}
                height={40}
                className="size-10 rounded-full border border-border/80 object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-foreground">{heroConfig.name}</p>
                <p className="text-xs text-secondary">
                  Data Science · AI/ML Engineering
                </p>
              </div>
            </div>
            <p className="font-mono text-xs text-muted-foreground">{post.date}</p>
          </div>
        </header>

        <article className="prose prose-neutral dark:prose-invert mt-10 max-w-none border-t border-border pt-10">
          <MdxContent source={post.content} />
        </article>
      </Container>
    </div>
  );
}
