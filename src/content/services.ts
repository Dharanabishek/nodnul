/**
 * Centralized copy for /services and its sub-pages (/services/websites,
 * /services/mobile-apps, /services/automation).
 * Keep all user-facing strings here so translation/localization can be added later.
 */

export type ServiceSlug = "websites" | "mobile-apps" | "automation";

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface ServiceDetail {
  slug: ServiceSlug;
  href: `/services/${ServiceSlug}`;
  badge: string;
  title: string;
  shortDescription: string;
  metadata: {
    title: string;
    description: string;
  };
  intro: string;
  whoItsFor: {
    heading: string;
    summary: string;
    items: readonly string[];
  };
  whatWeDeliver: {
    heading: string;
    summary: string;
    items: readonly string[];
  };
  process: {
    heading: string;
    summary: string;
    steps: readonly [ProcessStep, ProcessStep, ProcessStep, ProcessStep];
  };
  cta: {
    heading: string;
    description: string;
    buttonLabel: string;
    buttonHref: "/contact";
  };
}

export const servicesContent = {
  overview: {
    metadata: {
      title: "Services — Nodnul",
      description:
        "Custom websites, mobile apps, and workflow automation built with straightforward engineering.",
    },
    badge: "Services",
    // TODO: Confirm final Services overview headline and intro copy with founders
    heading: "Software built to fit how your team actually works",
    description:
      "Alongside our own products, we take on focused engineering engagements. We build fast websites, practical mobile apps, and reliable automation without unnecessary complexity.",
    cardCtaLabel: "View service details",
    principles: {
      heading: "How we work",
      // TODO: Review and refine working principles copy
      items: [
        {
          title: "Plain-spoken scope",
          description:
            "We agree on what is being built, what it costs, and how it will be maintained before writing production code.",
        },
        {
          title: "Maintainable codebases",
          description:
            "You get clean, documented code and standard tooling—never a black box you are locked into.",
        },
        {
          title: "Direct communication",
          description:
            "You work directly with the engineers designing and shipping your software.",
        },
      ],
    },
    cta: {
      // TODO: Replace placeholder CTA copy if needed
      heading: "Have a project in mind?",
      description:
        "Tell us what you are trying to solve. We will give you an honest assessment of scope, timeline, and whether we are the right fit.",
      primaryLabel: "Talk to us",
      primaryHref: "/contact",
    },
  },

  shared: {
    backToServicesLabel: "← All services",
    backToServicesHref: "/services",
  },

  details: {
    websites: {
      slug: "websites",
      href: "/services/websites",
      badge: "Websites",
      title: "Websites & Web Applications",
      // TODO: Replace placeholder short description for /services overview card
      shortDescription:
        "Fast, accessible websites and custom web apps designed for clarity, searchability, and easy updates.",
      metadata: {
        title: "Websites & Web Applications — Nodnul",
        description:
          "Custom websites and web applications built for speed, accessibility, and long-term maintainability.",
      },
      // TODO: Replace placeholder intro copy for Websites service page
      intro:
        "We design and build marketing sites, documentation hubs, and custom web applications that load quickly, read clearly on every screen, and are straightforward for your team to run.",
      whoItsFor: {
        heading: "Who it's for",
        // TODO: Replace placeholder audience copy for Websites
        summary:
          "Teams that have outgrown fragile templates or need a reliable web presence and custom workflows in one place.",
        items: [
          "Growing businesses replacing slow or hard-to-edit marketing websites",
          "Product teams needing a clean site paired with documentation or customer portals",
          "Organizations that care about accessibility, performance, and owning their code",
        ],
      },
      whatWeDeliver: {
        heading: "What we deliver",
        // TODO: Replace placeholder deliverables copy for Websites
        summary:
          "Production-ready web software with clean structure, responsive layouts, and clear handoff documentation.",
        items: [
          "Responsive, accessible UI built with modern web standards",
          "Structured content setup so copy and pages are easy to update",
          "Technical SEO fundamentals, clean URLs, and fast page loads",
          "Deployment setup, analytics integration, and handover notes",
        ],
      },
      process: {
        heading: "Our process",
        // TODO: Replace placeholder process intro for Websites
        summary: "Four clear stages from initial conversation to ongoing care.",
        steps: [
          {
            stepNumber: "01",
            title: "Discover",
            // TODO: Replace placeholder Discover step copy
            description:
              "We review your goals, audience, existing content, and technical constraints to agree on a clear scope.",
          },
          {
            stepNumber: "02",
            title: "Build",
            // TODO: Replace placeholder Build step copy
            description:
              "We design and implement pages and components iteratively, sharing working previews along the way.",
          },
          {
            stepNumber: "03",
            title: "Launch",
            // TODO: Replace placeholder Launch step copy
            description:
              "We test across devices, verify redirects and metadata, and deploy cleanly to your hosting environment.",
          },
          {
            stepNumber: "04",
            title: "Support",
            // TODO: Replace placeholder Support step copy
            description:
              "We stay available for fixes, content adjustments, and future improvements after go-live.",
          },
        ],
      },
      cta: {
        // TODO: Replace placeholder CTA copy for Websites
        heading: "Planning a new website or web app?",
        description:
          "Share what you need and where things stand today. We will follow up to schedule a practical first conversation.",
        buttonLabel: "Start a conversation",
        buttonHref: "/contact",
      },
    },

    "mobile-apps": {
      slug: "mobile-apps",
      href: "/services/mobile-apps",
      badge: "Mobile Apps",
      title: "Mobile Applications",
      // TODO: Replace placeholder short description for /services overview card
      shortDescription:
        "Focused iOS and Android apps built for real-world reliability, offline resilience, and smooth everyday use.",
      metadata: {
        title: "Mobile Applications — Nodnul",
        description:
          "Practical iOS and Android mobile applications designed for everyday reliability and clear user workflows.",
      },
      // TODO: Replace placeholder intro copy for Mobile Apps service page
      intro:
        "We build mobile applications for teams and customers who need dependable software in their pocket—without bloated features or unpredictable release cycles.",
      whoItsFor: {
        heading: "Who it's for",
        // TODO: Replace placeholder audience copy for Mobile Apps
        summary:
          "Businesses and product teams launching a focused mobile experience for customers, field staff, or partners.",
        items: [
          "Teams extending an existing web platform or internal tool to iOS and Android",
          "Operations and field teams that need reliable mobile workflows on the move",
          "Founders validating a clear v1 mobile product without overbuilding",
        ],
      },
      whatWeDeliver: {
        heading: "What we deliver",
        // TODO: Replace placeholder deliverables copy for Mobile Apps
        summary:
          "End-to-end mobile engineering from interface design and API integration through store submission.",
        items: [
          "Cross-platform or native iOS and Android application builds",
          "Secure authentication, API integration, and local state handling",
          "Push notifications and offline-friendly patterns where needed",
          "App Store and Google Play preparation, signing, and release support",
        ],
      },
      process: {
        heading: "Our process",
        // TODO: Replace placeholder process intro for Mobile Apps
        summary: "Four clear stages from initial scoping to app store release.",
        steps: [
          {
            stepNumber: "01",
            title: "Discover",
            // TODO: Replace placeholder Discover step copy
            description:
              "We map out the core user journeys, device requirements, and backend APIs needed for a focused release.",
          },
          {
            stepNumber: "02",
            title: "Build",
            // TODO: Replace placeholder Build step copy
            description:
              "We develop screens, navigation, and integrations in regular milestones with testable builds on real devices.",
          },
          {
            stepNumber: "03",
            title: "Launch",
            // TODO: Replace placeholder Launch step copy
            description:
              "We run release checks, prepare store listings, and guide your app through Apple and Google review.",
          },
          {
            stepNumber: "04",
            title: "Support",
            // TODO: Replace placeholder Support step copy
            description:
              "We help monitor crashes, ship OS compatibility updates, and plan subsequent feature releases.",
          },
        ],
      },
      cta: {
        // TODO: Replace placeholder CTA copy for Mobile Apps
        heading: "Looking to ship a mobile app?",
        description:
          "Tell us who will use the app and what it needs to do. We will help you map a realistic path to launch.",
        buttonLabel: "Discuss your app",
        buttonHref: "/contact",
      },
    },

    automation: {
      slug: "automation",
      href: "/services/automation",
      badge: "Automation",
      title: "Workflow & Process Automation",
      // TODO: Replace placeholder short description for /services overview card
      shortDescription:
        "Connect your tools, cut repetitive manual data entry, and build dependable background workflows.",
      metadata: {
        title: "Workflow & Process Automation — Nodnul",
        description:
          "Custom integrations and workflow automation that connect your existing tools and reduce manual busywork.",
      },
      // TODO: Replace placeholder intro copy for Automation service page
      intro:
        "When your team spends hours copying data between spreadsheets, CRMs, and inboxes, small mistakes add up. We build reliable integrations and automated workflows around the tools you already use.",
      whoItsFor: {
        heading: "Who it's for",
        // TODO: Replace placeholder audience copy for Automation
        summary:
          "Operations, finance, and engineering-light teams bogged down by repetitive manual steps between disconnected tools.",
        items: [
          "Teams manually syncing orders, leads, or invoices across multiple systems",
          "Businesses outgrowing brittle no-code zaps that fail silently",
          "Organizations needing custom APIs, scheduled jobs, or internal reporting pipelines",
        ],
      },
      whatWeDeliver: {
        heading: "What we deliver",
        // TODO: Replace placeholder deliverables copy for Automation
        summary:
          "Observable, fault-tolerant integrations with clear error handling so nothing gets lost silently.",
        items: [
          "Custom API integrations and webhook handlers between your core tools",
          "Scheduled data syncs, document generation, and notification workflows",
          "Logging, alerting, and retry handling when third-party services hiccup",
          "Clear runbooks so your team knows how everything works",
        ],
      },
      process: {
        heading: "Our process",
        // TODO: Replace placeholder process intro for Automation
        summary: "Four clear stages to turn manual bottlenecks into dependable systems.",
        steps: [
          {
            stepNumber: "01",
            title: "Discover",
            // TODO: Replace placeholder Discover step copy
            description:
              "We shadow or map your current manual workflow, edge cases, and the systems involved.",
          },
          {
            stepNumber: "02",
            title: "Build",
            // TODO: Replace placeholder Build step copy
            description:
              "We implement the integrations, validation checks, and failure alerts in a staging environment.",
          },
          {
            stepNumber: "03",
            title: "Launch",
            // TODO: Replace placeholder Launch step copy
            description:
              "We roll out the automation carefully alongside your existing process and verify real outputs.",
          },
          {
            stepNumber: "04",
            title: "Support",
            // TODO: Replace placeholder Support step copy
            description:
              "We monitor runs, adapt to third-party API changes, and extend workflows as your operations grow.",
          },
        ],
      },
      cta: {
        // TODO: Replace placeholder CTA copy for Automation
        heading: "Ready to remove manual busywork?",
        description:
          "Describe the workflow slowing your team down. We will look at what can be automated cleanly and reliably.",
        buttonLabel: "Talk through your workflow",
        buttonHref: "/contact",
      },
    },
  } satisfies Record<ServiceSlug, ServiceDetail>,
} as const;
