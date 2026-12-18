"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { BrandMark, Button } from "@/components/ui";
import { siteContent } from "@/content/site";
import { createClient } from "@/lib/supabase/client";

const NAV_LINK_CLASSES =
  "rounded-md px-2 py-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

function hasSupabaseEnv(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

/**
 * Global site header with brand logo, primary navigation, auth-aware account
 * controls, "Talk to us" CTA, and responsive mobile menu.
 */
export function Header() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [displayName, setDisplayName] = useState<string>("");

  useEffect(() => {
    if (!hasSupabaseEnv()) return;

    const supabase = createClient();
    let active = true;

    async function syncUser(currentUser: User | null) {
      if (!active) return;
      setUser(currentUser);

      if (!currentUser) {
        setDisplayName("");
        return;
      }

      const fallbackName =
        (typeof currentUser.user_metadata?.full_name === "string" &&
          currentUser.user_metadata.full_name) ||
        currentUser.email ||
        "Account";

      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("id", currentUser.id)
        .maybeSingle();

      if (active) {
        setDisplayName(profile?.full_name || fallbackName);
      }
    }

    supabase.auth.getUser().then(({ data }) => {
      syncUser(data.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      syncUser(session?.user ?? null);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    if (!hasSupabaseEnv()) return;
    const supabase = createClient();
    await supabase.auth.signOut();
    setMobileMenuOpen(false);
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[84rem] items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Nodnul home"
          className="inline-flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <BrandMark priority size="sm" />
        </Link>

        <nav
          aria-label={siteContent.a11y.mainNavigation}
          className="hidden items-center gap-6 md:flex"
        >
          {siteContent.nav.links.map((item) => (
            <Link key={item.href} href={item.href} className={NAV_LINK_CLASSES}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          {user ? (
            <>
              <Link href="/dashboard" className={NAV_LINK_CLASSES}>
                {displayName}
              </Link>
              <Button type="button" variant="ghost" size="sm" onClick={handleLogout}>
                Log out
              </Button>
            </>
          ) : (
            <Link href={siteContent.nav.login.href} className={NAV_LINK_CLASSES}>
              {siteContent.nav.login.label}
            </Link>
          )}
          <Button href={siteContent.nav.primaryCta.href} size="sm">
            {siteContent.nav.primaryCta.label}
          </Button>
        </div>

        <button
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={
            mobileMenuOpen
              ? siteContent.a11y.closeMenu
              : siteContent.a11y.openMenu
          }
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="inline-flex items-center justify-center rounded-md border border-border p-2 text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:hidden"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {mobileMenuOpen ? (
              <>
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </>
            ) : (
              <>
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {mobileMenuOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-background px-5 py-4 sm:px-6 md:hidden"
        >
          <nav
            aria-label={siteContent.a11y.mainNavigation}
            className="flex flex-col gap-2"
          >
            {siteContent.nav.links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {item.label}
              </Link>
            ))}

            {user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {displayName}
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-md px-3 py-2 text-left text-base font-medium text-muted hover:bg-surface hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Log out
                </button>
              </>
            ) : (
              <Link
                href={siteContent.nav.login.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-3 py-2 text-base font-medium text-muted hover:bg-surface hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {siteContent.nav.login.label}
              </Link>
            )}

            <div className="pt-2">
              <Button
                href={siteContent.nav.primaryCta.href}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full"
              >
                {siteContent.nav.primaryCta.label}
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
