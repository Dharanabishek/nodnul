/**
 * Centralized site-wide copy and navigation configuration.
 * Keep all user-facing strings here so localization/translation can be added cleanly later.
 */
export const siteContent = {
  brand: {
    name: "Nodnul",
    logoSrc: "/nodnul-logo-transparent.svg",
    logoAlt: "Nodnul",
    tagline: "Reliable software products and engineering services.",
  },
  metadata: {
    title: "Nodnul",
    description: "Nodnul — Software products, engineering services, and CRAMS.",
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
    productsLabel: "Products",
    productLinks: [
      { label: "CRAMS", href: "https://crams.tech", external: true },
      { label: "Reache", href: "/products/reache", external: false },
    ],
    // TODO: Replace placeholder contact email with the final production address
    contactEmail: "hello@nodnul.example",
    contactLabel: "Contact",
    legalLinks: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
    copyright: `© ${new Date().getFullYear()} Nodnul. All rights reserved.`,
  },
  homePlaceholder: {
    badge: "Stage 1 Foundation",
    heading: "Nodnul",
    description:
      "Base application scaffold, design tokens, reusable UI primitives, and global layout are in place.",
    primaryCta: {
      label: "Talk to us",
      href: "/contact",
    },
    secondaryCta: {
      label: "Explore Products",
      href: "/products",
    },
  },
} as const;
