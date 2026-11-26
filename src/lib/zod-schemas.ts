import { z } from "zod";

// Auth schemas
export const magicLinkSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export const verifyTokenSchema = z.object({
  token: z.string().min(1, "Token is required"),
});

// Register schema
export const registerSchema = z.object({
  registrationToken: z.string().min(1, "Registration token is required"),
  email: z.string().email("Invalid email address"),
  name: z.string().min(1, "Name is required").optional(),
  company: z.string().optional(),
});

// Report schemas
export const createReportSchema = z.object({
  templateSlug: z.string().min(1, "Template is required"),
  title: z.string().min(1, "Title is required").max(200),
  inputs: z.record(z.string(), z.any()).optional(),
});

// Section schemas
export const updateSectionSchema = z.object({
  body: z.string().min(1, "Section content is required"),
});

// Org settings
export const updateOrgSchema = z.object({
  name: z.string().min(1, "Org name is required").max(200),
  brandKit: z.object({
    logoKey: z.string().optional(),
    primary: z.string().optional(),
    secondary: z.string().optional(),
    font: z.string().optional(),
  }).optional(),
});

// Member invite
export const inviteMemberSchema = z.object({
  email: z.string().email("Invalid email address"),
  role: z.enum(["member", "admin"]),
});

// Export
export const exportReportSchema = z.object({
  format: z.enum(["pdf", "docx"]),
});
