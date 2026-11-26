"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { FileText, Clock, CheckCircle2, AlertTriangle, Edit2 } from "lucide-react";

interface ReportItem {
  id: string;
  title: string;
  status: string;
  updated_at: string;
  template_name: string;
  created_by_name: string;
}

type BadgeVariant = "default" | "secondary" | "destructive" | "outline" | "brand" | "success" | "warning" | "error";

const statusBadge = (status: string): { variant: BadgeVariant; label: string } => {
  const variants: Record<string, { variant: BadgeVariant; label: string }> = {
    queued: { variant: "outline", label: "Queued" },
    generating: { variant: "outline", label: "Generating" },
    draft: { variant: "secondary", label: "Draft" },
    ready: { variant: "success", label: "Ready" },
    failed: { variant: "destructive", label: "Failed" },
    archived: { variant: "outline", label: "Archived" },
  };
  return variants[status] || variants.draft;
};

export default function ReportsPage() {
  const [reports, setReports] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res: any = await api.get<any>("/v1/reports?page=1");
        if (mounted) setReports(res.data || []);
      } catch {
        if (mounted) setReports([]);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Reports</h1>
          <p className="text-slate-600">
            View and manage your generated client reports.
          </p>
        </div>
        <Link href="/reports/new" className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors flex items-center gap-2">
          <FileText className="w-4 h-4" /> New report
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Recent reports</CardTitle>
        </CardHeader>
        <CardContent>
          {reports.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="mx-auto h-12 w-12 text-slate-300 mb-4" />
              <h3 className="text-sm font-medium text-slate-900 mb-2">
                No reports yet
              </h3>
              <p className="text-sm text-slate-600 mb-6">
                Generate your first report to get started.
              </p>
              <Link href="/reports/new" className="text-brand-600 text-sm font-medium hover:underline">
                Generate your first report
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="pb-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Title</th>
                    <th className="pb-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Template</th>
                    <th className="pb-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="pb-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Updated</th>
                    <th className="pb-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Author</th>
                    <th className="pb-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {reports.map((report) => {
                    const { variant, label } = statusBadge(report.status);
                    return (
                      <tr key={report.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-4">
                          <Link href={`/reports/${report.id}`} className="font-medium text-slate-900 hover:text-brand-600">
                            {report.title}
                          </Link>
                        </td>
                        <td className="py-4 text-sm text-slate-600">
                          {report.template_name}
                        </td>
                        <td className="py-4">
                          <Badge variant={variant} className="text-xs">
                            {label}
                          </Badge>
                        </td>
                        <td className="py-4 text-sm text-slate-600">
                          {new Date(report.updated_at).toLocaleDateString()}
                        </td>
                        <td className="py-4 text-sm text-slate-600">
                          {report.created_by_name}
                        </td>
                        <td className="py-4 text-right">
                          <Link
                            href={`/reports/${report.id}`}
                            className="text-slate-400 hover:text-slate-600 mr-2"
                            title="View"
                          >
                            <FileText className="w-4 h-4" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
