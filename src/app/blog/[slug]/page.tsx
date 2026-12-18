import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Suspense, type ComponentPropsWithoutRef } from "react";
import { Button, Card, Section } from "@/components/ui";
import { blogContent } from "@/content/site";
import { formatPostDate, getAllPosts, getPostBySlug } from "@/lib/blog";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

const mdxComponents = {
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className="mt-10 mb-3 text-2xl font-semibold tracking-tight text-foreground"
      {...props}
    />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className="mt-8 mb-2.5 text-xl font-semibold tracking-tight text-foreground"
      {...props}
    />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p className="my-4 text-base leading-relaxed text-muted" {...props} />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul className="my-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted" {...props} />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="my-4 list-decimal space-y-2 pl-6 text-base leading-relaxed text-muted"
      {...props}
    />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => <li className="pl-1" {...props} />,
  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-semibold text-foreground" {...props} />
  ),
  a: ({ href = "", ...props }: ComponentPropsWithoutRef<"a">) => {
    const isExternal = href.startsWith("http://") || href.startsWith("https://");
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
          {...props}
        />
      );
    }
    return (
      <Link
        href={href}
        className="font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
        {...props}
      />
    );
  },
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="my-6 border-l-2 border-primary-border pl-4 text-base italic text-muted"
      {...props}
    />
  ),
  code: (props: ComponentPropsWithoutRef<"code">) => (
    <code
      className="rounded bg-surface px-1.5 py-0.5 font-mono text-sm text-foreground"
      {...props}
    />
  ),
  hr: (props: ComponentPropsWithoutRef<"hr">) => (
    <hr className="my-8 border-border" {...props} />
  ),
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: blogContent.index.metadata.title,
    };
  }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      title: `${post.title} | NodNul`,
      description: post.description,
    },
  };
}

async function BlogPostContent({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const { post: postCopy } = blogContent;

  return (
    <>
      <Section spacing="lg">
        <article className="mx-auto max-w-3xl">
          <div className="space-y-4 border-b border-border pb-8">
            <Link
              href={postCopy.backToBlogHref}
              className="inline-block text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              {postCopy.backToBlogLabel}
            </Link>
            {post.date ? (
              <time dateTime={post.date} className="block text-sm text-subtle">
                {formatPostDate(post.date)}
              </time>
            ) : post.status ? (
              <span className="block text-sm text-subtle">{post.status}</span>
            ) : null}
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {post.title}
            </h1>
            {post.description && (
              <p className="text-lg leading-relaxed text-muted">{post.description}</p>
            )}
          </div>

          <div className="pt-6">
            <MDXRemote source={post.content} components={mdxComponents} />
          </div>
        </article>
      </Section>

      <Section surface="muted" spacing="md">
        <Card className="mx-auto flex max-w-3xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-lg space-y-2">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              {postCopy.cta.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted">{postCopy.cta.description}</p>
          </div>
          <Button href={postCopy.cta.buttonHref} size="lg" className="shrink-0">
            {postCopy.cta.buttonLabel}
          </Button>
        </Card>
      </Section>
    </>
  );
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  return (
    <Suspense
      fallback={
        <Section spacing="lg">
          <div className="mx-auto max-w-3xl space-y-4">
            <div className="h-4 w-24 rounded bg-surface" />
            <div className="h-10 w-3/4 rounded bg-surface" />
            <div className="h-5 w-full rounded bg-surface" />
          </div>
        </Section>
      }
    >
      <BlogPostContent params={params} />
    </Suspense>
  );
}
