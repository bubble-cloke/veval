"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminUsagePage() {
  return (
    <div>
      <h2 className="text-lg font-bold mb-4">Usage</h2>
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Usage audit</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-500">Usage audit logs not available.</p>
        </CardContent>
      </Card>
    </div>
  );
}
