import type { ServiceRequestStatus, ServiceType } from "@/lib/supabase/types";

/**
 * Centralized UI copy for the protected /dashboard pages.
 */
export const dashboardContent = {
  overview: {
    metadata: {
      title: "Dashboard",
      description: "Manage your Nodnul service requests.",
    },
    badge: "Dashboard",
    welcomePrefix: "Welcome back,",
    subtitle: "Track your submitted service requests or start a new one.",
    newRequestLabel: "New request",
    newRequestHref: "/dashboard/requests/new",
    requestsHeading: "Your service requests",
    emptyState: {
      heading: "No service requests yet",
      description:
        "Submit a request when you are ready to discuss a website, mobile app, or workflow automation.",
      ctaLabel: "Create your first request",
    },
    viewDetailsLabel: "View details →",
  },

  newRequest: {
    metadata: {
      title: "New Service Request",
      description: "Submit a new website, mobile app, or automation request to Nodnul.",
    },
    backLabel: "← Back to dashboard",
    backHref: "/dashboard",
    badge: "New Request",
    heading: "Submit a service request",
    description:
      "Tell us what you need help building. We will review your request and follow up by email.",
    form: {
      serviceTypeLabel: "Service type",
      descriptionLabel: "Project description",
      descriptionPlaceholder:
        "Describe what you are trying to build, your timeline, and any existing tools or links.",
      descriptionRequiredError: "Please enter a brief description of your project.",
      submitLabel: "Submit request",
      submittingLabel: "Submitting...",
      cancelLabel: "Cancel",
      genericError: "Could not submit your request. Please try again.",
    },
  },

  requestDetail: {
    metadata: {
      title: "Service Request",
      description: "View details for your Nodnul service request.",
    },
    backLabel: "← Back to dashboard",
    backHref: "/dashboard",
    badge: "Service Request",
    submittedLabel: "Submitted",
    descriptionHeading: "Description",
  },

  serviceTypeLabels: {
    website: "Website",
    mobile_app: "Mobile app",
    automation: "Automation",
    other: "Other",
  } satisfies Record<ServiceType, string>,

  statusLabels: {
    new: "New",
    in_review: "In review",
    in_progress: "In progress",
    done: "Done",
  } satisfies Record<ServiceRequestStatus, string>,
} as const;
