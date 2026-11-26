export const env = {
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080",
  marketplaceUrl:
    process.env.NEXT_PUBLIC_AWS_MARKETPLACE_URL ||
    "https://aws.amazon.com/marketplace",
  supportEmail:
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@veval.example",
} as const;
