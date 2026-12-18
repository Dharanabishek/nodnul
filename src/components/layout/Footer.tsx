import Link from "next/link";
import { BrandMark } from "@/components/ui";
import { siteContent } from "@/content/site";

const FOOTER_LINK_CLASSES =
  "rounded-sm text-sm text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

/**
 * Global site footer with navigation, product links, location, optional contact email,
 * legal links, and copyright.
 */
export function Footer() {
  const { footer, brand, a11y } = siteContent;
  const hasContactEmail = footer.contactEmail.trim().length > 0;

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[84rem] px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <Link
              href="/"
              aria-label="Nodnul home"
              className="inline-flex items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <BrandMark size="sm" />
            </Link>
            <p className="max-w-sm text-sm text-muted">{brand.tagline}</p>
            <p className="text-xs text-subtle">{footer.location}</p>
          </div>

          <nav
            aria-label={a11y.footerNavigation}
            className="flex flex-col gap-2.5"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-subtle">
              {footer.companyLabel}
            </span>
            {footer.navLinks.map((item) => (
              <Link key={item.href} href={item.href} className={FOOTER_LINK_CLASSES}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-subtle">
              {footer.productsLabel}
            </span>
            {footer.productLinks.map((item) =>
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

          {hasContactEmail ? (
            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-subtle">
                {footer.contactLabel}
              </span>
              <a
                href={`mailto:${footer.contactEmail}`}
                className={FOOTER_LINK_CLASSES}
              >
                {footer.contactEmail}
              </a>
            </div>
          ) : null}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-subtle">{footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            {footer.legalLinks.map((item) => (
              <Link key={item.href} href={item.href} className={FOOTER_LINK_CLASSES}>
                {item.label}
              </Link>
            ))}
            {footer.legalDraftNote ? (
              <span className="text-xs text-subtle">
                ({footer.legalDraftNote})
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
