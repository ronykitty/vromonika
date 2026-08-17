"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus } from "lucide-react";
import { NAV_ITEMS } from "./nav-items";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import type { Profile } from "@/lib/types/database";

export function Sidebar({ profile, email }: { profile: Profile | null; email: string }) {
  const pathname = usePathname();
  const displayName = profile?.display_name || profile?.username || email;

  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-forest-100 bg-white px-4 py-6 lg:flex">
      <Link href="/home" className="mb-7 px-2 font-display text-xl font-bold text-forest-700">
        ভ্রমণিকা
      </Link>

      <Link
        href="/trips/new"
        className="mb-6 flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-amber-600"
      >
        <Plus className="h-4 w-4" />
        নতুন ভ্রমণ
      </Link>

      <nav className="flex-1 space-y-1">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;

          if (!item.enabled) {
            return (
              <div
                key={item.href}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-forest-900/35"
                aria-disabled
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-[18px] w-[18px]" />
                  {item.label}
                </span>
                <span className="rounded-full bg-sand-100 px-2 py-0.5 text-[10px] font-medium text-forest-900/40">
                  শীঘ্রই
                </span>
              </div>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active ? "bg-forest-50 text-forest-700" : "text-forest-800/70 hover:bg-sand-100"
              )}
            >
              <Icon className="h-[18px] w-[18px]" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <Link
        href="/profile"
        className="flex items-center gap-3 rounded-xl px-2 py-2.5 hover:bg-sand-100"
      >
        <Avatar src={profile?.avatar_url} name={displayName} size={36} />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-forest-900">{displayName}</p>
          <p className="truncate text-xs text-forest-800/50">@{profile?.username ?? "…"}</p>
        </div>
      </Link>
    </aside>
  );
}
