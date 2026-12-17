export type ServiceType = "website" | "mobile_app" | "automation" | "other";

export type ServiceRequestStatus =
  | "new"
  | "in_review"
  | "in_progress"
  | "done";

export interface Profile {
  id: string;
  full_name: string;
  company: string | null;
  created_at: string;
}

export interface ServiceRequest {
  id: string;
  user_id: string;
  service_type: ServiceType;
  description: string;
  status: ServiceRequestStatus;
  created_at: string;
}
