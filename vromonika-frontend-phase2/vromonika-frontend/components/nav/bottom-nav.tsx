"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus } from "lucide-react";
import { NAV_ITEMS } from "./nav-items";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const pathname = usePathname();
  const items = NAV_ITEMS.filter((item) => item.inBottomNav);
  // Split around the middle so the "+" trip button sits centered.
  const mid = Math.ceil(items.length / 2);
  const left = items.slice(0, mid);
  const right = items.slice(mid);

  const renderItem = (item: (typeof items)[number]) => {
    const active = pathname === item.href || pathname.startsWith(item.href + "/");
    const Icon = item.icon;

    if (!item.enabled) {
      return (
        <div
          key={item.href}
          className="flex flex-1 flex-col items-center gap-1 py-2 text-forest-900/30"
          aria-disabled
        >
          <Icon className="h-5 w-5" />
          <span className="text-[10px] font-medium">{item.label}</span>
        </div>
      );
    }

    return (
      <Link
        key={item.href}
        href={item.href}
        className={cn(
          "flex flex-1 flex-col items-center gap-1 py-2 text-xs",
          active ? "text-forest-700" : "text-forest-900/45"
        )}
      >
        <Icon className={cn("h-5 w-5", active && "fill-forest-100")} />
        <span className="text-[10px] font-medium">{item.label}</span>
      </Link>
    );
  };

  return (
    <nav className="safe-bottom fixed inset-x-0 bottom-0 z-30 flex items-center border-t border-forest-100 bg-white/95 backdrop-blur lg:hidden">
      {left.map(renderItem)}
      <Link
        href="/trips/new"
        className="mx-1 flex h-12 w-12 shrink-0 -translate-y-3 items-center justify-center rounded-full bg-amber-500 text-white shadow-soft"
        aria-label="নতুন ভ্রমণ যোগ করুন"
      >
        <Plus className="h-6 w-6" />
      </Link>
      {right.map(renderItem)}
    </nav>
  );
}
