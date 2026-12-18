import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  status?: string;
  description: string;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

function parsePostFile(fileName: string): BlogPost {
  const slug = fileName.replace(/\.mdx$/, "");
  const fullPath = path.join(BLOG_DIR, fileName);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: typeof data.title === "string" ? data.title : slug,
    date: typeof data.date === "string" ? data.date : "",
    status: typeof data.status === "string" ? data.status : undefined,
    description: typeof data.description === "string" ? data.description : "",
    content,
  };
}

/**
 * Returns metadata for all MDX blog posts in `/content/blog`, sorted newest first.
 */
export function getAllPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx"));

  return files
    .map((file) => {
      const { slug, title, date, status, description } = parsePostFile(file);
      return { slug, title, date, status, description };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

/**
 * Returns a single MDX blog post by slug, or `null` if no matching file exists.
 */
export function getPostBySlug(slug: string): BlogPost | null {
  if (!/^[a-z0-9-]+$/i.test(slug)) {
    return null;
  }

  const fullPath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) {
    return null;
  }

  return parsePostFile(`${slug}.mdx`);
}

/**
 * Formats an ISO date string (YYYY-MM-DD) for display.
 */
export function formatPostDate(dateString: string): string {
  if (!dateString) return "";
  const parsed = new Date(`${dateString}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}
