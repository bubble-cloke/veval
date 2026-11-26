export const API_TYPES = {
  // Error codes
  ERROR_CODES: [
    "UNAUTHENTICATED",
    "FORBIDDEN",
    "NOT_FOUND",
    "VALIDATION",
    "ENTITLEMENT_REQUIRED",
    "USAGE_EXCEEDED",
    "RATE_LIMITED",
    "UPSTREAM_ERROR",
    "CONFLICT",
    "INTERNAL",
  ] as const,
};

export const SERVICES_CONFIG = {
  ReportGen: {
    name: "Report Generation",
    description: "AI client and project reports, editable, PDF/DOCX export",
    apiName: "ReportGen",
    displayName: "Report Generation",
    maxRunsPerUnit: 30,
  },
  ExtraRuns: {
    name: "Extra Report Runs",
    description: "Additional report generations beyond included monthly runs",
    apiName: "ExtraRuns",
    displayName: "Extra Report Runs",
    maxRunsPerUnit: 0,
  },
  SopGen: {
    name: "SOP Generator",
    description: "Turn notes and recordings into SOPs and training docs",
    apiName: "SopGen",
    displayName: "SOP Generator",
    maxRunsPerUnit: 30,
  },
  ProposalWr: {
    name: "Proposal Writer",
    description: "Draft proposals and RFP responses from your knowledge base",
    apiName: "ProposalWr",
    displayName: "Proposal Writer",
    maxRunsPerUnit: 30,
  },
  EmailAgent: {
    name: "Email Drafting Agent",
    description: "Draft client follow-ups, status notes and invoice chase emails",
    apiName: "EmailAgent",
    displayName: "Email Agent",
    maxRunsPerUnit: 30,
  },
} as const;

export const TEMPLATES_CONFIG = {
  "weekly-client-update": {
    slug: "weekly-client-update",
    name: "Weekly Client Update",
    description: "Weekly progress report for clients",
    dimension: "ReportGen",
  },
  "project-status": {
    slug: "project-status",
    name: "Project Status",
    description: "Project status and milestone report",
    dimension: "ReportGen",
  },
  "marketing-performance": {
    slug: "marketing-performance",
    name: "Marketing Performance",
    description: "Marketing campaign performance report",
    dimension: "ReportGen",
  },
} as const;

export const APP_NAME = "AI Business Suite";
export const APP_DESCRIPTION = "Client-ready reports in minutes, billed through your AWS account";
