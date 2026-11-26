"use client";

import { useEffect, useCallback, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api, API_BASE_URL } from "@/lib/api-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, FileText, FileDown, Loader2 } from "lucide-react";

interface ExportRecord {
  _id: string;
  format: string;
  status: string;
  file_key: string | null;
  created_at: string;
}

interface ReportInfo {
  _id: string;
  title: string;
  status: string;
}

export default function ReportExportClient() {
  const { id: reportId } = useParams<{ id: string }>();
  const router = useRouter();
  const [report, setReport] = useState<ReportInfo | null>(null);
  const [exports, setExports] = useState<ExportRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [starting, setStarting] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const [repRes, expRes] = await Promise.all([
        api.get<any>(`/v1/reports/${reportId}`),
        api.get<any[]>(`/v1/reports/${reportId}/exports`),
      ]);
      setReport({ _id: repRes._id || repRes.id, title: repRes.title, status: repRes.status });
      setExports(Array.isArray(expRes) ? expRes : []);
      setError(null);
    } catch (err: any) {
      setError(err?.message || "Failed to load report");
    }
  }, [reportId]);

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, [load]);

  useEffect(() => {
    if (!exports.some((e) => e.status === "queued")) return;
    const t = setInterval(() => load(), 2500);
    return () => clearInterval(t);
  }, [exports, load]);

  const startExport = async (format: "pdf" | "docx") => {
    setStarting(format);
    setError(null);
    try {
      await api.post(`/v1/reports/${reportId}/export`, { format });
      await load();
    } catch (err: any) {
      setError(err?.message || "Failed to start export");
    } finally {
      setStarting(null);
    }
  };

  const download = async (exp: ExportRecord) => {
    try {
      const res = await api.get<{ url: string }>(
        `/v1/reports/${reportId}/exports/${exp._id}/url`,
      );
      window.open(`${API_BASE_URL}${res.url}`, "_blank");
    } catch (err: any) {
      setError(err?.message || "Failed to get download link");
    }
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto space-y-4 p-6">
        <div className="h-32 bg-slate-200 rounded-lg animate-pulse" />
      </div>
    );
  }

  if (!report) {
    return (
      <div className="max-w-2xl mx-auto space-y-4 p-6 text-center">
        <p className="text-slate-600">{error || "Report not found."}</p>
        <Button variant="outline" onClick={() => router.push("/reports")}>
          Back to reports
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Export report</h1>
        <p className="text-slate-600 truncate">{report?.title}</p>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <FileDown className="w-5 h-5 text-brand-600" /> DOCX
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-slate-500">
              Editable Word document with all report sections.
            </p>
            <Button
              className="w-full"
              onClick={() => startExport("docx")}
              disabled={starting !== null}
            >
              {starting === "docx" ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Download className="w-4 h-4 mr-2" />
              )}
              Export DOCX
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <FileText className="w-5 h-5 text-brand-600" /> PDF
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-slate-500">
              Fixed-layout PDF, ready to attach to an email.
            </p>
            <Button
              className="w-full"
              onClick={() => startExport("pdf")}
              disabled={starting !== null}
            >
              {starting === "pdf" ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Download className="w-4 h-4 mr-2" />
              )}
              Export PDF
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold">Previous exports</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {exports.length === 0 ? (
            <p className="text-sm text-slate-500">No exports yet.</p>
          ) : (
            exports.map((exp) => (
              <div
                key={exp._id}
                className="flex items-center justify-between px-4 py-3 rounded-lg border border-slate-200"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium uppercase text-slate-900">
                    {exp.format}
                  </span>
                  <Badge variant={exp.status === "ready" ? "default" : "secondary"} className="text-xs">
                    {exp.status}
                  </Badge>
                </div>
                {exp.status === "ready" ? (
                  <Button variant="outline" onClick={() => download(exp)}>
                    <Download className="w-4 h-4 mr-2" /> Download
                  </Button>
                ) : (
                  <span className="text-xs text-slate-500 flex items-center gap-2">
                    <Loader2 className="w-3 h-3 animate-spin" /> processing
                  </span>
                )}
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
