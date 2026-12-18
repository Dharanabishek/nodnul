import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Card, Section } from "@/components/ui";
import { blogContent } from "@/content/site";
import { formatPostDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: blogContent.index.metadata.title,
  description: blogContent.index.metadata.description,
  openGraph: {
    title: blogContent.index.metadata.title,
    description: blogContent.index.metadata.description,
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const { index } = blogContent;

  return (
    <Section spacing="lg">
      <div className="max-w-3xl space-y-5">
        <Badge>{index.badge}</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {index.heading}
        </h1>
        <p className="text-lg leading-relaxed text-muted">{index.description}</p>
      </div>

      {posts.length === 0 ? (
        <p className="mt-10 text-sm text-muted">{index.emptyState}</p>
      ) : (
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Card key={post.slug} className="flex flex-col justify-between space-y-5">
              <div className="space-y-2.5">
                {post.date ? (
                  <time
                    dateTime={post.date}
                    className="block text-xs font-medium text-subtle"
                  >
                    {formatPostDate(post.date)}
                  </time>
                ) : post.status ? (
                  <span className="block text-xs font-medium text-subtle">
                    {post.status}
                  </span>
                ) : null}
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="text-sm leading-relaxed text-muted">{post.description}</p>
              </div>
              <div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-sm font-medium text-primary transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {index.readMoreLabel}
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </Section>
  );
}
