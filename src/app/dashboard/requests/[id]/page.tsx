import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { Badge, Card, Section } from "@/components/ui";
import { dashboardContent } from "@/content/dashboard";
import { createClient } from "@/lib/supabase/server";
import type { ServiceRequest, ServiceRequestStatus } from "@/lib/supabase/types";

export const metadata: Metadata = {
  title: dashboardContent.requestDetail.metadata.title,
  description: dashboardContent.requestDetail.metadata.description,
  openGraph: {
    title: dashboardContent.requestDetail.metadata.title,
    description: dashboardContent.requestDetail.metadata.description,
  },
};

interface ServiceRequestDetailPageProps {
  params: Promise<{ id: string }>;
}

const STATUS_BADGE_VARIANT: Record<
  ServiceRequestStatus,
  "primary" | "neutral" | "outline"
> = {
  new: "primary",
  in_review: "outline",
  in_progress: "primary",
  done: "neutral",
};

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(dateString));
}

async function ServiceRequestDetailContent({
  params,
}: ServiceRequestDetailPageProps) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !user.email_confirmed_at) {
    redirect("/login");
  }

  const { id } = await params;
  if (!UUID_REGEX.test(id)) {
    notFound();
  }

  const { data } = await supabase
    .from("service_requests")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (!data) {
    notFound();
  }

  const request = data as ServiceRequest;
  const { requestDetail, serviceTypeLabels, statusLabels } = dashboardContent;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="space-y-4">
        <Link
          href={requestDetail.backHref}
          className="inline-block text-sm font-medium text-muted transition-colors hover:text-foreground"
        >
          {requestDetail.backLabel}
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant={STATUS_BADGE_VARIANT[request.status]}>
            {statusLabels[request.status]}
          </Badge>
          <span className="text-xs text-subtle">
            {requestDetail.submittedLabel} {formatDate(request.created_at)}
          </span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {serviceTypeLabels[request.service_type]}
        </h1>
      </div>

      <Card className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-subtle">
          {requestDetail.descriptionHeading}
        </h2>
        <p className="whitespace-pre-wrap text-base leading-relaxed text-foreground">
          {request.description}
        </p>
      </Card>
    </div>
  );
}

export default function ServiceRequestDetailPage({
  params,
}: ServiceRequestDetailPageProps) {
  return (
    <Section spacing="lg">
      <Suspense
        fallback={
          <div className="mx-auto max-w-2xl space-y-4">
            <div className="h-6 w-32 animate-pulse rounded bg-surface" />
            <div className="h-10 w-56 animate-pulse rounded bg-surface" />
            <div className="h-40 w-full animate-pulse rounded-lg bg-surface" />
          </div>
        }
      >
        <ServiceRequestDetailContent params={params} />
      </Suspense>
    </Section>
  );
}
