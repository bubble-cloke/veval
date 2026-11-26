"use client";

import { Shield, AlertTriangle } from "lucide-react";
import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
        <Shield className="h-6 w-6 text-brand-600" />
        <div>
          <h1 className="text-xl font-bold text-slate-900">Admin console</h1>
          <p className="text-xs text-slate-500">Internal use only. Requires admin role.</p>
        </div>
      </div>
      <nav className="flex gap-4 border-b border-slate-200 pb-4">
        {["customers", "usage", "events", "reports"].map((item) => (
          <Link
            key={item}
            href={`/${item}`}
            className="capitalize text-sm font-medium text-slate-600 hover:text-brand-600 px-3 py-1 rounded-md hover:bg-brand-50 transition-colors"
          >
            {item}
          </Link>
        ))}
      </nav>
      <div className="bg-brand-50 border border-brand-200 rounded-lg p-4 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-brand-600 mt-0.5 flex-shrink-0" />
        <p className="text-sm text-brand-700">
          This is an internal admin view. Changes here affect all customer accounts.
        </p>
      </div>
      <div className="space-y-6">{children}</div>
    </div>
  );
}
