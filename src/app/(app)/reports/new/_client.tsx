"use client";

import { z } from "zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createReportSchema } from "@/lib/zod-schemas";
import { api } from "@/lib/api-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { ChevronRight, ChevronLeft, FileText, AlertTriangle } from "lucide-react";

const STEPS = [
  { id: "template", label: "Template", icon: FileText },
  { id: "inputs", label: "Inputs", icon: FileText },
  { id: "review", label: "Review & generate", icon: FileText },
];

interface Template {
  slug: string;
  name: string;
  description: string;
}

const TEMPLATES: Template[] = [
  {
    slug: "weekly-client-update",
    name: "Weekly Client Update",
    description: "Weekly progress report for clients",
  },
  {
    slug: "project-status",
    name: "Project Status",
    description: "Project status and milestone report",
  },
  {
    slug: "marketing-performance",
    name: "Marketing Performance",
    description: "Marketing campaign performance report",
  },
];

export const metadata = {
  title: "Generate Report — AI Business Suite",
};

export default function NewReportPage() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  const form = useForm<{
    templateSlug: string;
    title: string;
    inputs: Record<string, any>;
  }>({
    resolver: zodResolver(createReportSchema as any),
    defaultValues: { templateSlug: "", title: "", inputs: {} },
  });

  const isLastStep = step === STEPS.length - 1;

  const onSubmit = async (values: any) => {
    setLoading(true);
    setError(null);
    try {
      const res: any = await api.post<any>("/v1/reports", {
        templateSlug: values.templateSlug,
        title: values.title,
        inputs: values.inputs,
      });
      window.location.href = `/reports/${res.report._id}`;
    } catch (err: any) {
      setError(err?.message || "Failed to generate report");
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Generate report</h1>
          <p className="text-slate-600">
            Create a new AI-generated client report from a template.
          </p>
        </div>
        <Link href="/reports" className="text-sm text-slate-500 hover:text-slate-700">
          ← Back to reports
        </Link>
      </div>

      <div className="flex w-full flex-1">
        <div className="hidden lg:w-72 lg:flex lg:flex-col">
          <div className="border-r border-slate-200 p-6 h-[calc(100vh-4rem)] overflow-y-auto">
            <h2 className="text-sm font-semibold text-slate-900 mb-4">Templates</h2>
            <div className="space-y-3">
              {TEMPLATES.map((tpl) => (
                <button
                  key={tpl.slug}
                  onClick={() => {
                    setSelectedTemplate(tpl.slug);
                    form.setValue("templateSlug", tpl.slug);
                  }}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors",
                    selectedTemplate === tpl.slug
                      ? "bg-brand-50 border border-brand-200 text-brand-700"
                      : "border border-transparent text-slate-600 hover:bg-slate-50 hover:border-slate-300",
                  )}
                >
                  <div className="flex-1">
                    <p className="font-medium text-slate-900">{tpl.name}</p>
                    <p className="text-xs text-slate-500">{tpl.description}</p>
                  </div>
                  {selectedTemplate === tpl.slug && (
                    <span className="w-5 h-5 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs">
                      ✓
                    </span>
                  )}
                </button>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-slate-200 text-sm text-slate-600">
              <p className="mb-2">Usage allowance</p>
              <p className="mb-1">30 runs included this month</p>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div className="bg-brand-600 h-2 rounded-full" style={{ width: "60%" }} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 bg-white border-l border-slate-200 p-8 lg:p-12">
        <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">
                {STEPS[step].label}
              </CardTitle>
              <p className="text-xs text-slate-500 mt-1">
                Step {step + 1} of {STEPS.length}
              </p>
            </CardHeader>
            <CardContent className="pt-6">
              {step === 0 && (
                <div className="text-center py-12">
                  <AlertTriangle className="mx-auto h-12 w-12 text-slate-300 mb-4" />
                  <p className="text-sm text-slate-600 mb-6">
                    Select a template to begin generating your report.
                  </p>
                </div>
              )}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Report title</Label>
                    <Input
                      id="title"
                      placeholder="Q3 Weekly Client Update"
                      {...form.register("title")}
                    />
                    {form.formState.errors.title && (
                      <p className="text-error text-xs">{form.formState.errors.title.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="inputs">Client inputs</Label>
                    <p className="text-xs text-slate-500">
                      Provide the information needed for your report.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="clientName">Client name</Label>
                        <Input
                          id="clientName"
                          placeholder="Acme Corp"
                          {...form.register("inputs.clientName")}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reportingPeriod">Reporting period</Label>
                        <Input
                          id="reportingPeriod"
                          placeholder="Q3 2026"
                          {...form.register("inputs.reportingPeriod")}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="keyMetrics">Key metrics</Label>
                      <textarea
                        id="keyMetrics"
                        rows={4}
                        placeholder="Revenue: $50K, New clients: 12, Churn: 2%"
                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600/20"
                        {...form.register("inputs.keyMetrics")}
                      />
                    </div>
                  </div>
                </div>
              )}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
                    <h3 className="font-medium text-slate-900 mb-2">Review</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600">Template</span>
                        <span className="text-sm font-medium text-slate-900">
                          {TEMPLATES.find((t) => t.slug === form.getValues().templateSlug)?.name}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600">Title</span>
                        <span className="text-sm font-medium text-slate-900">
                          {form.getValues().title}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-brand-50 border border-brand-100 rounded-lg p-4">
                    <h3 className="font-medium text-brand-800 mb-2">Entitlement check</h3>
                    <p className="text-sm text-brand-700">
                      You have 18 runs remaining this month. This report will use 1 run.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between mt-8">
                {step > 0 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep((s) => s - 1)}
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" /> Back
                  </Button>
                )}
                <span className="text-xs text-slate-500 hidden sm:block">
                  Step {step + 1} of {STEPS.length}
                </span>
                {isLastStep ? (
                  <Button
                    type="submit"
                    disabled={loading || !selectedTemplate || !form.getValues().title}
                    className="bg-brand-600 text-white px-6 py-2 hover:bg-brand-700 transition-colors"
                  >
                    {loading ? "Generating..." : "Generate report"}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={() => {
                      if (step === 0 && !selectedTemplate) return;
                      setStep((s) => s + 1);
                    }}
                    className="bg-brand-600 text-white px-6 py-2 hover:bg-brand-700 transition-colors"
                  >
                    Continue <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
          {error && (
            <div className="mt-4 p-3 rounded-md bg-error/10 border border-error/20 text-error text-sm">
              {error}
            </div>
          )}
        </form>
        </div>
      </div>
    </div>
  );
}

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}
