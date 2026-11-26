"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api-client";
import { env } from "@/config/env";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress, ProgressIndicator } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AlertTriangle, Clock, CheckCircle2, ClipboardList, FileSignature, Mail } from "lucide-react";

interface SubscriptionService {
  dimension: string;
  name: string;
  state: string;
  includedQty: number;
  usedQty: number;
  expirationDate: string | null;
}

interface DashboardData {
  org: any;
  user: any;
  subscription: {
    state: string;
    services: SubscriptionService[];
  };
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [meRes, subRes] = await Promise.all([
          api.get<any>("/v1/auth/me"),
          api.get<any>("/v1/marketplace/subscription"),
        ]);
        if (mounted) {
          setData({
            org: meRes.org,
            user: meRes.user,
            subscription: subRes,
          });
        }
      } catch (err: any) {
        if (mounted) setError(err?.message || "Failed to load dashboard");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="h-10 w-48 bg-slate-200 rounded animate-pulse" />
          <div className="h-10 w-20 bg-slate-200 rounded animate-pulse" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="h-32">
              <CardContent>
                <div className="h-4 w-24 bg-slate-200 rounded animate-pulse mb-4" />
                <div className="h-32 bg-slate-200/50 rounded-lg animate-pulse" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="text-center py-20">
        <AlertTriangle className="mx-auto h-12 w-12 text-error mb-4" />
        <h2 className="text-xl font-semibold text-slate-900 mb-2">Failed to load</h2>
        <p className="text-slate-600 mb-6">{error || "No data available"}</p>
        <Button onClick={() => window.location.reload()}>Retry</Button>
      </div>
    );
  }

  const { org, user, subscription } = data;
  const isActivating = subscription.state === "pending";
  const activeServices = subscription.services.filter(
    (s) => s.state === "active",
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-600">
            Welcome back, {user.name || user.email}
          </p>
        </div>
        <Link href="/reports/new" className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors">
          Generate report
        </Link>
      </div>

      {isActivating && (
        <Card className="border-brand-200 bg-brand-50">
          <CardHeader className="flex flex-row items-center gap-3">
            <Clock className="h-5 w-5 text-brand-600" />
            <CardTitle className="text-sm">Subscription activating</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-brand-700 mb-3">
              Your AWS Marketplace subscription is being activated. This usually takes
              less than a minute.
            </p>
            <div className="flex items-center gap-2">
              <Progress className="h-2 w-full">
                <ProgressIndicator className="w-2/3 bg-brand-600" />
              </Progress>
              <span className="text-xs font-medium text-brand-700">~45s remaining</span>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Subscription status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                subscription.state === "active"
                  ? "bg-green-100 text-green-600"
                  : subscription.state === "read_only"
                    ? "bg-amber-100 text-amber-600"
                    : "bg-slate-100 text-slate-500"
              }`}>
                {subscription.state === "active" ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : subscription.state === "read_only" ? (
                  <AlertTriangle className="h-5 w-5" />
                ) : (
                  <Clock className="h-5 w-5" />
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900 capitalize">
                  {subscription.state}
                </p>
                <p className="text-xs text-slate-500">
                  {activeServices.length} service(s) active
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Reports this month</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-slate-900">0</span>
              <span className="text-sm text-slate-500">generated</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              No reports generated yet. Create your first report.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Usage this period</CardTitle>
          </CardHeader>
          <CardContent>
            {activeServices.length > 0 ? (
              activeServices.map((svc) => (
                <div key={svc.dimension} className="mb-4 last:mb-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-slate-600">{svc.name}</span>
                    <span className="text-xs font-medium text-slate-900">
                      {svc.usedQty}/{svc.includedQty}
                    </span>
                  </div>
                  <Progress className="h-2 w-full">
                    <ProgressIndicator
                      className={`h-full bg-brand-600 ${
                        svc.usedQty / svc.includedQty > 0.8 ? "bg-warning" : ""
                      }`}
                      style={{ width: `${Math.min((svc.usedQty / svc.includedQty) * 100, 100)}%` }}
                    />
                  </Progress>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500">
                No active services. Subscribe to a service on AWS Marketplace.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {subscription.services.map((svc) => (
          <Card key={svc.dimension} className="border-slate-200">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-sm font-semibold">{svc.name}</CardTitle>
                  <p className="text-xs text-slate-500">{svc.dimension}</p>
                </div>
                <Badge
                  variant={
                    svc.state === "active" ? "success" : svc.state === "read_only" ? "warning" : "outline"
                  }
                >
                  {svc.state === "active" ? "Active" : svc.state === "read_only" ? "Read-only" : "Inactive"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Included</span>
                  <span className="font-medium text-slate-900">{svc.includedQty}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Used this period</span>
                  <span className="font-medium text-slate-900">{svc.usedQty}</span>
                </div>
                {svc.expirationDate && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Expires</span>
                    <span className="font-medium text-slate-900">
                      {new Date(svc.expirationDate).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>
              {svc.state !== "active" && (
                <Link
                  href={env.marketplaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-1 text-brand-600 text-sm font-medium hover:underline"
                >
                  Manage on AWS Marketplace <span className="text-xs">→</span>
                </Link>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/sop" className="group">
          <Card className="hover:border-brand-300 transition-colors h-full">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-brand-100 flex items-center justify-center text-brand-600">
                  <ClipboardList className="h-5 w-5" />
                </div>
                <CardTitle className="text-sm font-semibold">SOP Generator</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-slate-500">Turn meeting notes and recordings into standard operating procedures.</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/proposals" className="group">
          <Card className="hover:border-brand-300 transition-colors h-full">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-brand-100 flex items-center justify-center text-brand-600">
                  <FileSignature className="h-5 w-5" />
                </div>
                <CardTitle className="text-sm font-semibold">Proposal Writer</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-slate-500">Draft proposals and RFP responses from your knowledge base.</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/email" className="group">
          <Card className="hover:border-brand-300 transition-colors h-full">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-brand-100 flex items-center justify-center text-brand-600">
                  <Mail className="h-5 w-5" />
                </div>
                <CardTitle className="text-sm font-semibold">Email Agent</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-slate-500">Draft client follow-ups, status notes, and invoice chase emails.</p>
            </CardContent>
          </Card>
        </Link>
      </div>

      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Recent reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-slate-500">
              No reports yet. Generate your first report to get started.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
