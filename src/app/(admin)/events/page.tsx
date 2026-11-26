"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminEventsPage() {
  return (
    <div>
      <h2 className="text-lg font-bold mb-4">Webhook events</h2>
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Event log</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-500">No webhook events recorded.</p>
        </CardContent>
      </Card>
    </div>
  );
}
