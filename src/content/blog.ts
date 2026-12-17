/**
 * Centralized UI copy for /blog and /blog/[slug].
 * Keep all user-facing strings here so translation/localization can be added later.
 */

export const blogContent = {
  index: {
    metadata: {
      title: "Blog — Nodnul",
      description:
        "Practical notes from Nodnul on software engineering, marketing channel testing, and building products.",
    },
    badge: "Blog",
    // TODO: Confirm final Blog index headline and intro copy
    heading: "Notes & Guides",
    description:
      "Plain-spoken writing on testing marketing channels, reaching early customers, and building practical software.",
    readMoreLabel: "Read article →",
    emptyState: "No articles published yet.",
  },
  post: {
    backToBlogLabel: "← Back to blog",
    backToBlogHref: "/blog",
    cta: {
      // TODO: Review blog post footer CTA copy
      heading: "Want to talk through what you are building?",
      description:
        "If you are working through product, engineering, or early channel questions, we would be glad to chat.",
      buttonLabel: "Talk to us",
      buttonHref: "/contact",
    },
  },
} as const;
