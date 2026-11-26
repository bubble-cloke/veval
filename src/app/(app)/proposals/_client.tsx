"use client";

export const dynamic = "force-dynamic";

import { useState } from "react";
import { api } from "@/lib/api-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function ProposalClient() {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [proposalId, setProposalId] = useState<string | null>(null);

  const onGenerate = async () => {
    if (!title.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res: any = await api.post<any>("/v1/proposals", { title });
      setProposalId(res.proposal?._id || res.proposal?.id);
    } catch (err: any) {
      setError(err?.message || "Failed to generate proposal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Proposal Writer</h1>
        <p className="text-slate-600">Draft proposals and RFP responses from your knowledge base.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Generate Proposal</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Proposal title</Label>
            <Input id="title" placeholder="Project proposal for..." value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <Button onClick={onGenerate} disabled={loading || !title.trim()} className="bg-brand-600 hover:bg-brand-700">
            {loading ? "Generating..." : "Generate Proposal"}
          </Button>
          {error && <p className="text-sm text-red-600">{error}</p>}
          {proposalId && (
            <div className="p-3 rounded-lg bg-green-50 border border-green-200 text-green-800 text-sm">
              Proposal queued. <Link href={`/proposals/${proposalId}`} className="underline">View</Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
