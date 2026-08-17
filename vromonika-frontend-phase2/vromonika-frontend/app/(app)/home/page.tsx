import { Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata = { title: "হোম — ভ্রমণিকা" };

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = user
    ? await supabase.from("profiles").select("display_name, username").eq("id", user.id).single()
    : { data: null };

  const { count: tripsCount } = user
    ? await supabase.from("trips").select("id", { count: "exact", head: true }).eq("owner_id", user.id)
    : { count: 0 };

  const name = (profile as any)?.display_name || (profile as any)?.username || ""; —

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8">
      <section className="rounded-3xl bg-gradient-to-br from-forest-500 to-forest-700 px-6 py-8 text-white shadow-soft sm:px-9 sm:py-10">
        <p className="text-sm text-white/70">স্বাগতম{name ? `, ${name}` : ""}</p>
        <h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
          আবার কোথাও হারিয়ে যাই? <span aria-hidden>🌿</span>
        </h1>
        <p className="mt-2 max-w-md text-sm text-white/80">
          আপনার ভ্রমণের গল্প, খরচ আর স্মৃতি লিখে রাখা শুরু করুন।
        </p>
      </section>

      <section className="mt-6">
        {tripsCount && tripsCount > 0 ? (
          <p className="text-sm text-forest-800/60">
            আপনার মোট <span className="font-semibold text-forest-800">{tripsCount}</span>টি ভ্রমণ
            রেকর্ড করা আছে। ভ্রমণের তালিকা শীঘ্রই এখানে দেখা যাবে।
          </p>
        ) : (
          <div className="flex flex-col items-center rounded-3xl border border-dashed border-forest-200 bg-white px-6 py-14 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sunglow-100 text-sunglow-700">
              <Sparkles className="h-6 w-6" />
            </div>
            <p className="mt-4 font-medium text-forest-900">এখনো কোনো ভ্রমণ যোগ করেননি 🌿</p>
            <p className="mt-1 max-w-xs text-sm text-forest-800/55">
              প্রথম ভ্রমণটি যোগ করার ফিচার পরের ধাপে চালু হবে।
            </p>
            <Link href="/trips/new" className="mt-5">
              <Button>+ প্রথম ভ্রমণ যোগ করুন</Button>
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
