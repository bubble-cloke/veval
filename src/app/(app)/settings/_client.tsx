"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateOrgSchema } from "@/lib/zod-schemas";
import { api } from "@/lib/api-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
  const [org, setOrg] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const form = useForm<any>({
    resolver: zodResolver(updateOrgSchema as any),
    defaultValues: { name: "", brandKit: {} },
  });

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res: any = await api.get<any>("/v1/org");
        if (mounted) {
          setOrg(res);
          form.reset({ name: res.name, brandKit: res.brand_kit || {} });
        }
      } catch {}
      if (mounted) setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const onSubmit = async (values: any) => {
    setSaving(true);
    try {
      const res: any = await api.patch<any>("/v1/org", values);
      setOrg(res);
      form.reset({ name: res.name, brandKit: res.brand_kit || {} });
    } catch (err: any) {
      alert(err?.message || "Failed to update settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="h-10 w-48 bg-slate-200 rounded animate-pulse" />
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-600">
          Manage your organization settings and brand kit.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Organization</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="orgName">Organization name</Label>
              <Input
                id="orgName"
                placeholder="Acme Agency"
                {...form.register("name")}
                required
              />
              {form.formState.errors.name && (
                <p className="text-error text-xs">
                  {String(form.formState.errors.name?.message)}
                </p>
              )}
            </div>
            <Button type="submit" disabled={saving} className="w-auto">
              {saving ? "Saving..." : "Save changes"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Brand kit</CardTitle>
          <p className="text-xs text-slate-500 mt-1">
            Your brand kit is applied to all exported reports.
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="logoUrl">Logo URL</Label>
            <Input
              id="logoUrl"
              placeholder="https://example.com/logo.png"
              {...form.register("brandKit.logoKey")}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="primaryColor">Primary color</Label>
              <Input
                id="primaryColor"
                type="color"
                {...form.register("brandKit.primary")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="secondaryColor">Secondary color</Label>
              <Input
                id="secondaryColor"
                type="color"
                {...form.register("brandKit.secondary")}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="font">Default font</Label>
            <Input
              id="font"
              placeholder="Inter"
              {...form.register("brandKit.font")}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Team</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-slate-600">
            Team management coming soon. Currently single-org, single-user in v1.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
