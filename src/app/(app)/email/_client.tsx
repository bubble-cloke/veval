"use client";

export const dynamic = "force-dynamic";

import { useState } from "react";
import { api } from "@/lib/api-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export default function EmailClient() {
  const [type, setType] = useState("followup");
  const [recipient, setRecipient] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [draftId, setDraftId] = useState<string | null>(null);

  const onGenerate = async () => {
    if (!type) return;
    setLoading(true);
    setError(null);
    try {
      const res: any = await api.post<any>("/v1/email", { type, recipient_email: recipient || undefined, recipient_name: recipient || undefined });
      setDraftId(res.draft?._id || res.draft?.id);
    } catch (err: any) {
      setError(err?.message || "Failed to draft email");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Email Drafting Agent</h1>
        <p className="text-slate-600">Draft client follow-ups, status notes, and invoice chase emails.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Draft Email</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="recipient">Recipient email (optional)</Label>
            <Input id="recipient" placeholder="client@example.com" value={recipient} onChange={(e) => setRecipient(e.target.value)} />
          </div>
          <div className="flex gap-2">
            {[
              { key: "followup", label: "Follow-up" },
              { key: "status", label: "Status" },
              { key: "invoice_chase", label: "Invoice Chase" },
            ].map((t) => (
              <Button key={t.key} variant={type === t.key ? "default" : "outline"} onClick={() => setType(t.key)} className="text-xs">
                {t.label}
              </Button>
            ))}
          </div>
          <Button onClick={onGenerate} disabled={loading || !type} className="bg-brand-600 hover:bg-brand-700">
            {loading ? "Drafting..." : "Draft Email"}
          </Button>
          {error && <p className="text-sm text-red-600">{error}</p>}
          {draftId && (
            <div className="p-3 rounded-lg bg-green-50 border border-green-200 text-green-800 text-sm">
              Draft queued. <a href={`/email/${draftId}`} className="underline">View</a>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
