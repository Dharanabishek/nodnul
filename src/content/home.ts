/**
 * Copy for the Home page (`src/app/page.tsx`).
 * Kept centralized so localization/translation can be added later.
 */
export const homeContent = {
  metadata: {
    title: "Nodnul — Built for founders who wear every hat",
    description:
      "We make tools that help solo founders and small startups get customers, and we build what you need when you'd rather not.",
  },
  scenes: {
    hello: {
      id: "scene-hello",
      heading: "Built for founders who wear every hat.",
      subheading:
        "We make tools that help solo founders and small startups get customers, and we build what you need when you'd rather not.",
    },
    crams: {
      id: "scene-crams",
      badge: "Live",
      heading: "Know which channel actually brings signups.",
      subheading:
        "Track one link per post, log your effort, and get an honest verdict: double down, retest, or drop.",
      // TODO: Replace with exact signup/demo URLs on crams.tech if provided
      primaryCta: {
        label: "Visit CRAMS",
        href: "https://crams.tech",
      },
      secondaryCta: {
        label: "Learn more",
        href: "/products/crams",
      },
    },
    reache: {
      id: "scene-reache",
      badge: "Coming soon",
      heading: "Cold email that feels personal.",
      subheading:
        "Reache helps you reach the right people by email. Join the waitlist for early access.",
      cta: {
        label: "Join the waitlist",
        href: "/products/reache",
      },
    },
    services: {
      id: "scene-services",
      heading: "Need something built?",
      subheading: "Websites, mobile apps and automation for early-stage teams.",
      cta: {
        label: "Talk to us",
        href: "/contact",
      },
    },
    contact: {
      id: "scene-contact",
      heading: "Let's talk.",
      summary:
        "Have a question about our products or want to scope a build? Reach out directly or grab a time on our calendar.",
      // TODO: Replace placeholder booking link with final scheduling URL
      bookingCta: {
        label: "Book a call (TODO)",
        href: "/contact",
      },
      // TODO: Replace placeholder email with final contact address
      emailLabel: "Or email us at",
      email: "hello@nodnul.example",
    },
  },
} as const;
