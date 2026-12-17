import Link from "next/link";
import { siteContent } from "@/content/site";

const FOOTER_LINK_CLASSES =
  "rounded-sm text-sm text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

/**
 * Global site footer with navigation, placeholder contact email, legal links, and copyright.
 */
export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <Link
              href="/"
              className="inline-block rounded-sm text-base font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {siteContent.brand.name}
            </Link>
            <p className="max-w-sm text-sm text-muted">
              {siteContent.brand.tagline}
            </p>
          </div>

          <nav
            aria-label={siteContent.a11y.footerNavigation}
            className="flex flex-col gap-2.5"
          >
            {siteContent.nav.links.map((item) => (
              <Link key={item.href} href={item.href} className={FOOTER_LINK_CLASSES}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-subtle">
              {siteContent.footer.productsLabel}
            </span>
            {siteContent.footer.productLinks.map((item) =>
              item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={FOOTER_LINK_CLASSES}
                >
                  {item.label}
                </a>
              ) : (
                <Link key={item.href} href={item.href} className={FOOTER_LINK_CLASSES}>
                  {item.label}
                </Link>
              )
            )}
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-subtle">
              {siteContent.footer.contactLabel}
            </span>
            {/* TODO: Replace placeholder contact email in src/content/site.ts */}
            <a
              href={`mailto:${siteContent.footer.contactEmail}`}
              className={FOOTER_LINK_CLASSES}
            >
              {siteContent.footer.contactEmail}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-subtle">{siteContent.footer.copyright}</p>
          <div className="flex items-center gap-6">
            {siteContent.footer.legalLinks.map((item) => (
              <Link key={item.href} href={item.href} className={FOOTER_LINK_CLASSES}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
