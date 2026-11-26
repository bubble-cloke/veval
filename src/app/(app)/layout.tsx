"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { api } from "@/lib/api-client";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<any>(null);
  const [org, setOrg] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await api.get<any>("/v1/auth/me");
        if (mounted) {
          setUser({ ...res.user, role: res.role });
          setOrg(res.org);
        }
      } catch {
        if (mounted) {
          setUser(null);
          setOrg(null);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <AppShell user={null} org={null}>
        <div className="h-screen flex items-center justify-center bg-slate-50">
          <div className="h-8 w-24 bg-slate-200 rounded-full animate-pulse" />
        </div>
      </AppShell>
    );
  }

  return <AppShell user={user || null} org={org || null}>{children}</AppShell>;
}
