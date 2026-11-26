"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Palette, FileText, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Onboarding — AI Business Suite",
};

export default function OnboardingPage() {
  const [step, setStep] = useState(1);

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Get started</h1>
        <p className="text-slate-600">
          Set up your organization and generate your first report.
        </p>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-500 mb-6">
        <div className="flex items-center gap-1">
          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium ${step >= 1 ? "bg-brand-600 text-white" : "bg-slate-200 text-slate-400"}`}>
            {step >= 1 ? <CheckCircle2 className="w-2.5 h-2.5" /> : "1"}
          </div>
          <span>Organization</span>
        </div>
        <ArrowRight className="w-3 h-3" />
        <div className="flex items-center gap-1">
          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium ${step >= 2 ? "bg-brand-600 text-white" : "bg-slate-200 text-slate-400"}`}>
            {step >= 2 ? <CheckCircle2 className="w-2.5 h-2.5" /> : "2"}
          </div>
          <span>First report</span>
        </div>
      </div>

      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Step 1: Organization setup</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-900">Organization name</label>
              <input
                type="text"
                placeholder="Acme Agency"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600/20"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-900">Logo</label>
              <button className="flex items-center gap-2 w-48 h-12 rounded-md border-2 border-dashed border-slate-300 text-sm text-slate-500 hover:border-brand-300 hover:text-brand-600 transition-colors">
                <Upload className="w-4 h-4" /> Upload logo
              </button>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-900">Brand colors</label>
              <div className="flex gap-2">
                <input type="color" className="w-10 h-10 rounded-lg border-none cursor-pointer" />
                <input type="color" className="w-10 h-10 rounded-lg border-none cursor-pointer" />
              </div>
            </div>
            <div className="pt-4 flex justify-end">
              <Button onClick={() => setStep(2)}>
                Continue <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Step 2: First report</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-900">Select your first template</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { name: "Weekly Client Update", desc: "Weekly progress report" },
                  { name: "Project Status", desc: "Milestone and status report" },
                  { name: "Marketing Performance", desc: "Campaign performance report" },
                ].map((tpl) => (
                  <button key={tpl.name} className="flex flex-col items-center gap-2 p-3 rounded-lg border border-slate-200 text-left hover:border-brand-300 hover:bg-brand-50 transition-colors text-sm">
                    <FileText className="w-6 h-6 text-slate-400" />
                    <div className="font-medium text-slate-900">{tpl.name}</div>
                    <div className="text-xs text-slate-500">{tpl.desc}</div>
                  </button>
                ))}
              </div>
            </div>
            <div className="pt-4 flex justify-between">
              <Link href="/reports/new" className="text-sm text-brand-600 hover:text-brand-700 font-medium">
                Generate now →
              </Link>
              <Button variant="outline" onClick={() => setStep(3)}>
                Skip for now
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 3 && (
        <div className="text-center py-20">
          <CheckCircle2 className="mx-auto h-16 w-16 text-green-500 mb-4" />
          <h2 className="text-xl font-bold text-slate-900 mb-2">You&apos;re all set!</h2>
          <p className="text-slate-600 mb-6">
            Your organization is ready. Start generating reports.
          </p>
          <Link href="/reports/new" className="bg-brand-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors">
            Generate your first report
          </Link>
        </div>
      )}
    </div>
  );
}
