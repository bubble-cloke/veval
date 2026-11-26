// API Response types matching backend 05-BACKEND-API.md

export interface User {
  id: string;
  email: string;
  name: string | null;
  last_login_at: string | null;
  created_at: string;
}

export interface Org {
  id: string;
  name: string;
  brand_kit: Record<string, any> | null;
  onboarding_completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface Member {
  id: string;
  org_id: string;
  user_id: string;
  role: "member" | "admin";
}

export interface AuthMe {
  user: User;
  org: Org;
  role: "member" | "admin";
}

export interface ServiceStatus {
  dimension: string;
  name: string;
  description: string;
  state: "active" | "inactive" | "coming_soon";
  includedQty: number;
  usedQty: number;
  overageQty?: number;
  expirationDate: string | null;
  unit?: string;
}

export interface Subscription {
  state: string;
  services: ServiceStatus[];
  manageUrl: string;
}

export interface Template {
  id: string;
  slug: string;
  name: string;
  description: string;
  input_schema: Record<string, any>;
  sections: Array<{
    key: string;
    title: string;
    prompt: string;
    model: string | null;
    maxTokens: number | null;
  }>;
  dimension: string;
  active: boolean;
}

export interface ReportSection {
  id: string;
  report_id: string;
  key: string;
  title: string;
  body: string | null;
  ai_body: string | null;
  status: "pending" | "generating" | "done" | "failed";
  model_used: string | null;
  generated_at: string | null;
}

export interface Report {
  id: string;
  org_id: string;
  template_id: string;
  title: string;
  inputs: Record<string, any>;
  status: "queued" | "generating" | "draft" | "ready" | "failed" | "archived";
  created_by: string;
  created_at: string;
  updated_at: string;
  sections?: ReportSection[];
}

export interface ReportListResponse {
  data: Report[];
  page?: number;
}

export interface Export {
  id: string;
  report_id: string;
  format: "pdf" | "docx";
  file_key: string;
  status: "queued" | "rendering" | "ready" | "failed";
  created_at: string;
}

export interface ExportListResponse {
  data: Export[];
}

export interface SignedUrlResponse {
  url: string;
  expiresAt: string;
}

export interface Health {
  status: string;
  db: string;
  queue: string;
  openrouter: string;
  lastMeteringSuccess: string | null;
}
