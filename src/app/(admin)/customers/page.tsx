"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function AdminCustomersPage() {
  return (
    <div>
      <h2 className="text-lg font-bold mb-4">Customers</h2>
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Marketplace customers</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-500">No customer records available in admin view.</p>
        </CardContent>
      </Card>
    </div>
  );
}
