/**
 * Copy for `/products`, `/products/crams`, and `/products/reache`.
 * Kept centralized so localization/translation can be added later.
 */
export const productsContent = {
  overview: {
    metadata: {
      title: "Products — Nodnul",
      description:
        "Tools built by Nodnul to help solo founders and small startups get customers.",
    },
    heading: "Products",
    subheading:
      "Focused tools built for solo founders and small teams trying to get their first customers without guesswork.",
    items: [
      {
        slug: "crams",
        name: "CRAMS",
        status: "Live",
        badgeVariant: "primary" as const,
        summary:
          "Know which channel actually brings signups. Track one link per post, log your effort, and get an honest verdict: double down, retest, or drop.",
        href: "/products/crams",
        ctaLabel: "Explore CRAMS",
      },
      {
        slug: "reache",
        name: "Reache",
        status: "Coming soon",
        badgeVariant: "neutral" as const,
        summary:
          "Cold email that feels personal. Reache helps you reach the right people by email.",
        href: "/products/reache",
        ctaLabel: "Join the waitlist",
      },
    ],
  },
  crams: {
    metadata: {
      title: "CRAMS — Nodnul",
      description:
        "Track one link per post, log your effort, and get an honest verdict: double down, retest, or drop.",
    },
    badge: "Live",
    heading: "CRAMS",
    tagline: "Know which channel actually brings signups.",
    problem: {
      heading: "The problem",
      body: "Solo founders and small teams spread their time across posts, communities, and outreach without knowing what actually drives signups. Without a clear link between the effort you put in and the signups that come out, it is easy to keep repeating channels that go nowhere.",
    },
    loop: {
      heading: "The 4-step loop",
      steps: [
        {
          step: "01",
          title: "Plan",
          description: "Decide which channel and post you are testing.",
        },
        {
          step: "02",
          title: "Track",
          description: "Use one link per post and log the effort you put in.",
        },
        {
          step: "03",
          title: "Measure",
          description: "See which posts and channels actually bring signups.",
        },
        {
          step: "04",
          title: "Verdict",
          description:
            "Get an honest verdict for each channel: double down, retest, or drop.",
        },
      ],
    },
    // TODO: Replace with exact signup/demo URLs on crams.tech if provided
    links: {
      primary: {
        label: "Visit crams.tech",
        href: "https://crams.tech",
      },
      contact: {
        label: "Talk to us",
        href: "/contact",
      },
    },
  },
  reache: {
    metadata: {
      title: "Reache — Nodnul",
      description:
        "Cold email that feels personal. Join the waitlist for early access.",
    },
    badge: "Coming soon",
    heading: "Reache",
    promise: "Cold email that feels personal.",
    whatToExpect: {
      heading: "What to expect",
      // TODO: Replace placeholder expectation items with final product details before launch
      items: [
        {
          title: "Focused outreach (TODO)",
          description:
            "TODO: Add details on how Reache helps founders reach the right people without noisy templates.",
        },
        {
          title: "Personal context (TODO)",
          description:
            "TODO: Add details on drafting relevant, human-sounding emails for small-batch outreach.",
        },
        {
          title: "Simple workflow (TODO)",
          description:
            "TODO: Add details on keeping outreach lightweight for solo founders and small teams.",
        },
      ],
    },
    waitlist: {
      heading: "Join the waitlist",
      description:
        "Leave your email address and we will let you know when Reache opens for early access.",
      emailLabel: "Work or founder email",
      emailPlaceholder: "you@company.com",
      submitLabel: "Join the waitlist",
      complianceNote:
        "Reache will be built to respect recipient consent and clear unsubscribe requirements.",
    },
  },
} as const;
