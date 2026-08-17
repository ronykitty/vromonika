import Link from "next/link";
import { Bell } from "lucide-react";

export function Topbar() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-forest-100 bg-white/95 px-5 py-3.5 backdrop-blur lg:hidden">
      <Link href="/home" className="font-display text-lg font-bold text-forest-700">
        ভ্রমণিকা
      </Link>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full text-forest-900/40">
        <Bell className="h-5 w-5" />
      </span>
    </header>
  );
}
