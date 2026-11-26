"use client";

export const dynamic = "force-dynamic";

import { useState } from "react";
import { api } from "@/lib/api-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { FileText, Clock, CheckCircle2, AlertTriangle, Download } from "lucide-react";

export default function SopClient() {
  const [inputNotes, setInputNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sopId, setSopId] = useState<string | null>(null);

  const onGenerate = async () => {
    if (!inputNotes.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res: any = await api.post<any>("/v1/sop", { input_notes: inputNotes });
      setSopId(res.sop?._id || res.sop?.id || res.sopId);
    } catch (err: any) {
      setError(err?.message || "Failed to generate SOP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">SOP Generator</h1>
        <p className="text-slate-600">Turn meeting notes and recordings into standard operating procedures.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Generate SOP</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="notes">Meeting notes or recording transcript</Label>
            <textarea
              id="notes"
              rows={6}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600/20 focus:border-brand-600"
              placeholder="Paste notes from a meeting, a process description, or a recording transcript..."
              value={inputNotes}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setInputNotes(e.target.value)}
            />
          </div>
          <Button onClick={onGenerate} disabled={loading || !inputNotes.trim()} className="bg-brand-600 hover:bg-brand-700">
            {loading ? "Generating..." : "Generate SOP"}
          </Button>
          {error && <p className="text-sm text-red-600">{error}</p>}
          {sopId && (
            <div className="p-3 rounded-lg bg-green-50 border border-green-200 text-green-800 text-sm">
              <CheckCircle2 className="inline w-4 h-4 mr-2" /> SOP queued. <Link href={`/sop/${sopId}`} className="underline">View</Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
