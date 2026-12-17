import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Badge, Button, Card, Section } from "@/components/ui";
import { dashboardContent } from "@/content/dashboard";
import { createClient } from "@/lib/supabase/server";
import type { ServiceRequest, ServiceRequestStatus } from "@/lib/supabase/types";

export const metadata: Metadata = {
  title: dashboardContent.overview.metadata.title,
  description: dashboardContent.overview.metadata.description,
  openGraph: {
    title: dashboardContent.overview.metadata.title,
    description: dashboardContent.overview.metadata.description,
  },
};

const STATUS_BADGE_VARIANT: Record<
  ServiceRequestStatus,
  "primary" | "neutral" | "outline"
> = {
  new: "primary",
  in_review: "outline",
  in_progress: "primary",
  done: "neutral",
};

function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(dateString));
}

async function DashboardContent() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !user.email_confirmed_at) {
    redirect("/login");
  }

  const [{ data: profile }, { data: requests }] = await Promise.all([
    supabase
      .from("profiles")
      .select("full_name")
      .eq("id", user.id)
      .maybeSingle(),
    supabase
      .from("service_requests")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const metadataName =
    typeof user.user_metadata?.full_name === "string"
      ? user.user_metadata.full_name.trim()
      : "";
  const displayName =
    profile?.full_name?.trim() || metadataName || user.email || "there";

  const serviceRequests = (requests ?? []) as ServiceRequest[];
  const { overview, serviceTypeLabels, statusLabels } = dashboardContent;

  return (
    <>
      <div className="flex flex-col items-start justify-between gap-4 border-b border-border pb-8 sm:flex-row sm:items-end">
        <div className="space-y-3">
          <Badge>{overview.badge}</Badge>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {overview.welcomePrefix} {displayName}
          </h1>
          <p className="text-base text-muted">{overview.subtitle}</p>
        </div>
        <Button href={overview.newRequestHref} className="shrink-0">
          {overview.newRequestLabel}
        </Button>
      </div>

      <div className="mt-10 space-y-5">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          {overview.requestsHeading}
        </h2>

        {serviceRequests.length === 0 ? (
          <Card variant="muted" className="space-y-4">
            <div className="space-y-1.5">
              <h3 className="text-base font-semibold text-foreground">
                {overview.emptyState.heading}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {overview.emptyState.description}
              </p>
            </div>
            <div>
              <Button href={overview.newRequestHref} variant="outline" size="sm">
                {overview.emptyState.ctaLabel}
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid gap-4">
            {serviceRequests.map((item) => (
              <Card
                key={item.id}
                className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge variant={STATUS_BADGE_VARIANT[item.status]}>
                      {statusLabels[item.status]}
                    </Badge>
                    <span className="text-sm font-medium text-foreground">
                      {serviceTypeLabels[item.service_type]}
                    </span>
                    <span className="text-xs text-subtle">
                      {formatDate(item.created_at)}
                    </span>
                  </div>
                  <p className="line-clamp-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
                <Link
                  href={`/dashboard/requests/${item.id}`}
                  className="shrink-0 text-sm font-medium text-primary transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {overview.viewDetailsLabel}
                </Link>
              </Card>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default function DashboardPage() {
  return (
    <Section spacing="lg">
      <Suspense
        fallback={
          <div className="space-y-4">
            <div className="h-6 w-24 animate-pulse rounded bg-surface" />
            <div className="h-10 w-72 animate-pulse rounded bg-surface" />
            <div className="h-32 w-full animate-pulse rounded-lg bg-surface" />
          </div>
        }
      >
        <DashboardContent />
      </Suspense>
    </Section>
  );
}
