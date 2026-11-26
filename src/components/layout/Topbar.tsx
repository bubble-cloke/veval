"use client";

import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { cn } from "@/components/ui/utils";

const pageTitle: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/reports": "Reports",
  "/reports/new": "New report",
  "/billing": "Billing",
  "/settings": "Settings",
  "/customers": "Customers",
  "/usage": "Usage",
  "/events": "Events",
};

function titleFromPath(pathname: string): string {
  if (pageTitle[pathname]) return pageTitle[pathname];
  if (pathname.startsWith("/reports/")) {
    const tail = pathname.replace("/reports/", "");
    if (tail.includes("/")) {
      if (tail.endsWith("/export")) return "Export report";
      return "Report";
    }
    return "Report";
  }
  return "AI Business";
}

export function Topbar({ user, org, onMenuClick }: { user: any; org: any; onMenuClick: () => void }) {
  const pathname = usePathname();
  const title = titleFromPath(pathname);

  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur lg:px-6">
      <div className="flex items-center gap-3 min-w-0">
        <button
          className="mr-1 shrink-0 rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 lg:hidden"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="truncate font-display text-lg font-semibold text-slate-900 tracking-tight">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <div className="hidden md:block h-4 w-px bg-slate-200 mx-1" />
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-medium text-white shadow-sm ring-2 ring-brand-50">
          {user?.name?.charAt(0) || user?.email?.charAt(0) || "U"}
        </div>
      </div>
    </header>
  );
}
