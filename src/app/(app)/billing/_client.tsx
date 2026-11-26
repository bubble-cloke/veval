"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress, ProgressIndicator } from "@/components/ui/progress";
import Link from "next/link";

export const metadata = {
  title: "Billing — AI Business Suite",
};

export default function BillingPage() {
  const [subscription, setSubscription] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/v1/marketplace/subscription");
        setSubscription(res);
      } catch {
        setSubscription(null);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto p-6 space-y-6">
        <div className="h-10 w-48 bg-slate-200 rounded animate-pulse" />
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="h-48">
              <CardContent>
                <div className="h-4 w-32 bg-slate-200 rounded animate-pulse mb-4" />
                <div className="h-32 bg-slate-200/50 rounded animate-pulse" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (!subscription) {
    return (
      <div className="max-w-2xl mx-auto p-6 text-center py-20">
        <h2 className="text-xl font-semibold text-slate-900 mb-2">
          Unable to load subscription
        </h2>
        <p className="text-slate-600">Please try again later.</p>
      </div>
    );
  }

  const isActivating = subscription.state === "pending";

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Billing</h1>
        <p className="text-slate-600">
          Manage your AWS Marketplace subscription and view usage.
        </p>
      </div>

      {isActivating && (
        <Card className="border-brand-200 bg-brand-50">
          <CardHeader className="flex flex-row items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-600">
              <div className="animate-spin h-4 w-4 border-2 border-brand-600 border-t-transparent rounded-full" />
            </div>
            <CardTitle className="text-sm">Subscription activating</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-brand-700 mb-4">
              Your AWS Marketplace subscription is being activated. Services will be
              available shortly.
            </p>
            <Progress className="h-2 w-full">
              <ProgressIndicator className="w-1/2 bg-brand-600" />
            </Progress>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4">
        {subscription.services.map((svc: any) => (
          <Card key={svc.dimension} className="border-slate-200">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-sm font-semibold">{svc.name}</CardTitle>
                  <p className="text-xs text-slate-500">{svc.dimension}</p>
                </div>
                <Badge variant={svc.state === "active" ? "success" : "outline"} className="text-xs">
                  {svc.state === "active" ? "Active" : svc.state === "read_only" ? "Read-only" : "Inactive"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Included quantity</span>
                  <span className="font-medium text-slate-900">{svc.includedQty}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Used this period</span>
                  <span className="font-medium text-slate-900">{svc.usedQty}</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <ProgressIndicator
                    className="h-full bg-brand-600"
                    style={{
                      width: `${Math.min((svc.usedQty / Math.max(svc.includedQty, 1)) * 100, 100)}%`,
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Usage: {Math.round((svc.usedQty / Math.max(svc.includedQty, 1)) * 100)}%</span>
                  <span>{svc.expirationDate ? new Date(svc.expirationDate).toLocaleDateString() : "—"}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Contract summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Agreement type</span>
              <span className="font-medium text-slate-900">SaaS contract with consumption</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">State</span>
              <span className="font-medium text-slate-900 capitalize">{subscription.state}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-50 border border-slate-200">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Manage subscription</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-600 mb-4">
            All billing changes — upgrading, adding services, or cancelling — happen
            through AWS Marketplace.
          </p>
          <a
            href="https://aws.amazon.com/marketplace"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 border border-slate-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-100 transition-colors"
          >
            Manage subscription on AWS Marketplace <span className="text-xs">→</span>
          </a>
        </CardContent>
      </Card>

      <div className="border-t border-slate-200 pt-6">
        <p className="text-sm text-slate-500">
          Need help? Contact support at{" "}
          <a href="mailto:support@aibusinesssuite.example" className="text-brand-600 hover:text-brand-700">
            support@aibusinesssuite.example
          </a>
        </p>
        <p className="text-sm text-slate-500 mt-1">
          View our{" "}
          <a href="/" className="text-brand-600 hover:text-brand-700">
            data handling policy
          </a>
          (includes OpenRouter disclosure).
        </p>
      </div>
    </div>
  );
}
