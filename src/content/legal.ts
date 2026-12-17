/**
 * Centralized placeholder copy for /privacy and /terms.
 * TODO: Replace all draft legal text with counsel-reviewed Privacy Policy and Terms of Service before launch.
 */

export interface LegalSectionItem {
  heading: string;
  body: string;
}

export const legalContent = {
  draftBadge: "Draft, needs review",
  // TODO: Update with the actual effective date once reviewed
  lastUpdatedLabel: "Last updated: Draft (not yet finalized)",

  privacy: {
    metadata: {
      title: "Privacy Policy",
      description: "Draft Privacy Policy for Nodnul (needs legal review before launch).",
    },
    title: "Privacy Policy",
    // TODO: Replace placeholder summary with counsel-reviewed introduction
    intro:
      "This is a placeholder Privacy Policy for Nodnul. It outlines how we intend to handle information submitted through this website and must be reviewed and finalized before production launch.",
    sections: [
      {
        heading: "1. Information you share with us",
        // TODO: Confirm exact data collection details for accounts, service requests, contact, and waitlist forms
        body: "When you create a Nodnul account, we store your full name, email address, optional company name, and any service requests you submit. When you submit our contact form or join the Reache waitlist, we also store your name, email address, message, and consent record so we can respond or send requested updates.",
      },
      {
        heading: "2. How we use that information",
        // TODO: Verify account data retention, email delivery, and unsubscribe mechanics
        body: "We use account and service request data to authenticate your dashboard access and manage your project requests. We use contact and waitlist submissions to reply to inquiries or notify subscribers when Reache is ready. We do not sell your personal information.",
      },
      {
        heading: "3. Third-party services",
        // TODO: List final hosting, database/auth, analytics, and email providers (e.g., Vercel, Supabase, Resend)
        body: "This site uses dedicated Supabase infrastructure for authentication and database storage, Vercel for hosting, and Resend for transactional email delivery. Only the minimum data needed to operate these features is passed to those providers.",
      },
      {
        heading: "4. Questions or removal requests",
        // TODO: Replace placeholder contact email with final privacy/contact email
        body: "If you would like us to update or delete information you submitted through this site, contact us via the details on our Contact page.",
      },
    ] satisfies readonly LegalSectionItem[],
  },

  terms: {
    metadata: {
      title: "Terms of Service",
      description: "Draft Terms of Service for Nodnul (needs legal review before launch).",
    },
    title: "Terms of Service",
    // TODO: Replace placeholder summary with counsel-reviewed introduction
    intro:
      "This is a placeholder Terms of Service for the Nodnul website. It must be reviewed and finalized before production launch.",
    sections: [
      {
        heading: "1. Use of this website",
        // TODO: Review acceptable use and scope (informational marketing site vs. separate product terms for CRAMS/Reache)
        body: "This website provides information about Nodnul, our software products, and our engineering services. Separate terms may apply when you sign up for individual products such as CRAMS or engage us for client work.",
      },
      {
        heading: "2. Intellectual property",
        // TODO: Confirm legal entity name and IP ownership wording
        body: "Unless otherwise noted, the content, branding, and code published on this site belong to Nodnul.",
      },
      {
        heading: "3. External links",
        // TODO: Review external link disclaimer wording
        body: "This site links to external services (including CRAMS and scheduling tools). We are not responsible for the content or practices of third-party websites.",
      },
      {
        heading: "4. Contact",
        // TODO: Add final legal entity name, jurisdiction, and contact email
        body: "For questions about these draft terms, please reach out through our Contact page.",
      },
    ] satisfies readonly LegalSectionItem[],
  },
} as const;
