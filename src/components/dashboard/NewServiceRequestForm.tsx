"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button, Select, Textarea } from "@/components/ui";
import { dashboardContent } from "@/content/dashboard";
import { createClient } from "@/lib/supabase/client";
import type { ServiceType } from "@/lib/supabase/types";

interface NewServiceRequestFormProps {
  userId: string;
}

const SERVICE_TYPE_OPTIONS: { label: string; value: ServiceType }[] = [
  { label: dashboardContent.serviceTypeLabels.website, value: "website" },
  { label: dashboardContent.serviceTypeLabels.mobile_app, value: "mobile_app" },
  { label: dashboardContent.serviceTypeLabels.automation, value: "automation" },
  { label: dashboardContent.serviceTypeLabels.other, value: "other" },
];

export function NewServiceRequestForm({ userId }: NewServiceRequestFormProps) {
  const router = useRouter();
  const { form, backHref } = dashboardContent.newRequest;

  const [serviceType, setServiceType] = useState<ServiceType>("website");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedDescription = description.trim();
    if (!trimmedDescription) {
      setErrorMessage(form.descriptionRequiredError);
      return;
    }

    setSubmitting(true);

    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("service_requests")
        .insert({
          user_id: userId,
          service_type: serviceType,
          description: trimmedDescription,
        })
        .select("id")
        .single();

      if (error || !data) {
        setErrorMessage(error?.message || form.genericError);
        setSubmitting(false);
        return;
      }

      router.push(`/dashboard/requests/${data.id}`);
      router.refresh();
    } catch {
      setErrorMessage(form.genericError);
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Select
        label={form.serviceTypeLabel}
        value={serviceType}
        onChange={(event) => setServiceType(event.target.value as ServiceType)}
        options={SERVICE_TYPE_OPTIONS}
        required
        disabled={submitting}
      />

      <Textarea
        label={form.descriptionLabel}
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        placeholder={form.descriptionPlaceholder}
        rows={6}
        required
        disabled={submitting}
      />

      {errorMessage ? (
        <div
          role="alert"
          className="rounded-md border border-danger-border bg-danger-soft px-4 py-3 text-sm text-danger"
        >
          {errorMessage}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Button type="submit" disabled={submitting}>
          {submitting ? form.submittingLabel : form.submitLabel}
        </Button>
        <Button href={backHref} variant="outline">
          {form.cancelLabel}
        </Button>
      </div>
    </form>
  );
}
