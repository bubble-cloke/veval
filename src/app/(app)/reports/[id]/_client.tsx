"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/lib/api-client";
import { marked } from "marked";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { FileText, Download, RefreshCw, Trash2, MoreHorizontal, Clock, CheckCircle2, AlertTriangle, Edit2 } from "lucide-react";

interface ReportSection {
  _id: string;
  title: string;
  body: string | null;
  ai_body: string | null;
  status: string;
  model_used: string | null;
  generated_at: string | null;
}

interface ReportDetail {
  id: string;
  title: string;
  status: string;
  created_at: string;
  updated_at: string;
  template_name: string;
  sections: ReportSection[];
}

export default function ReportDetailPage() {
  const params = useParams();
  const router = useRouter();
  const reportId = params.id as string;
  const [report, setReport] = useState<ReportDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<Set<string>>(new Set());

  const parseMarkdown = (content: string | null) => {
    if (typeof window === "undefined") return "";
    return marked.parse(content || "");
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res: any = await api.get<any>(`/v1/reports/${reportId}`);
        if (mounted) setReport(res);
      } catch {
        if (mounted) router.push("/reports");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [reportId, router]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 p-6">
        <div className="flex items-center justify-between">
          <div className="h-10 w-48 bg-slate-200 rounded animate-pulse" />
          <div className="h-10 w-32 bg-slate-200 rounded animate-pulse" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="h-40">
              <CardContent>
                <div className="h-4 w-24 bg-slate-200 rounded animate-pulse mb-4" />
                <div className="h-32 bg-slate-200/50 rounded animate-pulse" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (!report) return null;

type BadgeVariant = "default" | "secondary" | "destructive" | "outline" | "brand" | "success" | "warning" | "error";

  const statusConfig: Record<string, { label: string; variant: BadgeVariant; icon: any }> = {
    queued: { label: "Queued", variant: "outline", icon: Clock },
    generating: { label: "Generating", variant: "outline", icon: Clock },
    draft: { label: "Draft", variant: "secondary", icon: FileText },
    ready: { label: "Ready", variant: "success", icon: CheckCircle2 },
    failed: { label: "Failed", variant: "destructive", icon: AlertTriangle },
    archived: { label: "Archived", variant: "outline", icon: FileText },
  };
  const status = statusConfig[report.status] || statusConfig.draft;

  return (
    <div className="max-w-4xl mx-auto space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {report.title}
          </h1>
          <div className="flex items-center gap-2">
            <Badge variant={status.variant} className="text-xs">
              {status.label}
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            onClick={() => {
              router.push(`/reports/${reportId}/export`);
            }}
            variant="outline"
            className="hidden sm:flex"
          >
            <Download className="w-4 h-4 mr-2" /> Export PDF
          </Button>
          <Button variant="outline">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {report.sections.map((section) => (
            <Card key={section._id} className="border-slate-200">
              <CardHeader className="flex items-center justify-between pb-3">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-slate-900">{section.title}</h3>
                  <Badge
                    variant={
                      section.status === "done"
                        ? "success"
                        : section.status === "failed"
                          ? "destructive"
                          : "outline"
                    }
                    className="text-xs"
                  >
                    {section.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-1">
                  {section.status === "failed" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSaving((prev) => new Set([...prev, section._id]));
                        api
                          .post(
                            `/v1/reports/${reportId}/sections/${section._id}/regenerate`,
                          )
                          .then(() => {
                            setSaving((prev) => {
                              const next = new Set(prev);
                              next.delete(section._id);
                              return next;
                            });
                            router.refresh();
                          });
                      }}
                    >
                      <RefreshCw className="w-3 h-3" />
                    </Button>
                  )}
                  <button className="p-1 text-slate-400 hover:text-slate-600">
                    <Edit2 className="w-3 h-3" />
                  </button>
                </div>
              </CardHeader>
              <CardContent>
                  <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: section.body ? parseMarkdown(section.body) : '<p class="text-slate-400 italic">No content yet.</p>' }} />
                {section.ai_body && section.body !== section.ai_body && (
                  <div className="mt-4 pt-4 border-t border-slate-200">
                    <p className="text-xs text-slate-500 mb-2">AI draft:</p>
                  <div className="bg-slate-50 rounded p-3 border border-slate-100 text-xs text-slate-600" dangerouslySetInnerHTML={{ __html: section.ai_body ? parseMarkdown(section.ai_body) : '' }} />
                  </div>
                )}
                {section.model_used && (
                  <p className="text-xs text-slate-400 mt-3">
                    Generated with {section.model_used}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Report details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Template</span>
                  <span className="font-medium text-slate-900">
                    {report.template_name}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Created</span>
                  <span className="font-medium text-slate-900">
                    {new Date(report.created_at).toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Last updated</span>
                  <span className="font-medium text-slate-900">
                    {new Date(report.updated_at).toLocaleString()}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button
                  onClick={() => {
                    setSaving((prev) => new Set([...prev, "all"]));
                    api.post(`/v1/reports/${reportId}/sections/regenerate`).then(() => {
                      setSaving((prev) => {
                        const next = new Set(prev);
                        next.delete("all");
                        return next;
                      });
                      router.refresh();
                    });
                  }}
                  disabled={saving.has("all")}
                  className="w-full"
                >
                  Regenerate all sections
                </Button>
                <Link
                  href={`/reports/${reportId}/export`}
                  className="w-full inline-flex items-center justify-center gap-2 border border-input bg-background px-4 py-2 rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors text-left"
                >
                  <Download className="w-4 h-4" /> Export PDF
                </Link>
                <Button
                  variant="destructive"
                  className="w-full text-sm"
                  onClick={() => {
                    if (window.confirm("Delete this report?")) {
                      api.delete(`/v1/reports/${reportId}`).then(() => {
                        router.push("/reports");
                      });
                    }
                  }}
                >
                  Delete report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

