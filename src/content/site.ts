/**
 * Single source of truth for all editable site content (copy, prices, links,
 * team details, and contact information).
 *
 * Rules:
 * - Leave contact email, phone, and booking URL as empty strings ("") until supplied.
 * - UI sections should hide empty optional fields rather than rendering placeholders.
 */

export interface LegalSectionItem {
  heading: string;
  body: string;
}

export interface TeamMember {
  name: string;
  initials: string;
  role: string;
  bio: string;
  photo: string;
}

export interface ServiceWorkItem {
  name: string;
  summary: string;
  href: string;
}

export const siteContent = {
  brand: {
    name: "NodNul",
    logoSrc: "/nodnul-logo-transparent.svg",
    logoAlt: "NodNul",
    tagline: "From zero to traction.",
    location: "Madurai, India",
    locationWithTz: "Madurai, India (IST)",
  },
  metadata: {
    title: "NodNul | From zero to traction",
    titleTemplate: "%s | NodNul",
    description:
      "NodNul builds tools for solo founders and small startups, and builds websites for founders who would rather not.",
  },
  a11y: {
    skipToContent: "Skip to main content",
    mainNavigation: "Primary navigation",
    footerNavigation: "Footer navigation",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
  },
  nav: {
    links: [
      { label: "Products", href: "/products" },
      { label: "Services", href: "/services" },
      { label: "Blog", href: "/blog" },
      { label: "About", href: "/about" },
    ],
    primaryCta: {
      label: "Talk to us",
      href: "/contact",
    },
    login: {
      label: "Log in",
      href: "/login",
    },
  },
  footer: {
    companyLabel: "Company",
    navLinks: [
      { label: "Products", href: "/products" },
      { label: "Services", href: "/services" },
      { label: "Blog", href: "/blog" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Log in", href: "/login" },
    ],
    productsLabel: "Products",
    productLinks: [
      { label: "CRAMS", href: "https://crams.tech", external: true },
      {
        label: "CRAMS Pricing",
        href: "https://crams.tech/pricing",
        external: true,
      },
      { label: "Reache", href: "/products/reache", external: false },
    ],
    contactEmail: "info@nodnul.tech",
    contactLabel: "Contact",
    location: "Madurai, India",
    legalLinks: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
    legalDraftNote: "",
    copyright: `© ${new Date().getFullYear()} NodNul. All rights reserved.`,
  },
} as const;

export const homeContent = {
  metadata: {
    title: "NodNul | From zero to traction",
    description:
      "NodNul builds tools for solo founders and small startups, and builds websites for founders who would rather not.",
  },
  scenes: {
    hello: {
      id: "scene-hello",
      heading: "From zero to traction.",
      subheading:
        "NodNul builds tools for solo founders and small startups, and builds websites for founders who would rather not.",
      primaryCta: {
        label: "Try CRAMS free",
        href: "https://crams.tech/signup",
      },
      secondaryCta: {
        label: "Talk to us",
        href: "/contact",
      },
    },
    crams: {
      id: "scene-crams",
      badge: "Live",
      heading: "Know which marketing channel actually brings signups.",
      subheading:
        "Track one link per post, log your effort, and get an honest verdict on where to keep posting.",
      primaryCta: {
        label: "Start free",
        href: "https://crams.tech/signup",
      },
      secondaryCta: {
        label: "See live demo",
        href: "https://crams.tech/demo",
      },
      demoNote: "The demo uses sample data.",
    },
    reache: {
      id: "scene-reache",
      badge: "Beta",
      heading: "Cold outreach for email and LinkedIn.",
      subheading:
        "Reache is an outbound tool for founders, now in beta. It is designed to help your emails avoid the spam folder.",
      cta: {
        label: "Join the beta waitlist",
        href: "/products/reache",
      },
    },
    services: {
      id: "scene-services",
      heading: "Need a website?",
      subheading:
        "We build websites for early-stage founders. Mobile apps and automation are coming soon.",
      cta: {
        label: "Request a quote",
        href: "/services",
      },
    },
    contact: {
      id: "scene-contact",
      heading: "Let's talk.",
      summary: "Send us a note. We reply within 1 business day (IST).",
      cta: {
        label: "Send a message",
        href: "/contact",
      },
    },
  },
} as const;

export const productsContent = {
  overview: {
    metadata: {
      title: "Products",
      description:
        "Tools built by NodNul for solo founders and small startups: CRAMS and Reache.",
    },
    heading: "Products",
    subheading:
      "Tools built for solo founders and small startups trying to get their first customers.",
    items: [
      {
        slug: "crams",
        name: "CRAMS",
        status: "Live",
        badgeVariant: "primary" as const,
        summary:
          "Track one link per post, log your effort, and get an honest verdict on where to keep posting.",
        href: "/products/crams",
        ctaLabel: "View CRAMS",
      },
      {
        slug: "reache",
        name: "Reache",
        status: "Beta",
        badgeVariant: "neutral" as const,
        summary:
          "Cold outreach for email and LinkedIn, now in beta and built to help founders reach people directly.",
        href: "/products/reache",
        ctaLabel: "Join the waitlist",
      },
    ],
  },
  crams: {
    metadata: {
      title: "CRAMS",
      description:
        "Track one link per post, log your effort, and get an honest verdict on which marketing channel brings signups.",
    },
    badge: "Live",
    heading: "CRAMS",
    tagline: "Know which marketing channel actually brings signups.",
    primaryCta: {
      label: "Start free",
      href: "https://crams.tech/signup",
    },
    problem: {
      heading: "The problem",
      body: "You posted on three channels this week and can't tell which one brought the signups. So you either keep spending time on all three, or you quit the one that was quietly working.",
    },
    howItWorks: {
      heading: "How it works",
      steps: [
        {
          step: "01",
          title: "Plan",
          description: "Pick 2-3 channels and a sprint length.",
        },
        {
          step: "02",
          title: "Track",
          description: "Use one tracked link per post.",
        },
        {
          step: "03",
          title: "Measure",
          description: "See signups, clicks and hours in one place.",
        },
        {
          step: "04",
          title: "Verdict",
          description: "Decide whether to double down, retest or drop.",
        },
      ],
    },
    whatYouCanDoToday: {
      heading: "What you can do today",
      items: [
        "Count human (non-bot) clicks.",
        "See attributed signups.",
        "Log the hours you spend on each channel.",
        "Draft a post around a tracked link and copy it to paste on the platform you choose.",
        "Export your data as CSV (Pro plan).",
      ],
    },
    notAvailableYet: {
      heading: "Not available yet",
      body: "Direct publishing to social platforms is not built in yet.",
      workflowNote:
        "For now, you draft a post around a tracked link in CRAMS, then copy and paste it on the platform you choose.",
    },
    pricing: {
      heading: "Pricing",
      subtitle: "One-time passes, no auto-debit.",
      plans: [
        {
          name: "Free",
          price: "Rs 0",
          usdApprox: "$0",
          period: "No time limit",
          summary: "Track links and attributed signups across your channels.",
        },
        {
          name: "Starter",
          price: "Rs 249",
          usdApprox: "~$3 USD",
          period: "per 30 days",
          summary: "One-time pass with no auto-debit.",
        },
        {
          name: "Pro",
          price: "Rs 415",
          usdApprox: "~$5 USD",
          period: "per 30 days",
          summary: "One-time pass with no auto-debit. Includes CSV data export.",
        },
      ],
      cta: {
        label: "See full pricing",
        href: "https://crams.tech/pricing",
      },
      note: "Prices are set on crams.tech and may change.",
    },
    closingCta: {
      heading: "Ready to test your channels?",
      subheading: "Start free or explore the live demo with sample data.",
    },
    // TODO: Add screenshot paths under /public/screenshots/ when available
    screenshots: [] as readonly { src: string; alt: string }[],
    links: {
      login: {
        label: "Log in",
        href: "https://crams.tech/login",
      },
      demo: {
        label: "See live demo",
        href: "https://crams.tech/demo",
      },
      demoNote: "The demo uses sample data.",
    },
  },
  reache: {
    metadata: {
      title: "Reache",
      description:
        "Cold outreach for email and LinkedIn, now in beta. Join the waitlist for early access.",
    },
    badge: "Beta",
    heading: "Cold outreach for email and LinkedIn.",
    promise:
      "Reache helps founders plan and send outbound email and LinkedIn outreach. It is in beta and designed to help your emails avoid the spam folder. No tool can guarantee inbox placement.",
    whatToExpect: {
      heading: "What to expect",
      // TODO: Confirm with founders which exact beta capabilities are live today
      items: [
        {
          title: "Email outreach",
          status: "In beta",
          description:
            "Plan and send outbound email campaigns with consent and unsubscribe handling.",
        },
        {
          title: "LinkedIn outreach",
          status: "In beta",
          description:
            "Plan and track LinkedIn outreach alongside your email campaigns.",
        },
      ],
    },
    responsibleUse: {
      heading: "Responsible use",
      body: "Reache is built for outreach that respects consent, honest sender details and easy unsubscribe. You are responsible for following the laws and platform rules that apply to you, including LinkedIn's terms.",
    },
    waitlist: {
      heading: "Join the beta waitlist",
      description:
        "We will email you about the Reache beta and launch. You can unsubscribe at any time.",
      emailLabel: "Email",
      emailPlaceholder: "you@company.com",
      consentLabel: "Yes, email me about the Reache beta and launch.",
      submitLabel: "Join the waitlist",
    },
  },
} as const;

export const servicesContent = {
  overview: {
    metadata: {
      title: "Services",
      description:
        "Websites for early-stage founders, built by two developers who ship products of their own.",
    },
    heading: "Services",
    intro:
      "Websites for early-stage founders, built by two developers who ship products of their own.",
    primaryCta: {
      label: "Request a quote",
      href: "/contact?topic=website",
    },
    foundingOffer: {
      // TODO: Set discountAmount (e.g. "25%") when ready to publish the founding client offer
      discountAmount: "",
      text: "Our first 3 website clients get a discount in exchange for an honest case study.",
    },
    ourWork: {
      heading: "Our work",
      // TODO: Add shipped client projects as { name, summary, href } when available
      items: [] as readonly ServiceWorkItem[],
    },
  },
  shared: {
    backToServicesLabel: "← Back to services",
    backToServicesHref: "/services",
  },
  details: {
    websites: {
      slug: "websites",
      href: "/services/websites",
      metadata: {
        title: "Websites",
        description:
          "Websites for solo founders and small startups using Next.js, Supabase, and Vercel.",
      },
      title: "Websites",
      badge: "Available",
      badgeVariant: "primary" as const,
      whoItIsFor: "Solo founders and small startups.",
      stack: "Next.js, Supabase, Vercel",
      delivery: "Around one week for a standard site, depending on scope.",
      pricing: "Contact us for a quote.",
      process: [
        {
          step: "01",
          title: "Discuss",
          description: "Share what your site needs to do and who it is for.",
        },
        {
          step: "02",
          title: "Build",
          description: "We build the pages, forms, and setup in Next.js.",
        },
        {
          step: "03",
          title: "Launch",
          description: "Deploy to Vercel with your domain and environment setup.",
        },
        {
          step: "04",
          title: "Handover",
          description: "You get the repository, docs, and clean ownership.",
        },
      ],
      whatYouGet: {
        heading: "What you get",
        items: [
          "Responsive Next.js website built for your product or service",
          "Contact, waitlist, or account/auth flows if your site needs them",
          "Metadata, Open Graph tags, sitemap, and robots.txt setup",
          "Full repository, documentation, and clean ownership at handover",
        ],
      },
      fit: {
        goodFitTitle: "Good fit if",
        goodFitItems: [
          "You want a fast, clean marketing site without bloated templates",
          "You need custom forms or a simple Supabase-backed flow",
          "You want code your team can own and maintain",
        ],
        notFitTitle: "Not a fit if",
        notFitItems: [
          "You need a large multi-vendor marketplace or custom enterprise ERP",
          "You want ongoing content marketing or paid ad management",
        ],
      },
      cta: {
        label: "Request a quote",
        href: "/contact?topic=website",
      },
    },
    "mobile-apps": {
      slug: "mobile-apps",
      href: "/services/mobile-apps",
      metadata: {
        title: "Mobile apps",
        description:
          "Mobile app development is coming soon at NodNul. Tell us what you need.",
      },
      title: "Mobile apps",
      badge: "Coming soon",
      badgeVariant: "neutral" as const,
      summary:
        "Planned. Tell us what you need and we will tell you honestly whether we can help.",
      whatToInclude: {
        heading: "What to include in your message",
        items: [
          "Target platform (iOS, Android, or both)",
          "The core workflow or screens you need",
          "Your rough timeline and stage",
        ],
      },
      howWeRespond: {
        heading: "How we respond",
        body: "We review every note ourselves and reply within 1 business day (IST) with an honest answer on whether we can take it on now or when it fits our schedule.",
      },
      cta: {
        label: "Ask about it",
        href: "/contact?topic=mobile-app",
      },
    },
    automation: {
      slug: "automation",
      href: "/services/automation",
      metadata: {
        title: "Automation",
        description:
          "Workflow automation services are coming soon at NodNul. Tell us what you need.",
      },
      title: "Automation",
      badge: "Coming soon",
      badgeVariant: "neutral" as const,
      summary:
        "Planned. Tell us what you need and we will tell you honestly whether we can help.",
      whatToInclude: {
        heading: "What to include in your message",
        items: [
          "The tools or steps you want to connect",
          "What triggers the workflow and where it breaks today",
          "Your rough timeline and expected volume",
        ],
      },
      howWeRespond: {
        heading: "How we respond",
        body: "We review every note ourselves and reply within 1 business day (IST) with an honest answer on whether we can build it now or when it fits our schedule.",
      },
      cta: {
        label: "Ask about it",
        href: "/contact?topic=automation",
      },
    },
  },
} as const;

export const aboutContent = {
  metadata: {
    title: "About",
    description:
      "Two college students in Madurai, India building NodNul — products and websites for early-stage founders.",
  },
  heading: "Two students from Madurai, building NodNul.",
  story:
    "We are college students in Madurai, India. We started NodNul to show that students can start real companies and build real products. For the coming months, this is where we are putting our time and work.",
  nameMeaning:
    "NodNul is about connecting people: outreach, outbound, sales and marketing.",
  location: "Where we work: Madurai, India (IST).",
  cta: {
    label: "Talk to us",
    href: "/contact",
  },
  teamHeading: "Team",
  team: [
    {
      name: "Dharan Abishek L",
      initials: "DA",
      // TODO: Add role, short bio, and photo path under /public/founders/ when ready
      role: "",
      bio: "",
      photo: "",
    },
    {
      name: "Ebaneshar Vedharaj",
      initials: "EV",
      // TODO: Add role, short bio, and photo path under /public/founders/ when ready
      role: "",
      bio: "",
      photo: "",
    },
  ] satisfies readonly TeamMember[],
} as const;

export const contactContent = {
  metadata: {
    title: "Contact",
    description:
      "Send a message to NodNul. We reply within 1 business day (IST).",
  },
  heading: "Let's talk.",
  subheading: "We reply within 1 business day (IST).",
  form: {
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "you@company.com",
    needLabel: "What do you need?",
    needPlaceholder: "Select a topic",
    needOptions: [
      { label: "Website", value: "website", apiNeed: "Website" },
      {
        label: "Mobile app (coming soon)",
        value: "mobile-app",
        apiNeed: "Mobile app",
      },
      {
        label: "Automation (coming soon)",
        value: "automation",
        apiNeed: "Automation",
      },
      { label: "CRAMS question", value: "crams", apiNeed: "Product demo" },
      { label: "Reache beta", value: "reache", apiNeed: "Other" },
      { label: "Other", value: "other", apiNeed: "Other" },
    ],
    messageLabel: "Message",
    messagePlaceholder: "Tell us a little about what you need...",
    submitLabel: "Send message",
    submittingLabel: "Sending...",
    successMessage:
      "Thanks — your message has been sent. We reply within 1 business day (IST).",
    genericError:
      "Something went wrong while sending your message. Please try again.",
  },
  waitlistForm: {
    submittingLabel: "Joining...",
    successMessage:
      "You are on the list. We will email you about the Reache beta and launch.",
    genericError: "Unable to join the waitlist right now. Please try again.",
  },
  direct: {
    heading: "Direct details",
    emailLabel: "Email",
    email: "info@nodnul.tech",
    phoneLabel: "Phone",
    // TODO: Add final public phone number when ready
    phone: "",
    bookingLabel: "Schedule a call",
    bookingDescription: "Book a short intro call.",
    bookingCtaLabel: "Book a call",
    // TODO: Add final Cal.com or Calendly URL when ready
    bookingHref: "",
  },
} as const;

export const blogContent = {
  index: {
    metadata: {
      title: "Blog",
      description:
        "Notes for solo founders on testing marketing channels and reaching early customers.",
    },
    badge: "Blog",
    heading: "Notes for solo founders.",
    description:
      "Short notes on testing marketing channels, reaching early customers, and building products.",
    readMoreLabel: "Read article →",
    emptyState: "No articles published yet.",
  },
  post: {
    backToBlogLabel: "← Back to blog",
    backToBlogHref: "/blog",
    cta: {
      heading: "Working through early traction?",
      description:
        "If you want to talk about CRAMS, Reache, or building a website for your startup, send us a note.",
      buttonLabel: "Talk to us",
      buttonHref: "/contact",
    },
  },
} as const;

export const legalContent = {
  draftBadge: "",
  lastUpdatedLabel: "",
  privacy: {
    metadata: {
      title: "Privacy Policy",
      description:
        "Draft Privacy Policy for NodNul (needs legal review before launch).",
    },
    title: "Privacy Policy",
    // TODO: Replace draft legal text with counsel-reviewed Privacy Policy before launch
    intro:
      "This is a draft Privacy Policy for NodNul and needs legal review before final publication.",
    sections: [
      {
        heading: "1. Information you share with us",
        body: "When you create a NodNul account, we store your full name, email address, optional company name, and any service requests you submit. When you submit our contact form or join the Reache waitlist, we store your submission details and consent record.",
      },
      {
        heading: "2. How we use that information",
        body: "We use account and service request data to authenticate your dashboard access and respond to your requests. We use contact and waitlist submissions to reply to inquiries or send Reache beta and launch updates. We do not sell your personal information.",
      },
      {
        heading: "3. Third-party services",
        body: "This site uses Supabase for authentication and database storage, Vercel for hosting, and Resend for transactional email delivery.",
      },
      {
        heading: "4. Questions or removal requests",
        body: "If you would like us to update or delete information you submitted through this site, reach out through our Contact page.",
      },
    ] satisfies readonly LegalSectionItem[],
  },
  terms: {
    metadata: {
      title: "Terms of Service",
      description:
        "Draft Terms of Service for NodNul (needs legal review before launch).",
    },
    title: "Terms of Service",
    // TODO: Replace draft legal text with counsel-reviewed Terms of Service before launch
    intro:
      "This is a draft Terms of Service for the NodNul website and needs legal review before final publication.",
    sections: [
      {
        heading: "1. Use of this website",
        body: "This website shares information about NodNul, our products, and our services. Separate terms may apply when you sign up for CRAMS, Reache, or client work.",
      },
      {
        heading: "2. Intellectual property",
        body: "Unless otherwise noted, the content and code published on this site belong to NodNul.",
      },
      {
        heading: "3. External links",
        body: "This site links to external services such as CRAMS. We are not responsible for third-party websites.",
      },
      {
        heading: "4. Contact",
        body: "For questions about these draft terms, please reach out through our Contact page.",
      },
    ] satisfies readonly LegalSectionItem[],
  },
} as const;
