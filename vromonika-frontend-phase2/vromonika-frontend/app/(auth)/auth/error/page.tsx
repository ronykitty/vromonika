import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function AuthErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const { message } = await searchParams;

  return (
    <main className="flex min-h-dvh items-center justify-center bg-sand-50 px-5">
      <div className="w-full max-w-sm rounded-3xl border border-forest-100 bg-white p-7 text-center shadow-card">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h1 className="mt-4 font-display text-lg font-bold text-forest-900">
          লগ ইন করা যায়নি
        </h1>
        <p className="mt-2 text-sm text-forest-800/60">
          {message || "একটি সমস্যা হয়েছে — আবার চেষ্টা করুন।"}
        </p>
        <Link href="/login" className="mt-6 block">
          <Button className="w-full">আবার চেষ্টা করুন</Button>
        </Link>
      </div>
    </main>
  );
}
