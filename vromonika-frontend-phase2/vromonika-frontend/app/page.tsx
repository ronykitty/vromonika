import Link from "next/link";
import { Compass, Wallet, Users, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RouteMap } from "@/components/route-map";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

const FEATURES = [
  {
    icon: BookOpen,
    title: "ব্যক্তিগত ভ্রমণ ডায়েরি",
    body: "প্রতিটি ভ্রমণের গল্প, ছবি আর অনুভূতি একসাথে গুছিয়ে রাখুন — নিজের মতো করে, নিজের গতিতে।",
    tint: "bg-forest-50 text-forest-600",
  },
  {
    icon: Wallet,
    title: "খরচের হিসাব",
    body: "যাতায়াত থেকে থাকা-খাওয়া — প্রতিটি খরচ আলাদা করে লিখুন, ট্রিপ শেষে পুরো হিসাব একনজরে দেখুন।",
    tint: "bg-amber-50 text-amber-600",
  },
  {
    icon: Compass,
    title: "বাংলাদেশ আবিষ্কার",
    body: "বিভাগ, জেলা, উপজেলা ধরে ধরে দেখুন কতটুকু বাংলাদেশ ঘোরা হয়েছে, আর পরের গন্তব্য কোথায়।",
    tint: "bg-sunglow-100 text-sunglow-700",
  },
  {
    icon: Users,
    title: "বন্ধুদের সাথে শেয়ার",
    body: "পছন্দমতো ভ্রমণ পাবলিক, বন্ধুদের জন্য, বা একদম নিজের মধ্যে রাখুন — সিদ্ধান্ত সবসময় আপনার।",
    tint: "bg-lavender-100 text-plum-600",
  },
];

export default async function LandingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) redirect("/home");

  return (
    <main className="min-h-dvh bg-sand-50">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <span className="font-display text-xl font-bold text-forest-700">ভ্রমণিকা</span>
        <nav className="flex items-center gap-2">
          <Link href="/login">
            <Button variant="ghost" size="sm">
              লগ ইন
            </Button>
          </Link>
          <Link href="/login?mode=signup">
            <Button variant="primary" size="sm">
              শুরু করুন
            </Button>
          </Link>
        </nav>
      </header>

      <section className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-5 pb-16 pt-8 text-center sm:px-8 sm:pt-14">
        <div className="max-w-2xl">
          <h1 className="text-balance font-display text-4xl font-extrabold leading-[1.15] text-forest-900 sm:text-5xl">
            আবার কোথাও হারিয়ে যাই? <span aria-hidden>🌿</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-balance text-base text-forest-800/70 sm:text-lg">
            ভ্রমণিকা একটি প্রাইভেসি-ফার্স্ট ট্রাভেল ডায়েরি — বাংলাদেশ জুড়ে আপনার প্রতিটি
            ভ্রমণ, খরচ, ছবি আর স্মৃতি এক জায়গায় গুছিয়ে রাখার জায়গা।
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/login?mode=signup">
              <Button size="lg">নতুন অ্যাকাউন্ট খুলুন</Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg">
                আমার অ্যাকাউন্টে ফিরে যাই
              </Button>
            </Link>
          </div>
        </div>

        <div className="flex w-full justify-center">
          <RouteMap />
        </div>
      </section>

      <section className="border-t border-forest-100 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, body, tint }) => (
              <div
                key={title}
                className="rounded-2xl border border-forest-100 bg-white p-5 shadow-card transition-transform hover:-translate-y-0.5"
              >
                <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${tint}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold text-forest-900">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-forest-800/65">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl px-5 py-8 text-center text-sm text-forest-800/50 sm:px-8">
        © {new Date().getFullYear()} ভ্রমণিকা — বাংলাদেশের ভ্রমণপ্রেমীদের জন্য।
      </footer>
    </main>
  );
}
