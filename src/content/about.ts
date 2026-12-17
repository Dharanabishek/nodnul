/**
 * Centralized copy for /about.
 * Keep all user-facing strings here so translation/localization can be added later.
 */

export interface FounderProfile {
  id: string;
  // TODO: Replace placeholder founder name
  name: string;
  // TODO: Replace placeholder founder role
  role: string;
  photoSrc: string;
  photoAlt: string;
  // TODO: Replace placeholder founder bio
  bio: string;
}

export const aboutContent = {
  metadata: {
    title: "About — Nodnul",
    description:
      "Meet the people behind Nodnul and learn why we build practical software products and services.",
  },
  hero: {
    badge: "About Nodnul",
    // TODO: Replace placeholder About page headline
    heading: "A small software studio focused on useful, dependable work",
    // TODO: Replace placeholder About page intro
    description:
      "Nodnul builds software products of our own—including CRAMS and Reache—and partners with teams that need custom websites, mobile apps, and automation.",
  },
  story: {
    heading: "Our story",
    // TODO: Replace placeholder NodNul story paragraphs with the real origin story
    paragraphs: [
      "Nodnul started from a straightforward observation: too much business software is either over-engineered for the problem it is solving, or held together by fragile workarounds that break when a team grows.",
      "We wanted to build a company that stays close to the work—shipping our own focused products while helping other organizations solve practical engineering problems without unnecessary layers or jargon.",
      "Whether we are building a product like CRAMS or working alongside your team on a custom engagement, we value clear communication, honest estimates, and software that still makes sense a year after launch.",
    ],
  },
  founders: {
    heading: "The founders",
    // TODO: Replace placeholder founders section intro
    description:
      "Nodnul is led by two founders who stay hands-on across product design, engineering, and client delivery.",
    profiles: [
      {
        id: "founder-1",
        // TODO: Replace with Founder 1's actual name
        name: "Founder One",
        // TODO: Replace with Founder 1's actual role
        role: "Co-founder & Engineering",
        photoSrc: "/founders/founder-1.svg",
        // TODO: Update alt text when real founder photo and name are added
        photoAlt: "Placeholder portrait for Founder One, Co-founder & Engineering at Nodnul",
        // TODO: Replace with Founder 1's actual short bio
        bio: "Placeholder bio: Leads software architecture, backend systems, and technical delivery across Nodnul products and client engagements.",
      },
      {
        id: "founder-2",
        // TODO: Replace with Founder 2's actual name
        name: "Founder Two",
        // TODO: Replace with Founder 2's actual role
        role: "Co-founder & Product",
        photoSrc: "/founders/founder-2.svg",
        // TODO: Update alt text when real founder photo and name are added
        photoAlt: "Placeholder portrait for Founder Two, Co-founder & Product at Nodnul",
        // TODO: Replace with Founder 2's actual short bio
        bio: "Placeholder bio: Focuses on product direction, user experience, and working directly with teams to scope practical software.",
      },
    ] satisfies readonly [FounderProfile, FounderProfile],
  },
  cta: {
    // TODO: Replace placeholder About CTA copy if needed
    heading: "Want to work together?",
    description:
      "If you are curious about our products or have a project in mind, we would be glad to hear from you.",
    primaryLabel: "Talk to us",
    primaryHref: "/contact",
    secondaryLabel: "Explore services",
    secondaryHref: "/services",
  },
} as const;
