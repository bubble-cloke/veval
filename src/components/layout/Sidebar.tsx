"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { LogOut, LayoutDashboard, FileText, CreditCard, Settings, Shield, Users, ScrollText, X, ClipboardList, FileSignature, Mail } from "lucide-react";
import { cn } from "@/components/ui/utils";
import { api } from "@/lib/api-client";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Reports", href: "/reports", icon: FileText },
  { name: "SOP Generator", href: "/sop", icon: ClipboardList },
  { name: "Proposal Writer", href: "/proposals", icon: FileSignature },
  { name: "Email Agent", href: "/email", icon: Mail },
  { name: "Billing", href: "/billing", icon: CreditCard },
  { name: "Settings", href: "/settings", icon: Settings },
];

const adminNavigation = [
  { name: "Customers", href: "/customers", icon: Shield },
  { name: "Usage", href: "/usage", icon: Users },
  { name: "Events", href: "/events", icon: ScrollText },
];

export function Sidebar({
  user,
  org,
  open,
  onClose,
}: {
  user: any;
  org: any;
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const isAdmin = user?.role === "admin";

  const signOut = async () => {
    try {
      await api.post("/v1/auth/logout");
    } catch {}
    router.push("/login");
  };

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col bg-ink transition-transform duration-200 ease-out lg:sticky lg:top-0 lg:h-dvh lg:translate-x-0",
        open ? "translate-x-0" : "-translate-x-full",
      )}
    >
      <div className="border-b border-white/10 px-5 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 font-display font-semibold text-white">
              A
            </div>
            <span className="font-display text-base font-semibold tracking-tight text-white">
              AI Business
            </span>
          </div>
          <button
            className="rounded-md p-1.5 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="px-4 pt-4">
        <div className="rounded-lg border border-white/10 bg-white/5 px-4 py-3">
          <p className="truncate text-sm font-medium text-white">{org?.name}</p>
          <p className="mt-0.5 text-xs text-slate-500">Workspace</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={onClose}
            className={cn(
              "flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
              pathname === item.href || pathname.startsWith(item.href + "/")
                ? "bg-brand-600 text-white"
                : "text-slate-400 hover:bg-white/5 hover:text-white",
            )}
          >
            <item.icon className="h-[18px] w-[18px]" />
            {item.name}
          </Link>
        ))}

        {isAdmin && (
          <div className="pt-5">
            <p className="mb-1 px-4 text-[11px] font-medium text-slate-500">Admin</p>
            {adminNavigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
                  pathname === item.href || pathname.startsWith(item.href + "/")
                    ? "bg-brand-600 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white",
                )}
              >
                <item.icon className="h-[18px] w-[18px]" />
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <div className="border-t border-white/10 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-medium text-white">
            {user?.name?.charAt(0) || user?.email?.charAt(0) || "U"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">{user?.email}</p>
            <p className="truncate text-xs text-slate-500">{user?.role || "Member"}</p>
          </div>
        </div>
        <button
          onClick={signOut}
          className="mt-3 flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
        >
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </div>
    </aside>
  );
}
